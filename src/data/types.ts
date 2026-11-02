/**
 * Shared content types.
 *
 * Body copy is authored as arrays of strings. A tiny inline syntax is
 * supported by `src/lib/rich-text.ts`:
 *
 *   **bold**                 → <strong>
 *   [anchor](/some-path/)    → internal link (must be absolute path + slash)
 *
 * Contextual internal links are written directly into the sentence that needs
 * them, so the link plan for a page is reviewable in one place: this data
 * file. `scripts/audit-internal-links.mjs` extracts every link from the built
 * HTML and cross-checks it against the route registry.
 */

export type CategorySlug =
  | 'vial-size-packaging'
  | 'vial-kit-boxes'
  | 'peptide-box-styles'
  | 'peptide-box-inserts'
  | 'compound-specific-packaging'
  | 'peptide-vial-labels';

export interface ProductImage {
  /** Filename inside `src/assets/products/`, without the directory. */
  file: string;
  /** Written from what the photograph actually shows. */
  alt: string;
  /** Short caption shown under the gallery thumbnail. */
  caption: string;
}

export interface Section {
  heading: string;
  /** Optional lead paragraph rendered above any list. */
  body?: string[];
  /** Bulleted detail. Each item may use the inline link syntax. */
  list?: Array<{ term?: string; text: string }>;
  /** Optional numbered steps, rendered as an ordered list after the bullets. */
  steps?: string[];
  /** Optional comparison table (plain text cells), rendered before the outro. */
  table?: { caption: string; head: string[]; rows: string[][] };
  /** Optional closing paragraph rendered under the list. */
  outro?: string[];
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface Faq {
  q: string;
  a: string[];
}

export interface RelatedLink {
  /** Path of the related page, with a trailing slash. */
  path: string;
  /** Product or page title. */
  title: string;
  /** Why this specific page is the right next step from here. */
  why: string;
}

export interface Product {
  slug: string;
  /** Root-level path, always with a trailing slash. */
  path: string;
  name: string;
  h1: string;
  category: CategorySlug;

  /** One-line summary used on cards and in category grids. */
  summary: string;
  /** Two short paragraphs directly under the H1. */
  intro: string[];

  /** First image is the primary/LCP image for the page. */
  images: ProductImage[];

  /** Long-form, page-specific sections in display order. */
  sections: Section[];

  specs: SpecRow[];
  faqs: Faq[];
  related: RelatedLink[];

  /** Page-specific closing call to action. */
  cta: { heading: string; body: string; button: string };

  seo: { title: string; description: string };

  /** Facets used for filtering and for the specification table. */
  facets: {
    vialSizes?: string[];
    capacity?: string;
    boxStyle?: string;
    materials: string[];
    inserts: string[];
    printing: string[];
    finishes: string[];
  };

  /** Set to false to keep a page out of the sitemap and add noindex. */
  indexable?: boolean;
}

export interface Category {
  slug: CategorySlug;
  path: string;
  name: string;
  h1: string;
  navLabel: string;
  summary: string;
  intro: string[];
  sections: Section[];
  faqs: Faq[];
  seo: { title: string; description: string };
  /** Product slugs in the order they should appear in the grid. */
  products: string[];
  /** Cross-links to the other hubs, with a reason. */
  related: RelatedLink[];
  cta: { heading: string; body: string; button: string };
}

export interface LocationPage {
  slug: string;
  path: string;
  state: string;
  h1: string;
  summary: string;
  intro: string[];
  sections: Section[];
  faqs: Faq[];
  related: RelatedLink[];
  seo: { title: string; description: string };
  cta: { heading: string; body: string; button: string };
  indexable?: boolean;
}

export interface CorePage {
  path: string;
  title: string;
  /** Grouping used by the footer and HTML sitemap. */
  group: 'company' | 'resources' | 'policies' | 'shop';
}
