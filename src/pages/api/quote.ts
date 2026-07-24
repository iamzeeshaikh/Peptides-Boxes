import type { APIRoute } from 'astro';
import { validateQuote, quoteFields, type ValidatedQuote } from '../../lib/quote-schema';

/**
 * Quote endpoint.
 *
 * This is the only server-rendered route on the site.
 *
 * Delivery is handled by an adapter chosen from the environment:
 *
 *   QUOTE_DELIVERY=resend   + RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL
 *   QUOTE_DELIVERY=webhook  + QUOTE_WEBHOOK_URL (optional QUOTE_WEBHOOK_SECRET)
 *
 * If neither is configured the endpoint returns 503 with an honest message
 * rather than pretending the submission succeeded. Nothing is ever reported
 * as sent when it was not.
 *
 * Attachments are validated and their metadata is forwarded, but binary file
 * content is not relayed by either adapter — see README for the reasoning and
 * for how to add object-storage upload if you need the file itself.
 */
export const prerender = false;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

/**
 * Per-instance rate limiting. Serverless instances are not shared, so this
 * blunts casual abuse rather than providing a global guarantee. Swap the two
 * helpers below for a shared store (Upstash, Redis, Vercel KV) to make the
 * limit authoritative — the call sites do not change.
 */
const hits = new Map<string, number[]>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]!.trim();
  return request.headers.get('x-real-ip') ?? 'unknown';
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT_MAX;
}

function wantsJson(request: Request): boolean {
  return (request.headers.get('accept') ?? '').includes('application/json');
}

function respond(
  request: Request,
  status: number,
  payload: { status: 'ok' | 'error'; message: string; issues?: Array<{ field: string; message: string }> },
): Response {
  if (wantsJson(request)) {
    return new Response(JSON.stringify(payload), {
      status,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
  // Progressive enhancement: a submit without JavaScript gets a plain, self
  // contained confirmation page rather than raw JSON.
  const heading = payload.status === 'ok' ? 'Request sent' : 'Request not sent';
  const escape = (value: string) =>
    value.replace(/[&<>"']/g, (character) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]!,
    );
  const issues = (payload.issues ?? [])
    .map((issue) => `<li>${escape(issue.message)}</li>`)
    .join('');

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>${escape(heading)} — Peptides Boxes</title>
<style>body{font-family:system-ui,-apple-system,Segoe UI,Arial,sans-serif;margin:0;background:#f4f7fa;color:#16232f;display:grid;place-items:center;min-height:100vh;padding:1.5rem}
main{background:#fff;border:1px solid #d8e1e9;border-radius:6px;padding:2rem;max-width:34rem}
h1{font-size:1.35rem;margin:0 0 .75rem}p{line-height:1.6;margin:0 0 1rem}
ul{margin:0 0 1rem;padding-left:1.2rem}a{color:#10639f}</style></head>
<body><main><h1>${escape(heading)}</h1><p>${escape(payload.message)}</p>
${issues ? `<ul>${issues}</ul>` : ''}
<p><a href="/request-a-quote/">Back to the quote form</a></p></main></body></html>`;

  return new Response(html, {
    status,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
  });
}

function buildSummary(data: ValidatedQuote): { subject: string; text: string } {
  const lines: string[] = ['New quote request from peptidesboxes.com', ''];
  for (const field of quoteFields) {
    const value = data.values[field.name];
    if (value) lines.push(`${field.label}: ${value}`);
  }
  if (data.attachment) {
    lines.push(
      '',
      `Artwork attached by sender: ${data.attachment.name} (${Math.round(data.attachment.size / 1024)} KB, ${data.attachment.type})`,
      'The file itself was not relayed — reply to the sender to request it.',
    );
  }
  const company = data.values.company ? ` — ${data.values.company}` : '';
  return {
    subject: `Quote request: ${data.values.productType ?? 'packaging'}${company}`,
    text: lines.join('\n'),
  };
}

async function deliverViaResend(data: ValidatedQuote): Promise<void> {
  const apiKey = import.meta.env.RESEND_API_KEY;
  const to = import.meta.env.QUOTE_TO_EMAIL;
  const from = import.meta.env.QUOTE_FROM_EMAIL;
  if (!apiKey || !to || !from) throw new Error('Resend adapter is not fully configured.');

  const { subject, text } = buildSummary(data);
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${apiKey}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.values.email,
      subject,
      text,
    }),
  });

  if (!response.ok) {
    throw new Error(`Email provider responded ${response.status}`);
  }
}

async function deliverViaWebhook(data: ValidatedQuote): Promise<void> {
  const url = import.meta.env.QUOTE_WEBHOOK_URL;
  if (!url) throw new Error('Webhook adapter is not configured.');

  const headers: Record<string, string> = { 'content-type': 'application/json' };
  const secret = import.meta.env.QUOTE_WEBHOOK_SECRET;
  if (secret) headers.authorization = `Bearer ${secret}`;

  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      source: 'peptidesboxes.com',
      receivedAt: new Date().toISOString(),
      fields: data.values,
      attachment: data.attachment,
    }),
  });

  if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
}

export const POST: APIRoute = async ({ request }) => {
  if (isRateLimited(clientKey(request))) {
    return respond(request, 429, {
      status: 'error',
      message: 'Too many requests from this connection. Please try again shortly.',
    });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return respond(request, 400, {
      status: 'error',
      message: 'That submission could not be read. Please try again.',
    });
  }

  const result = validateQuote(form);
  if (!result.ok || !result.data) {
    return respond(request, 400, {
      status: 'error',
      message: 'Please check the highlighted fields and try again.',
      issues: result.issues,
    });
  }

  const adapter = import.meta.env.QUOTE_DELIVERY;
  if (adapter !== 'resend' && adapter !== 'webhook') {
    // Fail honestly rather than showing a false success message.
    return respond(request, 503, {
      status: 'error',
      message:
        'The quote form is not connected to a mail service yet, so this message was not sent. Please email us directly and we will pick it up.',
    });
  }

  try {
    if (adapter === 'resend') await deliverViaResend(result.data);
    else await deliverViaWebhook(result.data);
  } catch {
    // Never leak provider errors, keys or stack traces to the client.
    return respond(request, 502, {
      status: 'error',
      message:
        'We could not deliver your request just now. Please try again in a few minutes, or email us directly.',
    });
  }

  return respond(request, 200, {
    status: 'ok',
    message: 'Thank you — your request has been sent. We will reply to the email address you gave us.',
  });
};

export const GET: APIRoute = ({ request }) =>
  respond(request, 405, { status: 'error', message: 'Use the quote form to submit a request.' });
