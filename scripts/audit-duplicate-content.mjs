#!/usr/bin/env node
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { listPages, mainText, title, metaContent, headings, FAIL, OK, WARN } from './lib/html.mjs';

/**
 * Duplicate content audit.
 *
 * Compares every indexable page against every other on three axes:
 *
 *  1. Exact duplication — identical titles, meta descriptions or H1s.
 *  2. Near duplication — shingle (5-gram) Jaccard similarity of body text,
 *     which catches template-swapped pages even when wording differs.
 *  3. Repeated sentences — the same sentence appearing on many pages, which
 *     is how formulaic writing usually shows up.
 *
 * Boilerplate that legitimately repeats (header, footer, disclaimer) is
 * excluded before comparison, so only authored page copy is scored.
 */

const SIMILARITY_FAIL = 0.4;
const SIMILARITY_WARN = 0.28;
const SHINGLE_SIZE = 5;
const REPEAT_SENTENCE_FAIL = 8;

/** Text that appears on every page by design and is not page content. */
const BOILERPLATE_MARKERS = [
  'Custom sizes & inserts',
  'Peptides Boxes supplies custom empty packaging',
  'Skip to main content',
  'Request a Quote',
  'All rights reserved',
];

const pages = (await listPages()).filter((page) => page.route !== '/404.html');
if (pages.length === 0) {
  console.error(`${FAIL} No built pages found. Run "npm run build" first.`);
  process.exit(1);
}

function stripBoilerplate(text) {
  let out = text;
  for (const marker of BOILERPLATE_MARKERS) {
    const index = out.indexOf(marker);
    if (index !== -1) out = out.slice(0, index) + out.slice(index + marker.length);
  }
  return out;
}

function tokenise(text) {
  return stripBoilerplate(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 2);
}

function shingles(tokens) {
  const set = new Set();
  for (let i = 0; i + SHINGLE_SIZE <= tokens.length; i += 1) {
    set.add(tokens.slice(i, i + SHINGLE_SIZE).join(' '));
  }
  return set;
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  const [small, large] = a.size < b.size ? [a, b] : [b, a];
  for (const item of small) if (large.has(item)) intersection += 1;
  return intersection / (a.size + b.size - intersection);
}

const docs = pages.map((page) => {
  const text = mainText(page.html);
  const tokens = tokenise(text);
  const pageHeadings = headings(page.html);
  return {
    route: page.route,
    title: title(page.html),
    description: metaContent(page.html, 'name="description"'),
    h1: pageHeadings.find((heading) => heading.level === 1)?.text ?? null,
    words: tokens.length,
    shingles: shingles(tokens),
    sentences: stripBoilerplate(text)
      .split(/(?<=[.!?])\s+/)
      .map((sentence) => sentence.trim())
      .filter((sentence) => sentence.split(/\s+/).length >= 10),
  };
});

const errors = [];
const warnings = [];

// --- 1. Exact duplication ---------------------------------------------------
for (const field of ['title', 'description', 'h1']) {
  const seen = new Map();
  for (const doc of docs) {
    const value = doc[field];
    if (!value) {
      errors.push(`${doc.route} — missing ${field}`);
      continue;
    }
    if (!seen.has(value)) seen.set(value, []);
    seen.get(value).push(doc.route);
  }
  for (const [value, routes] of seen) {
    if (routes.length > 1) {
      errors.push(`Duplicate ${field} on ${routes.join(', ')} — "${value.slice(0, 70)}"`);
    }
  }
}

// --- 2. Near duplication ----------------------------------------------------
const pairs = [];
for (let i = 0; i < docs.length; i += 1) {
  for (let j = i + 1; j < docs.length; j += 1) {
    const score = jaccard(docs[i].shingles, docs[j].shingles);
    if (score >= SIMILARITY_WARN) {
      pairs.push({ a: docs[i].route, b: docs[j].route, score });
    }
  }
}
pairs.sort((x, y) => y.score - x.score);

for (const pair of pairs) {
  const line = `${pair.a} ↔ ${pair.b} — ${(pair.score * 100).toFixed(1)}% shingle overlap`;
  if (pair.score >= SIMILARITY_FAIL) errors.push(`Near-duplicate: ${line}`);
  else warnings.push(`Similar: ${line}`);
}

