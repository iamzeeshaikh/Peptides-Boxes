/**
 * Centralised site configuration.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * THIS IS THE ONE FILE TO EDIT BEFORE LAUNCH.
 * ─────────────────────────────────────────────────────────────────────────
 *
 * Anything that is not yet verified is left as `null`. Every component in the
 * site checks for `null` and simply omits that detail rather than printing a
 * placeholder, so the published site never shows invented business
 * information. Fill a value in and it appears automatically in the header,
 * footer, contact page and structured data.
 *
 * Values can also be supplied through environment variables at build time
 * (see `.env.example`), which is useful when the same codebase is deployed to
 * a staging domain.
 */

const env = import.meta.env;

/** Reads a public env var, treating empty strings as "not configured". */
function fromEnv(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export interface ContactChannel {
  /** Local part of the address, e.g. "quotes". */
  user: string;
  /** Domain part, e.g. "peptidesboxes.com". */
  domain: string;
  /** Human label used in link text and headings. */
  label: string;
}

export const site = {
  name: 'Peptides Boxes',
  legalName: 'Peptides Boxes',
  /** Canonical origin. www is the canonical host, always https, no trailing slash here. */
  url: 'https://www.peptidesboxes.com',
  locale: 'en-US',
  language: 'en',
  countryCode: 'US',

  tagline: 'Custom packaging for peptide vials',
  shortDescription:
    'Peptides Boxes designs and produces custom cartons, rigid boxes, inserts, labels and shipping packaging built around glass vials.',

  /**
   * Contact addresses are stored in parts so they can be assembled in the
   * browser rather than printed as plain `mailto:` text in the HTML source.
   * See `src/components/EmailLink.astro`.
   */
  email: {
    quotes: {
      user: fromEnv(env.PUBLIC_QUOTE_EMAIL_USER) ?? 'quotes',
      domain: fromEnv(env.PUBLIC_EMAIL_DOMAIN) ?? 'peptidesboxes.com',
      label: 'Quotes and new projects',
    } satisfies ContactChannel,
    support: {
      user: fromEnv(env.PUBLIC_SUPPORT_EMAIL_USER) ?? 'hello',
      domain: fromEnv(env.PUBLIC_EMAIL_DOMAIN) ?? 'peptidesboxes.com',
      label: 'General enquiries',
    } satisfies ContactChannel,
    artwork: {
      user: fromEnv(env.PUBLIC_ARTWORK_EMAIL_USER) ?? 'artwork',
      domain: fromEnv(env.PUBLIC_EMAIL_DOMAIN) ?? 'peptidesboxes.com',
      label: 'Artwork and print files',
    } satisfies ContactChannel,
  },

  /**
   * ── NOT YET VERIFIED ──────────────────────────────────────────────────
   * Leave as `null` until the real details are confirmed. Nothing is
   * rendered while these are null.
   */
  phone: fromEnv(env.PUBLIC_PHONE), // e.g. '+1 555 000 0000'
  phoneDisplay: fromEnv(env.PUBLIC_PHONE_DISPLAY), // e.g. '(555) 000-0000'
  address: null as null | {
    street: string;
    locality: string;
    region: string;
    postalCode: string;
    country: string;
  },
  businessHours: null as null | string, // e.g. 'Mon–Fri, 9:00–17:00 CT'

  /** Only add profiles that genuinely exist. Empty array renders nothing. */
  social: [] as Array<{ name: string; url: string }>,

  /** Year the site content was last reviewed; used in policy pages. */
  policiesUpdated: '2026-07-01',

  /** Shown in the footer and on compliance-sensitive pages. */
  disclaimer:
    'Peptides Boxes supplies custom empty packaging, inserts, labels and related packaging components. We do not manufacture, sell, prescribe or distribute peptides, medications or vial contents. Customers are responsible for ensuring that their products, labeling, marketing, storage and distribution comply with all applicable laws, regulations and industry requirements.',
} as const;

/**
 * Short service benefits used in the announcement bar and trust strip.
 * These are deliberately qualitative — no timescales, quantities or
 * guarantees are claimed anywhere on the site.
 */
export const serviceBenefits = [
  'Custom sizes & inserts',
  'Low minimum orders',
  'Free design support',
  'Fast turnaround',
  'Nationwide shipping',
] as const;

/**
 * Analytics is intentionally not wired up. Add a measurement ID here (or via
 * the environment) and implement the loader in
 * `src/components/Analytics.astro`, which already gates on consent.
 */
export const analytics = {
  provider: fromEnv(env.PUBLIC_ANALYTICS_PROVIDER), // 'plausible' | 'ga4' | null
  siteId: fromEnv(env.PUBLIC_ANALYTICS_SITE_ID),
  /** When true, the loader waits for an explicit consent signal. */
  requireConsent: true,
} as const;

/** Absolute URL helper. Every internal path must start and end with "/". */
export function absoluteUrl(path: string): string {
  if (!path.startsWith('/')) throw new Error(`Path must start with "/": ${path}`);
  return `${site.url}${path}`;
}

/** True when at least one direct contact channel is publishable. */
export const hasPhone = Boolean(site.phone);
export const hasAddress = Boolean(site.address);
export const hasSocial = site.social.length > 0;
