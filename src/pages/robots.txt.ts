import type { APIRoute } from 'astro';
import { site } from '../config/site';

/**
 * robots.txt, served at exactly /robots.txt.
 *
 * The API route is excluded because it is a server endpoint rather than a
 * page. Everything else on the site is intended to be crawled.
 */
export const GET: APIRoute = () => {
  const body = `# robots.txt for ${site.url}

User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${site.url}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
};
