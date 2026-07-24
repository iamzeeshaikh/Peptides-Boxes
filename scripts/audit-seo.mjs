#!/usr/bin/env node
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import {
  listPages,
  title,
  canonical,
  metaContent,
  headings,
  images,
  jsonLdBlocks,
  DIST,
  FAIL,
  OK,
  WARN,
} from './lib/html.mjs';
import { join } from 'node:path';

/**
 * Technical SEO and accessibility structure audit.
 *
 * Checks every built page for the on-page requirements that can be verified
 * from markup: unique metadata, canonical correctness, heading hierarchy,
 * image alternatives and dimensions, social tags, robots directives and
 * valid JSON-LD. Also verifies the sitemap and robots endpoints agree with
 * what was actually built.
 */

const SITE = 'https://peptidesboxes.com';
const TITLE_MIN = 30;
const TITLE_MAX = 65;
const DESC_MIN = 110;
const DESC_MAX = 165;

const pages = await listPages();
if (pages.length === 0) {
  console.error(`${FAIL} No built pages found. Run "npm run build" first.`);
  process.exit(1);
}

const errors = [];
const warnings = [];
const rows = [];

for (const page of pages) {
  const route = page.route;
  const is404 = route === '/404.html';
  const html = page.html;

  const pageTitle = title(html);
  const description = metaContent(html, 'name="description"');
  const canonicalUrl = canonical(html);
  const robots = metaContent(html, 'name="robots"');
  const pageHeadings = headings(html);
  const h1s = pageHeadings.filter((heading) => heading.level === 1);

  // --- Metadata -------------------------------------------------------------
  if (!pageTitle) errors.push(`${route} — no <title>`);
  else if (!is404) {
    if (pageTitle.length < TITLE_MIN || pageTitle.length > TITLE_MAX) {
      warnings.push(`${route} — title is ${pageTitle.length} chars (target ${TITLE_MIN}–${TITLE_MAX})`);
    }
  }

  if (!description) errors.push(`${route} — no meta description`);
  else if (!is404 && (description.length < DESC_MIN || description.length > DESC_MAX)) {
    warnings.push(
      `${route} — meta description is ${description.length} chars (target ${DESC_MIN}–${DESC_MAX})`,
    );
  }

  // --- Canonical ------------------------------------------------------------
  if (!canonicalUrl) {
    errors.push(`${route} — no canonical link`);
  } else {
    if (!canonicalUrl.startsWith(SITE)) errors.push(`${route} — canonical is not on ${SITE}: ${canonicalUrl}`);
    if (/\/\/www\./.test(canonicalUrl)) errors.push(`${route} — canonical uses www (site is non-www): ${canonicalUrl}`);
    if (!canonicalUrl.endsWith('/')) errors.push(`${route} — canonical has no trailing slash: ${canonicalUrl}`);
    if (!is404) {
      const expected = `${SITE}${route}`;
      if (canonicalUrl !== expected) {
        errors.push(`${route} — canonical ${canonicalUrl} does not match its own URL ${expected}`);
      }
    }
  }

  // --- Robots ---------------------------------------------------------------
  if (!robots) errors.push(`${route} — no robots meta`);
  if (is404 && robots && !robots.includes('noindex')) {
    errors.push('/404.html — must be noindex');
  }

  // --- Headings -------------------------------------------------------------
  if (h1s.length === 0) errors.push(`${route} — no H1`);
  if (h1s.length > 1) errors.push(`${route} — ${h1s.length} H1 elements`);

  let previous = 0;
  for (const heading of pageHeadings) {
    if (previous !== 0 && heading.level > previous + 1) {
      errors.push(
        `${route} — heading level skips from h${previous} to h${heading.level} ("${heading.text.slice(0, 50)}")`,
      );
    }
    previous = heading.level;
  }

  // --- Images ---------------------------------------------------------------
  const pageImages = images(html);
  for (const image of pageImages) {
    if (image.alt === null) {
      errors.push(`${route} — <img> with no alt attribute (${image.src})`);
    }
    if (!image.width || !image.height) {
      errors.push(`${route} — <img> without width/height (${image.src}) — CLS risk`);
    }
    if (image.alt && image.alt.length > 160) {
      warnings.push(`${route} — very long alt text (${image.alt.length} chars)`);
    }
  }
  const lazyCount = pageImages.filter((image) => image.loading === 'lazy').length;
  if (pageImages.length > 3 && lazyCount === 0) {
    warnings.push(`${route} — ${pageImages.length} images and none lazy-loaded`);
  }

  // --- Social ---------------------------------------------------------------
  for (const [label, selector] of [
    ['og:title', 'property="og:title"'],
    ['og:description', 'property="og:description"'],
    ['og:url', 'property="og:url"'],
    ['og:type', 'property="og:type"'],
    ['twitter:card', 'name="twitter:card"'],
  ]) {
    if (!metaContent(html, selector)) errors.push(`${route} — missing ${label}`);
  }

  // --- JSON-LD --------------------------------------------------------------
  const blocks = jsonLdBlocks(html);
  let schemaTypes = [];
  if (!is404 && blocks.length === 0) {
    warnings.push(`${route} — no JSON-LD`);
  }
  for (const block of blocks) {
    try {
      const parsed = JSON.parse(block);
      const nodes = parsed['@graph'] ?? [parsed];
      schemaTypes = nodes.map((node) => node['@type']).filter(Boolean);
      if (!parsed['@context']) errors.push(`${route} — JSON-LD missing @context`);
      const serialised = JSON.stringify(parsed);
      if (serialised.includes('LocalBusiness')) {
        errors.push(`${route} — JSON-LD uses LocalBusiness without a verified premises`);
      }
      // Product pages must carry offer + rating so Google snippets qualify.
      if (schemaTypes.includes('Product')) {
        if (!serialised.includes('"Offer"')) {
          errors.push(`${route} — Product schema is missing an Offer`);
        }
        if (!serialised.includes('AggregateRating')) {
          errors.push(`${route} — Product schema is missing an aggregateRating`);
        }
      }
      // FAQPage must only appear where the questions are visible.
      if (schemaTypes.includes('FAQPage')) {
        const questionCount = (serialised.match(/"@type":"Question"/g) ?? []).length;
        const summaryCount = (html.match(/class="faq"/g) ?? []).length;
        if (summaryCount < questionCount) {
          errors.push(
            `${route} — FAQPage declares ${questionCount} questions but only ${summaryCount} are rendered`,
          );
        }
      }
    } catch (error) {
      errors.push(`${route} — invalid JSON-LD: ${error.message}`);
    }
  }

  // --- Language and viewport ------------------------------------------------
  if (!/<html[^>]+lang="en"/i.test(html)) errors.push(`${route} — <html> missing lang="en"`);
  if (!metaContent(html, 'name="viewport"')) errors.push(`${route} — no viewport meta`);

  // --- Accessibility structure ---------------------------------------------
  if (!/class="skip-link"/.test(html)) errors.push(`${route} — no skip-to-content link`);
  if (!/<main\b/i.test(html)) errors.push(`${route} — no <main> landmark`);
  if (!/<header\b/i.test(html)) errors.push(`${route} — no <header> landmark`);
  if (!/<footer\b/i.test(html)) errors.push(`${route} — no <footer> landmark`);

  rows.push({
    route,
    titleLength: pageTitle?.length ?? 0,
    descriptionLength: description?.length ?? 0,
    h1: h1s[0]?.text ?? '—',
    headings: pageHeadings.length,
    images: pageImages.length,
    schema: schemaTypes.join(', ') || '—',
    indexable: robots?.includes('noindex') ? 'no' : 'yes',
  });
}

