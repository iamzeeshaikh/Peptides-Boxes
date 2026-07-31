#!/usr/bin/env node
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { listPages, links, FAIL, OK, WARN } from './lib/html.mjs';

/**
 * Internal link audit.
 *
 * Reads the built site and checks every internal link for: a valid target,
 * a trailing slash, descriptive anchor text, contextual placement, orphaned
 * pages, and repeated link patterns between product pages.
 *
 * Writes a full report to docs/internal-link-audit.md and exits non-zero on
 * any hard failure.
 */

const SITE = 'https://peptidesboxes.com';

const GENERIC_ANCHORS = [
  'click here',
  'here',
  'learn more',
  'read more',
  'more',
  'view page',
  'more information',
  'our product',
  'this product',
  'this page',
  'link',
  'find out more',
];

/** Non-page routes that exist but are not HTML documents. */
const NON_PAGE_ROUTES = new Set(['/sitemap.xml', '/robots.txt', '/api/quote/']);

const pages = await listPages();
if (pages.length === 0) {
  console.error(`${FAIL} No built pages found. Run "npm run build" first.`);
  process.exit(1);
}

const routeSet = new Set(pages.map((page) => page.route));
const errors = [];
const warnings = [];
const rows = [];
const inboundContextual = new Map();
const contextualTargetsByPage = new Map();

/** Human-readable reason a destination is a sensible next step. */
const DESTINATION_ROLE = new Map([
  ['/request-a-quote/', 'Conversion point — turns a specification question into a quote'],
  ['/how-to-order/', 'Explains the five-stage process the current page refers to'],
  ['/artwork-guidelines/', 'File requirements needed before artwork is produced'],
  ['/printing-finishes/', 'Detail on the print or finishing option just mentioned'],
  ['/packaging-materials/', 'Substrate and board-grade detail behind the recommendation'],
  ['/custom-box-inserts/', 'Comparison of the insert technologies being weighed up'],
  ['/custom-peptide-packaging/', 'Overview of how the whole project fits together'],
  ['/packaging-disclaimer/', 'Scope and responsibility statement referenced in the text'],
  ['/products/', 'Full catalogue for readers still narrowing down a format'],
  ['/contact/', 'Direct contact route as an alternative to the form'],
  ['/privacy-policy/', 'Data handling, referenced from a form or contact context'],
  ['/shipping-policy/', 'How packaging orders are dispatched'],
  ['/refund-revision-policy/', 'What happens when a delivered order is not right'],
  ['/locations/', 'Nationwide supply context'],
  ['/blog/', 'Further practical reading on the same topic'],
  ['/faqs/', 'Broader answers once a project is under way'],
  ['/about/', 'Background on how the company works'],
  ['/sitemap/', 'Index of every page'],
]);

function roleFor(target) {
  if (DESTINATION_ROLE.has(target)) return DESTINATION_ROLE.get(target);
  if (target.startsWith('/blog/')) return 'Supporting guide that expands on the point being made';
  if (target.startsWith('/locations/')) return 'Regional context for the same packaging problem';
  return 'Related packaging format that answers the next question from this section';
}

function classify(route) {
  if (route === '/') return 'home';
  if (route.startsWith('/blog/') && route !== '/blog/') return 'blog';
  if (route.startsWith('/locations/') && route !== '/locations/') return 'location';
  return 'page';
}

