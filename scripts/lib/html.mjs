import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Minimal HTML inspection helpers for the audit scripts.
 *
 * These read the site's own generated markup, which is well-formed and
 * predictable, so regex extraction is adequate and avoids pulling a parser
 * dependency into the project purely for build-time checks.
 */

export const DIST = fileURLToPath(new URL('../../dist/client/', import.meta.url));

/** Recursively lists every index.html plus the standalone 404. */
export async function listPages() {
  const pages = [];

  async function walk(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      // Skip exFAT/macOS AppleDouble sidecar files (`._foo`).
      if (entry.name.startsWith('._')) continue;
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === '_astro') continue;
        await walk(full);
      } else if (entry.name === 'index.html' || entry.name === '404.html') {
        const rel = relative(DIST, full);
        const route =
          entry.name === '404.html'
            ? '/404.html'
            : `/${rel.replace(/index\.html$/, '')}`.replace(/\/+/g, '/');
        pages.push({ file: full, route, html: await readFile(full, 'utf8') });
      }
    }
  }

  await walk(DIST);
  pages.sort((a, b) => a.route.localeCompare(b.route));
  return pages;
}

export function attr(tag, name) {
  const match = tag.match(new RegExp(`${name}\\s*=\\s*"([^"]*)"`, 'i'));
  return match ? match[1] : null;
}

export function metaContent(html, selector) {
  const pattern = new RegExp(`<meta[^>]*${selector}[^>]*>`, 'i');
  const tag = html.match(pattern);
  return tag ? attr(tag[0], 'content') : null;
}

export function title(html) {
  const match = html.match(/<title>([\s\S]*?)<\/title>/i);
  return match ? decode(match[1].trim()) : null;
}

export function canonical(html) {
  const match = html.match(/<link[^>]*rel="canonical"[^>]*>/i);
  return match ? attr(match[0], 'href') : null;
}

export function headings(html) {
  const body = bodyOnly(html);
  const found = [];
  const pattern = /<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
  let match;
  while ((match = pattern.exec(body)) !== null) {
    found.push({ level: Number(match[1]), text: stripTags(match[2]).trim() });
  }
  return found;
}

export function images(html) {
  const found = [];
  const pattern = /<img\b[^>]*>/gi;
  let match;
  while ((match = pattern.exec(html)) !== null) {
    found.push({
      tag: match[0],
      src: attr(match[0], 'src'),
      // A bare `alt` attribute is how an empty alt is serialised; that is a
      // deliberate decorative image, not a missing alternative.
      alt: attr(match[0], 'alt') ?? (/\salt(?=[\s>])/i.test(match[0]) ? '' : null),
      width: attr(match[0], 'width'),
      height: attr(match[0], 'height'),
      loading: attr(match[0], 'loading'),
    });
  }
  return found;
}

/**
 * Every <a href>, with its anchor text and the nearest preceding heading.
 *
 * `contextual` marks links written inside page copy rather than navigation,
 * buttons or card grids. Links produced by the rich-text renderer carry a
 * `data-ctx` attribute; Markdown article bodies are detected by region.
 */
export function links(html) {
  const body = bodyOnly(html);
  const proseRanges = regionRanges(body, /<div class="article__prose"[\s\S]*?<\/div>\s*<aside/i);
  const found = [];
  const pattern = /<(a\b[^>]*)>([\s\S]*?)<\/a>|<h([2-3])\b[^>]*>([\s\S]*?)<\/h\3>/gi;
  let section = '(page intro)';
  let match;
  while ((match = pattern.exec(body)) !== null) {
    if (match[3]) {
      section = stripTags(match[4]).trim();
      continue;
    }
    const tag = `<${match[1]}>`;
    const inProse = proseRanges.some(([start, end]) => match.index >= start && match.index < end);
    found.push({
      href: attr(tag, 'href'),
      rel: attr(tag, 'rel'),
      target: attr(tag, 'target'),
      class: attr(tag, 'class'),
      text: stripTags(match[2]).replace(/\s+/g, ' ').trim(),
      section,
      inNav: isWithinNav(body, match.index),
      contextual: /\sdata-ctx\b/i.test(tag) || inProse,
    });
  }
  return found;
}

function regionRanges(body, pattern) {
  const ranges = [];
  const match = body.match(pattern);
  if (match && match.index !== undefined) {
    ranges.push([match.index, match.index + match[0].length]);
  }
  return ranges;
}

export function jsonLdBlocks(html) {
  const blocks = [];
  const pattern = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = pattern.exec(html)) !== null) blocks.push(match[1]);
  return blocks;
}

/**
 * Visible text of the main content region, used for similarity scoring.
 *
 * Card grids, listing rows and "further reading" blocks are removed first:
 * they are navigational surfaces that repeat product summaries by design, and
 * counting them would mask genuine duplication in authored copy.
 */
const LISTING_CLASSES = [
  'product-card__body',
  'resource-list',
  'post-list',
  'further',
  'link-grid',
  'size-grid',
  'location-grid',
  'sitemap-grid',
  'catalogue-nav',
  'faq-nav',
  'jump-links',
  'related__grid',
  // Forms and calls to action are repeated chrome, not authored article copy.
  'quote-mini',
  'quote-form',
  // The "Design Your Custom ..." step-by-step order form (PackagingConfigurator).
  'cfg',
  'home-quote',
  'enquiry-band',
  'cta-band',
  'aside-note',
];

export function mainText(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  let source = main ? main[1] : bodyOnly(html);

  for (const className of LISTING_CLASSES) {
    source = source.replace(
      new RegExp(`<(\\w+)[^>]*class="[^"]*\\b${className}\\b[^"]*"[\\s\\S]*?<\\/\\1>`, 'gi'),
      ' ',
    );
  }

  return decode(stripTags(source)).replace(/\s+/g, ' ').trim();
}

function bodyOnly(html) {
  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  return body ? body[1] : html;
}

const HEADER_RANGE = /<header[\s\S]*?<\/header>/gi;
const FOOTER_RANGE = /<footer[\s\S]*?<\/footer>/gi;
const NAV_RANGE = /<nav[\s\S]*?<\/nav>/gi;

function isWithinNav(body, index) {
  for (const pattern of [HEADER_RANGE, FOOTER_RANGE, NAV_RANGE]) {
    pattern.lastIndex = 0;
    let match;
    while ((match = pattern.exec(body)) !== null) {
      if (index >= match.index && index < match.index + match[0].length) return true;
    }
  }
  return false;
}

export function stripTags(value) {
  return value
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
}

export function decode(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&rarr;/g, '→');
}

export const OK = '[32m✓[0m';
export const FAIL = '[31m✗[0m';
export const WARN = '[33m![0m';
