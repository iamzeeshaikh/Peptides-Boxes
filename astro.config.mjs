// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import vercel from '@astrojs/vercel';

/**
 * Peptides Boxes — build configuration.
 *
 * Every marketing route is statically generated. The only server-rendered
 * route is the quote endpoint (`src/pages/api/quote.ts`), which opts out of
 * prerendering with `export const prerender = false`.
 *
 * The XML sitemap is produced by `src/pages/sitemap.xml.ts` rather than by an
 * integration, so that indexability is driven by the route registry in
 * `src/data/routes.ts` and lands at exactly /sitemap.xml.
 */
export default defineConfig({
  site: 'https://peptidesboxes.com',
  trailingSlash: 'always',
  output: 'static',
  adapter: vercel({
    // Astro's own sharp pipeline handles images at build time.
    imageService: false,
    webAnalytics: { enabled: false },
  }),
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  image: {
    responsiveStyles: true,
    layout: 'constrained',
  },
  devToolbar: { enabled: false },
  markdown: {
    // No code samples are published, and Shiki emits inline styles that the
    // strict CSP would otherwise have to allow.
    syntaxHighlight: false,
  },
  security: {
    /**
     * Astro emits a per-page <meta http-equiv="content-security-policy">
     * containing SHA-256 hashes for the inline scripts and styles it
     * generates, so no 'unsafe-inline' is needed anywhere.
     *
     * `frame-ancestors` cannot be set from a meta tag, so it is delivered as
     * an HTTP header alongside the other security headers in vercel.json.
     */
    csp: {
      algorithm: 'SHA-256',
      // The ZeeOps chat widget (chat.zeeops.dev) needs script-src,
      // connect-src and img-src; without all three the browser refuses to
      // run the widget even though its <script> tag is in the page.
      scriptDirective: {
        resources: ["'self'", 'https://chat.zeeops.dev', 'https://www.googletagmanager.com', 'https://www.clarity.ms', 'https://*.clarity.ms'],
      },
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://chat.zeeops.dev https://*.google-analytics.com https://www.googletagmanager.com https://*.clarity.ms",
        "font-src 'self'",
        "connect-src 'self' https://chat.zeeops.dev https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.clarity.ms https://*.microsoft.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-src 'none'",
        "manifest-src 'self'",
        'upgrade-insecure-requests',
      ],
    },
  },
  vite: {
    build: {
      // Source maps are deliberately withheld from the production bundle.
      sourcemap: false,
    },
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Archivo',
      cssVariable: '--font-display',
      weights: [500, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
      display: 'swap',
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-body',
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin'],
      display: 'swap',
      fallbacks: ['Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Mono',
      cssVariable: '--font-mono',
      weights: [500],
      styles: ['normal'],
      subsets: ['latin'],
      display: 'swap',
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'monospace'],
    },
  ],
});