for (const page of pages) {
  if (page.route === '/404.html') continue;

  const seenOnPage = new Map();
  const contextualTargets = new Set();

  for (const link of links(page.html)) {
    const href = link.href;
    if (!href) {
      errors.push(`${page.route} — anchor with no href: "${link.text}"`);
      continue;
    }

    // External and non-navigational links.
    if (/^(https?:)?\/\//i.test(href)) {
      if (href.startsWith(SITE)) {
        errors.push(`${page.route} — absolute self-link should be relative: ${href}`);
      } else if (link.target === '_blank' && !(link.rel ?? '').includes('noopener')) {
        errors.push(`${page.route} — external link opens in a new tab without rel="noopener": ${href}`);
      }
      continue;
    }
    if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) continue;

    if (!href.startsWith('/')) {
      errors.push(`${page.route} — relative link is not root-absolute: ${href}`);
      continue;
    }

    const [target] = href.split('#');
    const clean = target === '' ? '/' : target;

    if (NON_PAGE_ROUTES.has(clean)) continue;

    if (!clean.endsWith('/')) {
      errors.push(`${page.route} — link is missing a trailing slash: ${clean}`);
      continue;
    }
    if (!routeSet.has(clean)) {
      errors.push(`${page.route} — link target does not exist: ${clean}`);
      continue;
    }
    const anchorLower = link.text.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();

    if (link.contextual) {
      if (clean === page.route) {
        errors.push(`${page.route} — contextual link points at the page itself ("${link.text}")`);
      }
      if (GENERIC_ANCHORS.includes(anchorLower)) {
        errors.push(`${page.route} — generic anchor text "${link.text}" → ${clean}`);
      }
      if (link.text.length < 3) {
        errors.push(`${page.route} — anchor text too short ("${link.text}") → ${clean}`);
      }

      contextualTargets.add(clean);

      const count = (seenOnPage.get(clean) ?? 0) + 1;
      seenOnPage.set(clean, count);
      if (count === 3) {
        warnings.push(`${page.route} — links to ${clean} ${count}+ times in page copy`);
      }

      inboundContextual.set(clean, (inboundContextual.get(clean) ?? 0) + 1);

      rows.push({
        source: page.route,
        destination: clean,
        anchor: link.text,
        section: link.section,
        reason: roleFor(clean),
        status: '200 (built)',
      });
    }
  }

  contextualTargetsByPage.set(page.route, contextualTargets);
}

// --- Orphan detection -------------------------------------------------------
const inboundAny = new Map();
for (const page of pages) {
  if (page.route === '/404.html') continue;
  for (const link of links(page.html)) {
    const href = link.href;
    if (!href || !href.startsWith('/') || /^\/\//.test(href)) continue;
    const [target] = href.split('#');
    const clean = target === '' ? '/' : target;
    if (clean === page.route) continue;
    inboundAny.set(clean, (inboundAny.get(clean) ?? 0) + 1);
  }
}
for (const page of pages) {
  if (page.route === '/404.html' || page.route === '/') continue;
  // noindex pages (404, thank-you) are reached by redirect, not by links.
  if (/name="robots"[^>]*content="[^"]*noindex/i.test(page.html)) continue;
  if (!inboundAny.has(page.route)) {
    errors.push(`Orphan page — nothing links to ${page.route}`);
  }
}

// --- Contextual coverage ----------------------------------------------------
// Policy, form and utility pages are excluded: their job is not to route
// readers onward, and padding them with links would be exactly the behaviour
// the linking rules warn against.
const EXCLUDED_FROM_COVERAGE = new Set([
  '/404.html',
  '/',
  '/products/',
  '/request-a-quote/',
  '/contact/',
  '/sitemap/',
  '/blog/',
  '/locations/',
  '/privacy-policy/',
  '/terms-and-conditions/',
  '/shipping-policy/',
  '/refund-revision-policy/',
  '/packaging-disclaimer/',
  '/accessibility/',
]);

const contentPages = pages.filter(
  (page) =>
    !EXCLUDED_FROM_COVERAGE.has(page.route) &&
    page.route.split('/').filter(Boolean).length === 1 &&
    classify(page.route) === 'page',
);

for (const page of contentPages) {
  const contextual = contextualTargetsByPage.get(page.route) ?? new Set();
  if (contextual.size < 3) {
    warnings.push(
      `${page.route} — only ${contextual.size} distinct contextual link targets in page copy`,
    );
  }
}

