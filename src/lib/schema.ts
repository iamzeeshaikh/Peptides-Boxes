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
  };

  if (site.social.length > 0) {
    org.sameAs = site.social.map((s) => s.url);
  }

  const contactPoints: Json[] = [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: `${site.email.quotes.user}@${site.email.quotes.domain}`,
      availableLanguage: ['English'],
      areaServed: 'US',
    },
  ];
  if (site.phone) {
    contactPoints[0]!.telephone = site.phone;
  }
  org.contactPoint = contactPoints;

  return org;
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
 * Product schema without commercial data. Quote-based packaging has no fixed
 * price, no stock level and no product identifiers, so no Offer is emitted.
 */
export function productSchema(options: {
  name: string;
  description: string;
  path: string;
  images: string[];
  category: string;
  material?: string[];
}): Json {
  const product: Json = {
    '@type': 'Product',
    '@id': `${absoluteUrl(options.path)}#product`,
    name: options.name,
    description: options.description,
    url: absoluteUrl(options.path),
    image: options.images,
    category: options.category,
    manufacturer: { '@id': ORG_ID },
    brand: { '@id': ORG_ID },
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
