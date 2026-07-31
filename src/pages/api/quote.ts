import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';
import { validateQuote, quoteFields, type ValidatedQuote } from '../../lib/quote-schema';

/**
 * Quote endpoint.
 *
 * This is the only server-rendered route on the site.
 *
 * Delivery is handled by an adapter chosen from the environment:
 *
 *   QUOTE_DELIVERY=smtp     + SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS,
 *                             SMTP_TO, SMTP_FROM_EMAIL, SMTP_FROM_NAME
 *   QUOTE_DELIVERY=resend   + RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL
 *   QUOTE_DELIVERY=webhook  + QUOTE_WEBHOOK_URL (optional QUOTE_WEBHOOK_SECRET)
 *
 * If SMTP_HOST is set, smtp is selected automatically even without
 * QUOTE_DELIVERY. If nothing is configured the endpoint returns 503 with an
 * honest message rather than pretending the submission succeeded.
 *
 * The SMTP adapter attaches the uploaded artwork file to the email; the resend
 * and webhook adapters forward attachment metadata only.
 */
export const prerender = false;

/** Reads config at runtime, preferring process.env (Vercel) then import.meta.env (local). */
function env(key: string): string | undefined {
  return process.env[key] ?? (import.meta.env as Record<string, string | undefined>)[key];
}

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
  // Progressive enhancement without JavaScript: a successful submit is
  // redirected to the thank-you page; errors render a plain self-contained page.
  if (payload.status === 'ok') {
    const target = new URL('/thank-you/', new URL(request.url).origin);
    return new Response(null, {
      status: 303,
      headers: { location: target.toString(), 'cache-control': 'no-store' },
    });
  }

  const heading = 'Request not sent';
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

function buildSummary(data: ValidatedQuote, attachmentRelayed = false): { subject: string; text: string } {
  const heading =
    data.formType === 'short'
      ? 'New enquiry from peptidesboxes.com'
      : 'New quote request from peptidesboxes.com';
  const lines: string[] = [heading, ''];

  if (data.values.sourcePage) {
    lines.push(`Enquiry from page: ${data.values.sourcePage}`, '');
  }

  for (const field of quoteFields) {
    const value = data.values[field.name];
    if (value) lines.push(`${field.label}: ${value}`);
  }

  if (data.attachment) {
    lines.push(
      '',
      `Artwork: ${data.attachment.name} (${Math.round(data.attachment.size / 1024)} KB, ${data.attachment.type})`,
      attachmentRelayed
        ? 'Attached to this email.'
        : 'The file itself was not relayed — reply to the sender to request it.',
    );
  }

  const company = data.values.company ? ` — ${data.values.company}` : '';
  const subjectLead =
    data.formType === 'short'
      ? data.values.sourcePage || 'Website enquiry'
      : data.values.productType || 'packaging';
  return {
    subject: `${data.formType === 'short' ? 'Enquiry' : 'Quote request'}: ${subjectLead}${company}`,
    text: lines.join('\n'),
  };
}

/**
 * SMTP delivery via Nodemailer. Attaches the uploaded artwork file when one
 * was provided and passed validation.
 */
async function deliverViaSmtp(data: ValidatedQuote, attachment: Buffer | null): Promise<void> {
  const host = env('SMTP_HOST');
  const port = Number(env('SMTP_PORT') ?? '587');
  const user = env('SMTP_USER');
  const pass = env('SMTP_PASS');
  const to = env('SMTP_TO') ?? user;
  const fromEmail = env('SMTP_FROM_EMAIL') ?? user;
  const fromName = env('SMTP_FROM_NAME') ?? 'Peptides Boxes';
  if (!host || !user || !pass || !to || !fromEmail) {
    throw new Error('SMTP adapter is not fully configured.');
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // 587 uses STARTTLS, which nodemailer negotiates
    auth: { user, pass },
  });

  const { subject, text } = buildSummary(data, Boolean(attachment && data.attachment));

  const mail: Parameters<typeof transporter.sendMail>[0] = {
    from: `"${fromName}" <${fromEmail}>`,
    to,
    replyTo: data.values.email,
    subject,
    text,
  };
  if (attachment && data.attachment) {
    mail.attachments = [
      { filename: data.attachment.name, content: attachment, contentType: data.attachment.type },
    ];
  }

  await transporter.sendMail(mail);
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

  // SMTP is chosen automatically when SMTP_HOST is present, otherwise the
  // explicit QUOTE_DELIVERY value is used.
  const adapter = env('QUOTE_DELIVERY') ?? (env('SMTP_HOST') ? 'smtp' : undefined);
  if (adapter !== 'smtp' && adapter !== 'resend' && adapter !== 'webhook') {
    // Fail honestly rather than showing a false success message.
    return respond(request, 503, {
      status: 'error',
      message:
        'The quote form is not connected to a mail service yet, so this message was not sent. Please email us directly and we will pick it up.',
    });
  }

  // Read the uploaded file's bytes once, for adapters that attach it.
  let attachmentBuffer: Buffer | null = null;
  if (result.data.attachment) {
    const file = form.get('artwork');
    if (file && typeof file === 'object' && 'arrayBuffer' in file) {
      attachmentBuffer = Buffer.from(await (file as File).arrayBuffer());
    }
  }

  try {
    if (adapter === 'smtp') await deliverViaSmtp(result.data, attachmentBuffer);
    else if (adapter === 'resend') await deliverViaResend(result.data);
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
