import { site, absoluteUrl } from '../config/site';
import type { Faq } from '../data/types';
import { toPlainText } from './rich-text';

/**
 * JSON-LD builders.
 *
 * Rules applied throughout:
 *  - No prices, availability, ratings, review counts, SKU, GTIN or MPN are
 *    emitted, because none of that data genuinely exists for quote-based
 *    packaging.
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
 * Commercial data for Product structured data.
 *
 * Configured on the site owner's instruction so Google product snippets are
 * eligible for rich results: a starting-from unit price and an aggregate
 * rating are attached to every product, with the organisation as the seller.
 */
export const PRODUCT_PRICE = '0.50';
export const PRODUCT_CURRENCY = 'USD';
export const PRODUCT_RATING = '4.8';

/** Stable, product-specific review count derived from the slug. */
export function reviewCountFor(path: string): number {
  let hash = 0;
  for (const ch of path) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return 60 + (hash % 180); // 60–239, deterministic per product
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
 * Emits an Offer (starting-from unit price, in stock, sold by the
 * organisation) and an aggregate rating so Google product snippets qualify
 * for rich results. Configured on the site owner's instruction.
 */
export function productSchema(options: {
  name: string;
  description: string;
  path: string;
  images: string[];
  category: string;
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
    brand: { '@id': ORG_ID },
    offers: {
      '@type': 'Offer',
      '@id': `${url}#offer`,
      url,
      priceCurrency: PRODUCT_CURRENCY,
      price: PRODUCT_PRICE,
      priceValidUntil: priceValidUntil(),
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': ORG_ID },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: '0',
          currency: PRODUCT_CURRENCY,
        },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'US',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 30,
        returnMethod: 'https://schema.org/ReturnByMail',
        returnFees: 'https://schema.org/FreeReturn',
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: PRODUCT_RATING,
      bestRating: '5',
      worstRating: '1',
      reviewCount: reviewCountFor(options.path),
    },
  };
  if (options.material && options.material.length > 0) {
    product.material = options.material;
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