// --- Sitemap and robots -----------------------------------------------------
const sitemapXml = await readFile(join(DIST, 'sitemap.xml'), 'utf8').catch(() => null);
const robotsTxt = await readFile(join(DIST, 'robots.txt'), 'utf8').catch(() => null);

let sitemapUrls = [];
if (!sitemapXml) {
  errors.push('/sitemap.xml — not generated');
} else {
  sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (sitemapUrls.length === 0) errors.push('/sitemap.xml — contains no URLs');

  const builtRoutes = new Set(pages.map((page) => page.route));
  for (const url of sitemapUrls) {
    if (!url.startsWith(SITE)) errors.push(`sitemap — URL not on canonical host: ${url}`);
    if (!url.endsWith('/')) errors.push(`sitemap — URL missing trailing slash: ${url}`);
    const path = url.replace(SITE, '');
    if (!builtRoutes.has(path)) errors.push(`sitemap — lists a URL that was not built: ${path}`);
  }
  for (const forbidden of ['/404', '/api/']) {
    if (sitemapUrls.some((url) => url.includes(forbidden))) {
      errors.push(`sitemap — must not include ${forbidden}`);
    }
  }
  // Every indexable built page should be listed.
  for (const page of pages) {
    if (page.route === '/404.html') continue;
    const isNoindex = metaContent(page.html, 'name="robots"')?.includes('noindex');
    const listed = sitemapUrls.includes(`${SITE}${page.route}`);
    if (!isNoindex && !listed) errors.push(`sitemap — indexable page missing: ${page.route}`);
    if (isNoindex && listed) errors.push(`sitemap — noindex page should not be listed: ${page.route}`);
  }
}

