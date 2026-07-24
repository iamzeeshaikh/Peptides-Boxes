import { indexableProducts } from './products';
import { categories } from './categories';
import { indexableLocations } from './locations';

export interface RouteEntry {
  path: string;
  title: string;
  group: 'core' | 'category' | 'product' | 'resource' | 'policy' | 'location' | 'blog';
  /** Relative weight used for sitemap priority. */
  priority: number;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
}

/**
 * The single source of truth for which URLs exist and which are indexable.
 * The XML sitemap, the HTML sitemap and the internal link audit all read
 * from here, so a page can never be indexed without being registered.
 *
 * Deliberately excluded: /api/*, the 404 page, and any route marked
 * `indexable: false` in its data file.
 */
export const coreRoutes: RouteEntry[] = [
  { path: '/', title: 'Custom Peptide Boxes', group: 'core', priority: 1.0, changefreq: 'weekly' },
  { path: '/products/', title: 'All Products', group: 'core', priority: 0.9, changefreq: 'weekly' },
  {
    path: '/custom-peptide-packaging/',
    title: 'Custom Peptide Packaging',
    group: 'core',
    priority: 0.8,
    changefreq: 'monthly',
  },
  {
    path: '/custom-box-inserts/',
    title: 'Custom Box Inserts',
    group: 'resource',
    priority: 0.75,
    changefreq: 'monthly',
  },
  {
    path: '/printing-finishes/',
    title: 'Printing and Finishes',
    group: 'resource',
    priority: 0.75,
    changefreq: 'monthly',
  },
  {
    path: '/packaging-materials/',
    title: 'Packaging Materials',
    group: 'resource',
    priority: 0.75,
    changefreq: 'monthly',
  },
  { path: '/how-to-order/', title: 'How to Order', group: 'resource', priority: 0.7, changefreq: 'monthly' },
  {
    path: '/artwork-guidelines/',
    title: 'Artwork Guidelines',
    group: 'resource',
    priority: 0.7,
    changefreq: 'monthly',
  },
  {
    path: '/request-a-quote/',
    title: 'Request a Quote',
    group: 'core',
    priority: 0.9,
    changefreq: 'monthly',
  },
  { path: '/about/', title: 'About Us', group: 'core', priority: 0.6, changefreq: 'yearly' },
  { path: '/contact/', title: 'Contact', group: 'core', priority: 0.7, changefreq: 'yearly' },
  { path: '/faqs/', title: 'FAQs', group: 'resource', priority: 0.6, changefreq: 'monthly' },
  { path: '/blog/', title: 'Blog', group: 'resource', priority: 0.7, changefreq: 'weekly' },
  { path: '/locations/', title: 'Service Areas', group: 'core', priority: 0.6, changefreq: 'monthly' },
  { path: '/sitemap/', title: 'Site Map', group: 'core', priority: 0.3, changefreq: 'monthly' },
];

export const policyRoutes: RouteEntry[] = [
  { path: '/privacy-policy/', title: 'Privacy Policy', group: 'policy', priority: 0.3, changefreq: 'yearly' },
  {
    path: '/terms-and-conditions/',
    title: 'Terms and Conditions',
    group: 'policy',
    priority: 0.3,
    changefreq: 'yearly',
  },
  { path: '/shipping-policy/', title: 'Shipping Policy', group: 'policy', priority: 0.3, changefreq: 'yearly' },
  {
    path: '/refund-revision-policy/',
    title: 'Refund and Revision Policy',
    group: 'policy',
    priority: 0.3,
    changefreq: 'yearly',
  },
  {
    path: '/packaging-disclaimer/',
    title: 'Packaging Disclaimer',
    group: 'policy',
    priority: 0.4,
    changefreq: 'yearly',
  },
  {
    path: '/accessibility/',
    title: 'Accessibility Statement',
    group: 'policy',
    priority: 0.3,
    changefreq: 'yearly',
  },
];

export const categoryRoutes: RouteEntry[] = categories.map((category) => ({
  path: category.path,
  title: category.name,
  group: 'category',
  priority: 0.85,
  changefreq: 'weekly',
}));

export const productRoutes: RouteEntry[] = indexableProducts.map((product) => ({
  path: product.path,
  title: product.name,
  group: 'product',
  priority: 0.8,
  changefreq: 'monthly',
}));

export const locationRoutes: RouteEntry[] = indexableLocations.map((location) => ({
  path: location.path,
  title: `Custom Peptide Packaging in ${location.state}`,
  group: 'location',
  priority: 0.5,
  changefreq: 'monthly',
}));

/** Every indexable route except blog posts, which are added at build time. */
export const staticRoutes: RouteEntry[] = [
  ...coreRoutes,
  ...categoryRoutes,
  ...productRoutes,
  ...locationRoutes,
  ...policyRoutes,
];

/** Build-time guard against duplicate or malformed paths. */
{
  const seen = new Set<string>();
  for (const route of staticRoutes) {
    if (!route.path.startsWith('/') || !route.path.endsWith('/')) {
      throw new Error(`Route path must start and end with "/": ${route.path}`);
    }
    if (seen.has(route.path)) throw new Error(`Duplicate route registered: ${route.path}`);
    seen.add(route.path);
  }
}
