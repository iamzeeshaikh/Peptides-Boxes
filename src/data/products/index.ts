import type { Product, CategorySlug } from '../types';
import { vialSizeProducts } from './vial-sizes';
import { kitProducts } from './kits';
import { boxStyleProducts } from './box-styles';
import { insertProducts } from './inserts';
import { compoundProducts } from './compounds';
import { labelProducts } from './labels';

/** Every product page on the site, in catalogue order. */
export const products: Product[] = [
  ...vialSizeProducts,
  ...kitProducts,
  ...boxStyleProducts,
  ...insertProducts,
  ...compoundProducts,
  ...labelProducts,
];

const bySlug = new Map(products.map((p) => [p.slug, p]));
const byPath = new Map(products.map((p) => [p.path, p]));

export function getProduct(slug: string): Product {
  const product = bySlug.get(slug);
  if (!product) throw new Error(`Unknown product slug: ${slug}`);
  return product;
}

export function findProductByPath(path: string): Product | undefined {
  return byPath.get(path);
}

export function productsInCategory(category: CategorySlug): Product[] {
  return products.filter((p) => p.category === category);
}

/** Products that should appear in the sitemap and be indexed. */
export const indexableProducts = products.filter((p) => p.indexable !== false);

/**
 * Build-time integrity checks. These run whenever the module is imported,
 * so a broken data file fails the build rather than shipping quietly.
 */
{
  const seenSlug = new Set<string>();
  const seenTitle = new Set<string>();
  const seenDescription = new Set<string>();

  for (const p of products) {
    if (seenSlug.has(p.slug)) throw new Error(`Duplicate product slug: ${p.slug}`);
    seenSlug.add(p.slug);

    if (p.path !== `/${p.slug}/`) {
      throw new Error(`Product path must be "/${p.slug}/" but was "${p.path}"`);
    }
    if (seenTitle.has(p.seo.title)) throw new Error(`Duplicate meta title: ${p.seo.title}`);
    seenTitle.add(p.seo.title);

    if (seenDescription.has(p.seo.description)) {
      throw new Error(`Duplicate meta description on: ${p.slug}`);
    }
    seenDescription.add(p.seo.description);

    if (p.images.length === 0) throw new Error(`Product ${p.slug} has no images`);
    if (p.faqs.length < 8) throw new Error(`Product ${p.slug} has fewer than 8 FAQs`);
    if (p.related.length < 3) throw new Error(`Product ${p.slug} has fewer than 3 related links`);
  }
}
