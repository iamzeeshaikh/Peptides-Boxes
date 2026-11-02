import { site, absoluteUrl } from '../config/site';
import type { Faq } from '../data/types';
import { toPlainText } from './rich-text';

/**
 * JSON-LD builders.
 *
 * Rules applied throughout:
 *  - Product pages emit merchant commercial data (an Offer with a
 *    starting-from wholesale unit price, availability, condition, shipping
 *    destination and return policy) so Google product snippets and merchant
 *    listing experiences are eligible. The same starting price is rendered
 *    visibly in each product page's quick facts, so the structured data
 *    mirrors advertised on-page content; exact pricing is quoted per job.
 *  - No aggregateRating or review markup is emitted anywhere, because the
 *    site publishes no reviews or testimonials. Structured-data ratings
 *    must mirror visible review content.
 *  - No LocalBusiness, because there is no verified public premises.
 *  - FAQPage is only emitted by pages that render the same questions in
 *    visible HTML.
 */

type Json = Record<string, unknown>;

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

export function organizationSchema(): Json {
  const org: Json = {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.name,
    legalName: site.legalName,
    url: `${site.url}/`,
    // Google needs a logo on Organization to consider the knowledge-panel /
    // brand treatments; without it the node was ineligible.
    logo: {
      '@type': 'ImageObject',
      url: `${site.url}/apple-touch-icon.png`,
      width: 180,
      height: 180,
    },
    description: site.shortDescription,
    slogan: site.tagline,
    knowsAbout: [
      'Custom folding cartons',
      'Rigid boxes',
      'Die-cut packaging inserts',
      'EVA foam inserts',
      'Thermoformed trays',
      'Pressure-sensitive labels',
      'Corrugated shipping packaging',
    ],
    areaServed: { '@type': 'Country', name: 'United States' },
    email: `${site.email.user}@${site.email.domain}`,
  };

  if (site.social.length > 0) {
    org.sameAs = site.social.map((s) => s.url);
  }

  if (site.address) {
    org.address = {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: 'US',
    };
  }

  const contactPoint: Json = {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: `${site.email.user}@${site.email.domain}`,
    availableLanguage: ['English'],
    areaServed: 'US',
  };
  if (site.phone) contactPoint.telephone = site.phone;
  org.contactPoint = [contactPoint];

  return org;
}

/**
 * Advertised starting-from wholesale unit prices (USD).
 *
 * These are the "from $X per unit at volume" figures rendered visibly in
 * every product page's quick facts, anchored to the site's own configurator
 * model (base $0.34/unit + option adjustments, scaled by volume — its
 * minimum displayed unit price works out to ~$0.45 at the largest run).
 * The Offer price below mirrors that visible advertised figure; exact
 * pricing remains quoted per job.
 */
export const PRODUCT_PRICE = '0.50';
export const PRODUCT_CURRENCY = 'USD';

/** Starting-from wholesale unit price (USD) by category slug. */
const CATEGORY_STARTING_PRICE: Record<string, string> = {
  'vial-size-packaging': '0.45',
  'vial-kit-boxes': '0.85',
  'peptide-box-styles': '0.45',
  'peptide-box-inserts': '0.20',
  'compound-specific-packaging': '0.45',
  'peptide-vial-labels': '0.05',
};

export function startingPriceFor(categorySlug?: string): string {
  return (categorySlug && CATEGORY_STARTING_PRICE[categorySlug]) || PRODUCT_PRICE;
}

function priceValidUntil(): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return d.toISOString().slice(0, 10);
}

export function websiteSchema(): Json {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: `${site.url}/`,
    name: site.name,
    description: site.shortDescription,
    publisher: { '@id': ORG_ID },
    inLanguage: site.locale,
  };
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbSchema(crumbs: Crumb[]): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function webPageSchema(options: {
  path: string;
  name: string;
  description: string;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
  datePublished?: string;
  dateModified?: string;
}): Json {
  const page: Json = {
    '@type': options.type ?? 'WebPage',
    '@id': `${absoluteUrl(options.path)}#webpage`,
    url: absoluteUrl(options.path),
    name: options.name,
    description: options.description,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: site.locale,
  };
  if (options.datePublished) page.datePublished = options.datePublished;
  if (options.dateModified) page.dateModified = options.dateModified;
  return page;
}

