import type { Faq } from './types';
import pageFaqs from './page-faqs.json';

/**
 * FAQ copy keyed by route, in two roles:
 *
 *  - for pages that already carried FAQs (categories, guides, state pages, the
 *    service-areas hub) the entries are appended to the page's own list so the
 *    page reaches ten questions;
 *  - for pages that had none (blog posts, the blog and products indexes,
 *    About, Contact, Request a quote) they are the page's FAQ block.
 *
 * Answers use the same inline link syntax as every other Faq on the site and
 * render through FaqList, so the FAQPage schema a page emits is always built
 * from the questions it shows.
 */
interface PageFaqEntry {
  h2: string;
  faqs: Array<{ q: string; a: string }>;
}
const DATA = pageFaqs as Record<string, PageFaqEntry>;

const toFaqs = (entry?: PageFaqEntry): Faq[] =>
  entry ? entry.faqs.map((f) => ({ q: f.q, a: [f.a] })) : [];

/** The page's own FAQs followed by the extras written for that route. */
export function withExtras(route: string, base: Faq[]): Faq[] {
  const extra = toFaqs(DATA[route]);
  const seen = new Set(base.map((f) => f.q.trim().toLowerCase()));
  return [...base, ...extra.filter((f) => !seen.has(f.q.trim().toLowerCase()))];
}

/** The FAQ block for a page that had none. Empty when nothing is authored. */
export function faqsFor(route: string): Faq[] {
  return toFaqs(DATA[route]);
}

export function faqHeading(route: string, fallback = 'Frequently asked questions'): string {
  return DATA[route]?.h2 || fallback;
}
