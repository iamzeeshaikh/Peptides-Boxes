import type { ImageMetadata } from 'astro';

/**
 * Product photography lives in `src/assets/products/` and is resolved here
 * rather than imported page by page, so a missing or renamed file fails the
 * build immediately instead of rendering a broken image.
 */
const modules = import.meta.glob<{ default: ImageMetadata }>('/src/assets/products/*.png', {
  eager: true,
});

const byFilename = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(modules)) {
  const filename = path.split('/').pop()!;
  byFilename.set(filename, mod.default);
}

export function productImage(filename: string): ImageMetadata {
  const image = byFilename.get(filename);
  if (!image) {
    throw new Error(
      `Unknown product image "${filename}". Available: ${[...byFilename.keys()].sort().join(', ')}`,
    );
  }
  return image;
}

/** Filenames of every image present in the assets directory. */
export function allProductImageFilenames(): string[] {
  return [...byFilename.keys()].sort();
}
