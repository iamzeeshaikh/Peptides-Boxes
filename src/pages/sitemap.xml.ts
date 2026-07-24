import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { staticRoutes, type RouteEntry } from '../data/routes';
import { absoluteUrl, site } from '../config/site';

/**
 * XML sitemap, served at exactly /sitemap.xml.
 *
 * Built from the route registry rather than by crawling the output, so a page
 * cannot appear here unless it has been deliberately registered as indexable.
 * Excluded by construction: /api/*, the 404 page, and anything marked
 * `indexable: false` in its data file.
 */
export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');

  const blogRoutes: Array<RouteEntry & { lastmod?: string }> = posts.map((post) => ({
    path: `/blog/${post.id}/`,
    title: post.data.title,
    group: 'blog',
    priority: 0.6,
    changefreq: 'yearly',
    lastmod: post.data.updated,
  }));

  const all = [...staticRoutes, ...blogRoutes].sort((a, b) => b.priority - a.priority);

  const today = new Date().toISOString().slice(0, 10);

  const urls = all
    .map((route) => {
      const lastmod = 'lastmod' in route && route.lastmod ? route.lastmod : today;
      return [
        '  <url>',
        `    <loc>${absoluteUrl(route.path)}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${route.changefreq}</changefreq>`,
        `    <priority>${route.priority.toFixed(1)}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      'cache-control': 'public, max-age=3600',
      'x-sitemap-origin': site.url,
    },
  });
};