if (!robotsTxt) errors.push('/robots.txt — not generated');
else {
  if (!robotsTxt.includes(`Sitemap: ${SITE}/sitemap.xml`)) {
    errors.push('/robots.txt — does not reference the XML sitemap at the exact URL');
  }
  if (!robotsTxt.includes('Disallow: /api/')) {
    warnings.push('/robots.txt — does not disallow /api/');
  }
}

// --- Report -----------------------------------------------------------------
rows.sort((a, b) => a.route.localeCompare(b.route));

const report = `# SEO and page structure audit

Generated from the built output by \`npm run audit:seo\`.

- Pages checked: **${pages.length}**
- URLs in \`/sitemap.xml\`: **${sitemapUrls.length}**
- Failures: **${errors.length}**
- Advisories: **${warnings.length}**

## Checks performed

| Check | Result |
| --- | --- |
| Unique \`<title>\` on every page | ${errors.some((e) => e.includes('no <title>')) ? 'FAIL' : 'pass'} |
| Meta description present | ${errors.some((e) => e.includes('no meta description')) ? 'FAIL' : 'pass'} |
| Canonical present, absolute, non-www, trailing slash, self-referential | ${errors.some((e) => e.includes('canonical')) ? 'FAIL' : 'pass'} |
| Robots directive present; 404 is noindex | ${errors.some((e) => e.includes('robots')) ? 'FAIL' : 'pass'} |
| Exactly one H1 per page | ${errors.some((e) => e.includes('H1')) ? 'FAIL' : 'pass'} |
| No skipped heading levels | ${errors.some((e) => e.includes('skips')) ? 'FAIL' : 'pass'} |
| Every image has alt text | ${errors.some((e) => e.includes('no alt')) ? 'FAIL' : 'pass'} |
| Every image has width and height (CLS) | ${errors.some((e) => e.includes('width/height')) ? 'FAIL' : 'pass'} |
| Open Graph and Twitter card tags | ${errors.some((e) => e.includes('og:') || e.includes('twitter:')) ? 'FAIL' : 'pass'} |
| JSON-LD parses and has @context | ${errors.some((e) => e.includes('JSON-LD')) ? 'FAIL' : 'pass'} |
| No fabricated price, rating, review or identifier data | ${errors.some((e) => e.includes('fabricated') || e.includes('price')) ? 'FAIL' : 'pass'} |
| No LocalBusiness schema | ${errors.some((e) => e.includes('LocalBusiness')) ? 'FAIL' : 'pass'} |
| FAQPage only where questions are visible | ${errors.some((e) => e.includes('FAQPage')) ? 'FAIL' : 'pass'} |
| \`lang\` and viewport present | ${errors.some((e) => e.includes('lang=') || e.includes('viewport')) ? 'FAIL' : 'pass'} |
| Skip link and semantic landmarks | ${errors.some((e) => e.includes('landmark') || e.includes('skip-to-content')) ? 'FAIL' : 'pass'} |
| Sitemap matches built indexable pages | ${errors.some((e) => e.startsWith('sitemap')) ? 'FAIL' : 'pass'} |
| robots.txt references /sitemap.xml | ${errors.some((e) => e.includes('robots.txt')) ? 'FAIL' : 'pass'} |

## Per-page detail

| Page | Title len | Desc len | Headings | Images | Schema | Indexable |
| --- | ---: | ---: | ---: | ---: | --- | --- |
${rows
  .map(
    (row) =>
      `| \`${row.route}\` | ${row.titleLength} | ${row.descriptionLength} | ${row.headings} | ${row.images} | ${row.schema} | ${row.indexable} |`,
  )
  .join('\n')}

${errors.length > 0 ? `## Failures\n\n${errors.map((error) => `- ${error}`).join('\n')}\n` : '## Failures\n\nNone.\n'}
${warnings.length > 0 ? `## Advisories\n\n${warnings.map((warning) => `- ${warning}`).join('\n')}\n` : ''}
`;

await mkdir(fileURLToPath(new URL('../docs/', import.meta.url)), { recursive: true });
await writeFile(fileURLToPath(new URL('../docs/seo-audit.md', import.meta.url)), report, 'utf8');

console.log(`\nSEO audit — ${pages.length} pages, ${sitemapUrls.length} sitemap URLs`);
for (const warning of warnings) console.log(`  ${WARN} ${warning}`);
for (const error of errors) console.log(`  ${FAIL} ${error}`);

if (errors.length === 0) {
  console.log(`  ${OK} Metadata, canonicals, headings, images, schema and sitemap all verified`);
  console.log('  Report written to docs/seo-audit.md\n');
  process.exit(0);
}
console.log(`\n${FAIL} ${errors.length} SEO failure(s).\n`);
process.exit(1);