/**
 * Product schema with merchant commercial data.
 *
 * Emits an Offer (starting-from wholesale unit price, in stock, sold by the
 * organization) so Google product snippets and merchant listing snippets
 * qualify. The price mirrors the "from $X per unit at volume" figure that
 * each product page renders visibly in its quick facts. Shipping and return
 * details mirror the published policy pages: ships US-wide (rate and lead
 * time are quoted per job, so no rate or day counts are asserted) and
 * custom-made packaging is not returnable (/refund-revision-policy/ —
 * defects are remade or credited). No aggregateRating: the site has no
 * published reviews or testimonials, and structured-data ratings must
 * mirror visible content.
 */
export function productSchema(options: {
  name: string;
  description: string;
  path: string;
  images: string[];
  category: string;
  categorySlug?: string;
  material?: string[];
}): Json {
  const url = absoluteUrl(options.path);
  const product: Json = {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: options.name,
    description: options.description,
    url,
    image: options.images,
    category: options.category,
    sku: `PB-${options.path.replace(/\//g, '').toUpperCase()}`,
    manufacturer: { '@id': ORG_ID },
    brand: { '@type': 'Brand', name: site.name },
    offers: {
      '@type': 'Offer',
      '@id': `${url}#offer`,
      url,
      priceCurrency: PRODUCT_CURRENCY,
      price: startingPriceFor(options.categorySlug),
      priceValidUntil: priceValidUntil(),
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': ORG_ID },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
        // No shippingRate or deliveryTime: the shipping policy page states
        // freight and lead time are quoted per job, not published figures.
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'US',
        // Mirrors /refund-revision-policy/: custom-made packaging is not
        // returnable; defects are remade or credited instead.
        returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
      },
    },
  };
  if (options.material && options.material.length > 0) {
    // One text value: Google's merchant listing check flags an array of
    // materials as a "Duplicate field material" warning.
    product.material = options.material.join(', ');
  }
  return product;
}

export function faqSchema(faqs: Faq[]): Json {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a.map((paragraph) => toPlainText(paragraph)).join(' '),
      },
    })),
  };
}

export function blogPostingSchema(options: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  image?: string;
  wordCount?: number;
}): Json {
  const posting: Json = {
    '@type': 'BlogPosting',
    '@id': `${absoluteUrl(options.path)}#article`,
    headline: options.headline,
    description: options.description,
    url: absoluteUrl(options.path),
    datePublished: options.datePublished,
    dateModified: options.dateModified,
    inLanguage: site.locale,
    isPartOf: { '@id': SITE_ID },
    mainEntityOfPage: { '@id': `${absoluteUrl(options.path)}#webpage` },
    author: {
      '@type': 'Organization',
      name: `${site.name} Editorial Team`,
      url: `${site.url}/about/`,
    },
    publisher: { '@id': ORG_ID },
  };
  if (options.image) posting.image = options.image;
  if (options.wordCount) posting.wordCount = options.wordCount;
  return posting;
}

export function collectionPageSchema(options: {
  path: string;
  name: string;
  description: string;
  items: Array<{ name: string; path: string }>;
}): Json {
  return {
    '@type': 'CollectionPage',
    '@id': `${absoluteUrl(options.path)}#webpage`,
    url: absoluteUrl(options.path),
    name: options.name,
    description: options.description,
    isPartOf: { '@id': SITE_ID },
    inLanguage: site.locale,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: options.items.length,
      itemListElement: options.items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    },
  };
}

/** Wraps one or more nodes into a single @graph document. */
export function graph(nodes: Json[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes });
}