// --- Identical link-set detection -------------------------------------------
const signatures = new Map();
for (const [route, targets] of contextualTargetsByPage) {
  if (targets.size < 3) continue;
  const signature = [...targets].sort().join('|');
  if (!signatures.has(signature)) signatures.set(signature, []);
  signatures.get(signature).push(route);
}
for (const [, routes] of signatures) {
  if (routes.length > 1) {
    errors.push(`Identical contextual link set on: ${routes.join(', ')}`);
  }
}

// --- Report -----------------------------------------------------------------
rows.sort((a, b) => a.source.localeCompare(b.source) || a.destination.localeCompare(b.destination));

const byDestination = [...inboundContextual.entries()].sort((a, b) => b[1] - a[1]);

const report = `# Internal link audit

Generated from the built output by \`npm run audit:links\`.

- Pages crawled: **${pages.length}**
- Contextual in-copy links recorded: **${rows.length}**
- Distinct link destinations: **${inboundContextual.size}**
- Hard failures: **${errors.length}**
- Advisories: **${warnings.length}**

Navigation, breadcrumb, footer and card-grid links are excluded from the table
below; only links written inside page copy are counted, because those are the
ones the internal-linking requirements are about.

## Contextual links received, by destination

| Destination | Contextual inbound links |
| --- | ---: |
${byDestination.map(([destination, count]) => `| \`${destination}\` | ${count} |`).join('\n')}

## Full link map

| Source page | Destination | Anchor text | Section | Why the destination is relevant | Status |
| --- | --- | --- | --- | --- | --- |
${rows
  .map(
    (row) =>
      `| \`${row.source}\` | \`${row.destination}\` | ${row.anchor.replace(/\|/g, '\\|')} | ${row.section.replace(/\|/g, '\\|')} | ${row.reason} | ${row.status} |`,
  )
  .join('\n')}

## Checks performed

| Check | Result |
| --- | --- |
| No broken internal links | ${errors.some((e) => e.includes('does not exist')) ? 'FAIL' : 'pass'} |
| Every internal URL ends in a trailing slash | ${errors.some((e) => e.includes('trailing slash')) ? 'FAIL' : 'pass'} |
| No absolute self-links (non-canonical form) | ${errors.some((e) => e.includes('absolute self-link')) ? 'FAIL' : 'pass'} |
| No generic anchor text in page copy | ${errors.some((e) => e.includes('generic anchor')) ? 'FAIL' : 'pass'} |
| No orphaned indexable pages | ${errors.some((e) => e.startsWith('Orphan')) ? 'FAIL' : 'pass'} |
| No two pages share an identical contextual link set | ${errors.some((e) => e.startsWith('Identical')) ? 'FAIL' : 'pass'} |
| External links carry rel="noopener" | ${errors.some((e) => e.includes('noopener')) ? 'FAIL' : 'pass'} |

${errors.length > 0 ? `## Failures\n\n${errors.map((e) => `- ${e}`).join('\n')}\n` : ''}
${warnings.length > 0 ? `## Advisories\n\n${warnings.map((w) => `- ${w}`).join('\n')}\n` : ''}
`;

await mkdir(fileURLToPath(new URL('../docs/', import.meta.url)), { recursive: true });
await writeFile(fileURLToPath(new URL('../docs/internal-link-audit.md', import.meta.url)), report, 'utf8');

console.log(`\nInternal link audit — ${pages.length} pages, ${rows.length} contextual links`);
for (const warning of warnings) console.log(`  ${WARN} ${warning}`);
for (const error of errors) console.log(`  ${FAIL} ${error}`);

if (errors.length === 0) {
  console.log(`  ${OK} No broken links, no trailing-slash issues, no orphans, no generic anchors`);
  console.log('  Report written to docs/internal-link-audit.md\n');
  process.exit(0);
}
console.log(`\n${FAIL} ${errors.length} link failure(s). Report written to docs/internal-link-audit.md\n`);
process.exit(1);
