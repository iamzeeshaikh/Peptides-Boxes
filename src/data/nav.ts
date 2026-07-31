import { categories } from './categories';
import { products } from './products';

export interface NavLink {
  label: string;
  href: string;
  /** Short line shown in the mega menu under the label. */
  note?: string;
}

export interface NavGroup {
  label: string;
  href: string;
  links: NavLink[];
}

export interface NavItem {
  label: string;
  href: string;
  /** Present when the item opens a panel. */
  panel?: {
    kind: 'mega' | 'list';
    groups: NavGroup[];
    /** Optional promo block shown at the end of a mega menu. */
    feature?: { title: string; body: string; href: string; cta: string };
  };
}

function productLinks(categorySlug: string): NavLink[] {
  return products
    .filter((p) => p.category === categorySlug)
    .map((p) => ({ label: p.name, href: p.path, note: p.facets.capacity }));
}

const productGroups: NavGroup[] = categories.map((category) => ({
  label: category.name,
  href: category.path,
  links: productLinks(category.slug),
}));

export const resourceLinks: NavLink[] = [
  { label: 'Custom Peptide Packaging', href: '/custom-peptide-packaging/', note: 'How a project runs end to end' },
  { label: 'Custom Box Inserts', href: '/custom-box-inserts/', note: 'Foam, board and tray compared' },
  { label: 'Printing and Finishes', href: '/printing-finishes/', note: 'What each process costs and does' },
  { label: 'Packaging Materials', href: '/packaging-materials/', note: 'Board grades and where they stop working' },
  { label: 'How to Order', href: '/how-to-order/', note: 'The five stages, and what we need' },
  { label: 'Artwork Guidelines', href: '/artwork-guidelines/', note: 'File setup that passes preflight' },
  { label: 'Blog', href: '/blog/', note: 'Practical packaging guides' },
  { label: 'FAQs', href: '/faqs/', note: 'Common questions answered plainly' },
  { label: 'Service Areas', href: '/locations/', note: 'Nationwide packaging supply' },
];

export const mainNav: NavItem[] = [
  {
    label: 'Products',
    href: '/products/',
    panel: {
      kind: 'mega',
      groups: productGroups,
      feature: {
        title: 'Not sure which structure you need?',
        body: 'Send us the vial and how the pack travels. We will specify a carton, an insert and a board grade, and quote it.',
        href: '/request-a-quote/',
        cta: 'Request a quote',
      },
    },
  },
  {
    label: 'Box Styles',
    href: '/peptide-box-styles/',
    panel: {
      kind: 'list',
      groups: [
        {
          label: 'Constructions',
          href: '/peptide-box-styles/',
          links: productLinks('peptide-box-styles'),
        },
      ],
    },
  },
  {
    label: 'Inserts',
    href: '/peptide-box-inserts/',
    panel: {
      kind: 'list',
      groups: [
        {
          label: 'Protection',
          href: '/peptide-box-inserts/',
          links: productLinks('peptide-box-inserts'),
        },
      ],
    },
  },
  {
    label: 'Labels',
    href: '/peptide-vial-labels/',
  },
  {
    label: 'Resources',
    href: '/blog/',
    panel: {
      kind: 'list',
      groups: [{ label: 'Guides and information', href: '/blog/', links: resourceLinks }],
    },
  },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

/**
 * Footer columns. Deliberately selective — the footer links to hubs and to
 * genuinely useful pages, not to every route on the site.
 */
export const footerColumns: NavGroup[] = [
  {
    label: 'Packaging',
    href: '/products/',
    links: categories.map((c) => ({ label: c.name, href: c.path })),
  },
  {
    label: 'Popular products',
    href: '/products/',
    links: [
      { label: '5ml Peptide Vial Boxes', href: '/5ml-peptide-vial-boxes/' },
      { label: 'Single Vial Packaging Boxes', href: '/single-vial-packaging-boxes/' },
      { label: 'Rigid Peptide Boxes', href: '/rigid-peptide-boxes/' },
      { label: 'Tuck End Peptide Boxes', href: '/tuck-end-peptide-boxes/' },
      { label: 'Peptide Shipping Boxes', href: '/peptide-shipping-boxes/' },
      { label: 'Custom Peptide Vial Labels', href: '/custom-peptide-vial-labels/' },
    ],
  },
  {
    label: 'Resources',
    href: '/blog/',
    links: [
      { label: 'How to Order', href: '/how-to-order/' },
      { label: 'Artwork Guidelines', href: '/artwork-guidelines/' },
      { label: 'Printing and Finishes', href: '/printing-finishes/' },
      { label: 'Packaging Materials', href: '/packaging-materials/' },
      { label: 'Blog', href: '/blog/' },
      { label: 'FAQs', href: '/faqs/' },
    ],
  },
  {
    label: 'Company',
    href: '/about/',
    links: [
      { label: 'About Us', href: '/about/' },
      { label: 'Contact', href: '/contact/' },
      { label: 'Request a Quote', href: '/request-a-quote/' },
      { label: 'Service Areas', href: '/locations/' },
      { label: 'Site Map', href: '/sitemap/' },
    ],
  },
];

export const policyLinks: NavLink[] = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms and Conditions', href: '/terms-and-conditions/' },
  { label: 'Shipping Policy', href: '/shipping-policy/' },
  { label: 'Refund and Revision Policy', href: '/refund-revision-policy/' },
  { label: 'Packaging Disclaimer', href: '/packaging-disclaimer/' },
  { label: 'Accessibility', href: '/accessibility/' },
];