// --- 3. Repeated sentences --------------------------------------------------
const sentenceUse = new Map();
for (const doc of docs) {
  for (const sentence of new Set(doc.sentences)) {
    const key = sentence.toLowerCase().replace(/\s+/g, ' ');
    if (!sentenceUse.has(key)) sentenceUse.set(key, []);
    sentenceUse.get(key).push(doc.route);
  }
}
const repeated = [...sentenceUse.entries()]
  .filter(([, routes]) => routes.length >= 3)
  .sort((a, b) => b[1].length - a[1].length);

for (const [sentence, routes] of repeated) {
  const line = `"${sentence.slice(0, 90)}…" on ${routes.length} pages`;
  if (routes.length >= REPEAT_SENTENCE_FAIL) errors.push(`Repeated sentence: ${line}`);
  else warnings.push(`Repeated sentence: ${line}`);
}

// --- Thin content -----------------------------------------------------------
const THIN_WORDS = 350;
for (const doc of docs) {
  if (doc.words < THIN_WORDS) {
    warnings.push(`${doc.route} — only ${doc.words} content words`);
  }
}

// --- Report -----------------------------------------------------------------
const byWords = [...docs].sort((a, b) => a.words - b.words);
const totalWords = docs.reduce((sum, doc) => sum + doc.words, 0);

const report = `# Duplicate content audit

Generated from the built output by \`npm run audit:content\`.

- Indexable pages compared: **${docs.length}**
- Total authored content words: **${totalWords.toLocaleString('en-US')}**
- Median page length: **${byWords[Math.floor(byWords.length / 2)].words} words**
- Shortest page: \`${byWords[0].route}\` (${byWords[0].words} words)
- Longest page: \`${byWords[byWords.length - 1].route}\` (${byWords[byWords.length - 1].words} words)

Header, footer, announcement bar and the site-wide disclaimer are stripped
before scoring, so the figures reflect authored page copy only.

## Method

| Check | Threshold |
| --- | --- |
| Duplicate title / meta description / H1 | any repeat fails |
| Body similarity (5-gram Jaccard) | ≥ ${SIMILARITY_FAIL * 100}% fails, ≥ ${SIMILARITY_WARN * 100}% advisory |
| Same sentence across pages | ≥ ${REPEAT_SENTENCE_FAIL} pages fails, ≥ 3 advisory |
| Content length | < ${THIN_WORDS} words advisory |

## Most similar page pairs

${
  pairs.length > 0
    ? `| Page A | Page B | Overlap |\n| --- | --- | ---: |\n${pairs
        .slice(0, 25)
        .map((pair) => `| \`${pair.a}\` | \`${pair.b}\` | ${(pair.score * 100).toFixed(1)}% |`)
        .join('\n')}`
    : `No page pair exceeded ${SIMILARITY_WARN * 100}% shingle overlap.`
}

## Page lengths

| Page | Content words |
| --- | ---: |
${[...docs]
  .sort((a, b) => a.route.localeCompare(b.route))
  .map((doc) => `| \`${doc.route}\` | ${doc.words} |`)
  .join('\n')}

${errors.length > 0 ? `## Failures\n\n${errors.map((error) => `- ${error}`).join('\n')}\n` : '## Failures\n\nNone.\n'}
${warnings.length > 0 ? `## Advisories\n\n${warnings.map((warning) => `- ${warning}`).join('\n')}\n` : ''}
`;

await mkdir(fileURLToPath(new URL('../docs/', import.meta.url)), { recursive: true });
await writeFile(
  fileURLToPath(new URL('../docs/duplicate-content-audit.md', import.meta.url)),
  report,
  'utf8',
);

console.log(`\nDuplicate content audit — ${docs.length} pages, ${totalWords.toLocaleString('en-US')} words`);
for (const warning of warnings.slice(0, 20)) console.log(`  ${WARN} ${warning}`);
if (warnings.length > 20) console.log(`  ${WARN} …and ${warnings.length - 20} more advisories`);
for (const error of errors) console.log(`  ${FAIL} ${error}`);

if (errors.length === 0) {
  console.log(`  ${OK} No duplicate titles, descriptions, H1s or near-duplicate pages`);
  console.log('  Report written to docs/duplicate-content-audit.md\n');
  process.exit(0);
}
console.log(`\n${FAIL} ${errors.length} duplication failure(s).\n`);
process.exit(1);
