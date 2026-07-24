# Peptides Boxes

Marketing and product site for **peptidesboxes.com** — a custom packaging manufacturer supplying
cartons, rigid boxes, inserts, trays, labels and shipping packaging for glass vials.

Built with Astro 7 and TypeScript. Static by default, with a single server-rendered endpoint for the
quote form.

---

## Contents

- [Setup](#setup)
- [Commands](#commands)
- [Environment variables](#environment-variables)
- [Quote form integration](#quote-form-integration)
- [Editing content](#editing-content)
- [Adding a product](#adding-a-product)
- [Replacing images](#replacing-images)
- [Changing contact details](#changing-contact-details)
- [Sitemap and robots](#sitemap-and-robots)
- [Security](#security)
- [Deployment](#deployment)
- [Pre-launch checklist](#pre-launch-checklist)
- [Project structure](#project-structure)

---

## Setup

Requires Node 22.12 or later (Node 24 is what Vercel runs).

```bash
npm install
npm run dev
```

The dev server runs at <http://localhost:4321>.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build into `dist/` and `.vercel/output/` |
| `npm run preview` | Serve the production build locally |
| `npm run check` | TypeScript and Astro diagnostics |
| `npm run audit:links` | Crawl the build and validate every internal link |
| `npm run audit:content` | Duplicate and near-duplicate content report |
| `npm run audit:seo` | Metadata, headings, images, schema and sitemap checks |
| `npm run verify` | All of the above, in order. Run this before deploying. |

The three audit scripts read `dist/client`, so `npm run build` has to run first. Each writes a
report into `docs/` and exits non-zero on failure.

---

## Environment variables

Copy `.env.example` to `.env` for local work, and set the same keys in the Vercel project settings
for production. **Nothing here is required for the site to build or render** — the only feature that
depends on them is quote-form delivery.

| Variable | Purpose |
| --- | --- |
| `QUOTE_DELIVERY` | `resend` or `webhook`. Unset means the form fails honestly (see below). |
| `RESEND_API_KEY` | Resend API key, if using the email adapter |
| `QUOTE_TO_EMAIL` | Where enquiries are delivered |
| `QUOTE_FROM_EMAIL` | Sender address, on a domain verified with Resend |
| `QUOTE_WEBHOOK_URL` | Endpoint to POST enquiries to, if using the webhook adapter |
| `QUOTE_WEBHOOK_SECRET` | Optional bearer token sent with webhook requests |
| `PUBLIC_EMAIL_DOMAIN` | Domain used for the displayed contact addresses |
| `PUBLIC_QUOTE_EMAIL_USER` | Local part of the quotes address (default `quotes`) |
| `PUBLIC_SUPPORT_EMAIL_USER` | Local part of the general address (default `hello`) |
| `PUBLIC_ARTWORK_EMAIL_USER` | Local part of the artwork address (default `artwork`) |
| `PUBLIC_PHONE` / `PUBLIC_PHONE_DISPLAY` | Phone number. **Blank by default** — nothing renders while empty. |
| `PUBLIC_ANALYTICS_PROVIDER` / `PUBLIC_ANALYTICS_SITE_ID` | Analytics. Unset; see [Security](#security). |

---

## Quote form integration

The form at `/request-a-quote/` posts to `/api/quote/`, the only server-rendered route on the site.

**Until an adapter is configured the endpoint returns HTTP 503 with a message telling the visitor
their request was not sent and to email instead.** It never reports a false success. This is
deliberate — decide which adapter you want before launch.

### Option A — SMTP / Nodemailer (default)

Sends the enquiry by email through any SMTP server and **attaches the uploaded artwork file**.
Selected automatically whenever `SMTP_HOST` is set. Set these in the Vercel project (and in a local
`.env` for development):

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=you@gmail.com
SMTP_PASS=<Gmail App Password>      # NOT your normal password
SMTP_TO=where-enquiries-arrive@example.com
SMTP_FROM_NAME=Peptides Boxes
SMTP_FROM_EMAIL=info@peptidesboxes.com
```

For Gmail you must create an **App Password** (Google Account → Security → 2-Step Verification →
App passwords) — a normal account password is rejected. The visitor's address is set as `Reply-To`.

### Option B — Resend (email)

1. Create an account at [resend.com](https://resend.com) and verify your sending domain.
2. Set `QUOTE_DELIVERY=resend`, `RESEND_API_KEY`, `QUOTE_TO_EMAIL` and `QUOTE_FROM_EMAIL`.
3. Redeploy. Enquiries arrive as plain-text email with the visitor's address as `Reply-To`.

### Option C — Webhook (CRM, Zapier, Make, your own service)

1. Set `QUOTE_DELIVERY=webhook` and `QUOTE_WEBHOOK_URL`.
2. Optionally set `QUOTE_WEBHOOK_SECRET`; it is sent as `Authorization: Bearer <secret>`.
3. The receiver gets JSON: `{ source, receivedAt, fields, attachment }`.

### Using a different provider

`src/pages/api/quote.ts` has two adapter functions, `deliverViaResend` and `deliverViaWebhook`. Add
a third alongside them and extend the `adapter` switch. Validation, rate limiting and the honeypot
sit above the adapter layer and need no changes.

### Attachments

Uploads are validated (type, extension and a 10 MB ceiling) and the **metadata** is forwarded, but
binary content is not relayed by either adapter — email attachment limits and webhook payload sizes
make that unreliable. The form tells visitors to send large artwork by email once we reply.

To relay the file itself, upload it to object storage inside the endpoint before calling the
adapter, and pass the resulting URL in the payload.

### Protections already in place

- Server-side validation of every field, mirroring the client-side rules
- Honeypot field (`company_website`) and a minimum fill-time check
- Per-instance rate limiting (5 requests per 10 minutes per IP) — swap `isRateLimited` for a shared
  store such as Vercel KV or Upstash if you need a global guarantee
- Upload type, extension and size restrictions, with filename sanitisation
- CSRF origin checking (Astro's `security.checkOrigin`, on by default)
- Provider errors are never surfaced to the client

---

## Editing content

Almost all copy lives in typed data files rather than in templates.

| File | Contains |
| --- | --- |
| `src/config/site.ts` | Brand, contact details, service claims, disclaimer |
| `src/data/products/` | The 28 product pages, one file per category |
| `src/data/categories.ts` | The 6 category hub pages |
| `src/data/guides.ts` | The 6 resource pages (materials, printing, ordering, artwork…) |
| `src/data/policies.ts` | The 6 policy pages |
| `src/data/locations.ts` | The 20 state pages |
| `src/data/faqs.ts` | Homepage FAQs and the grouped `/faqs/` page |
| `src/data/nav.ts` | Header mega menu and footer columns |
| `src/data/routes.ts` | Route registry driving the sitemap and HTML site map |
| `src/content/blog/` | The 12 articles, as Markdown with frontmatter |

### Inline formatting in data files

Body copy supports a small syntax handled by `src/lib/rich-text.ts`:

```
**bold**                        → <strong>
[anchor text](/some-path/)      → internal link
```

Link targets **must** be site-relative and end with a trailing slash — anything else throws at build
time rather than shipping a broken or redirecting link. Links written this way are tagged
`data-ctx`, which is how the internal link audit distinguishes contextual copy links from
navigation and buttons.

---

## Adding a product

1. Add a `Product` object to the appropriate file in `src/data/products/`. The type in
   `src/data/types.ts` documents every field.
2. Add its slug to the relevant category's `products` array in `src/data/categories.ts`.
3. Add images to `src/assets/products/` (see below) and reference them by filename.
4. Add `related` entries pointing at it from two or three other pages, so it is not orphaned.
5. Run `npm run verify`.

The route, navigation entry, sitemap entry, breadcrumb, schema and HTML site map entry are all
generated from the data — no template changes are needed.

Build-time guards in `src/data/products/index.ts` will fail the build on a duplicate slug, a
mismatched path, a duplicate meta title or description, fewer than 8 FAQs, fewer than 3 related
links, or no images.

---

## Replacing images

Product photography lives in `src/assets/products/` and is named `<product-slug>-<n>.png`. Files are
resolved through `src/lib/images.ts`, so a missing or misspelled filename fails the build rather than
rendering a broken image.

To replace one, overwrite the file keeping the same name, then update the `alt` and `caption` in the
product data so they still describe what the photograph actually shows.

To add a new image, drop it into `src/assets/products/` and reference its filename in the product's
`images` array. Astro generates AVIF and WebP derivatives at several widths at build time; the
originals are never served.

Alt text should describe the photograph, not repeat the product name. Captions are shown under the
gallery and should say something the image alone does not.

---

## Changing contact details

Everything is in **`src/config/site.ts`** — that is the one file to edit before launch.

Values that are not yet verified are `null`, and every component checks for `null` and omits that
detail rather than printing a placeholder. Nothing invented is ever published.

Currently unset and needing real values:

- `phone` / `phoneDisplay` — or set `PUBLIC_PHONE` in the environment
- `address` — a physical address, if you want one published
- `businessHours`
- `social` — only add profiles that genuinely exist

Email addresses default to `quotes@`, `hello@` and `artwork@` on `peptidesboxes.com`. They are
rendered as parts and assembled in the browser, so the plain address never appears in the HTML
source; a `<noscript>` fallback shows a human-readable form.

---

## Sitemap and robots

Both are generated from the route registry, not by crawling.

- **`/sitemap.xml`** — `src/pages/sitemap.xml.ts`, built from `src/data/routes.ts` plus the blog
  collection. Only registered, indexable routes appear. `/api/*`, the 404 page and anything marked
  `indexable: false` are excluded by construction.
- **`/robots.txt`** — `src/pages/robots.txt.ts`. Allows everything except `/api/`, and points at
  `https://peptidesboxes.com/sitemap.xml`.
- **`/sitemap/`** — the human-readable HTML site map.

To keep a page out of the index, set `indexable: false` on its data object. It will drop out of the
sitemap and gain a `noindex` robots directive automatically, and `npm run audit:seo` verifies the
two stay in agreement.

Every internal URL uses a trailing slash. This is enforced three ways: `trailingSlash: 'always'` in
`astro.config.mjs`, `"trailingSlash": true` in `vercel.json`, and a build-time throw in the
rich-text renderer.

---

## Security

- **Content Security Policy** — Astro emits a per-page `<meta>` CSP containing SHA-256 hashes for
  every inline script and style it generates, so no `unsafe-inline` is needed anywhere. Directives
  are configured under `security.csp` in `astro.config.mjs`. `frame-ancestors` cannot be set from a
  meta tag, so it ships as an HTTP header in `vercel.json`.
- **HTTP headers** (`vercel.json`) — `Content-Security-Policy` (frame-ancestors, base-uri,
  form-action, object-src), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`,
  `Strict-Transport-Security`, `X-Frame-Options`, `Cross-Origin-Opener-Policy`,
  `Cross-Origin-Resource-Policy`.
- **No source maps** in the production bundle.
- **No secrets in the repository.** All private configuration is read from the environment inside
  the server endpoint, never in client code.
- **Dependency audit** — `npm audit` reports zero vulnerabilities. A `path-to-regexp` override in
  `package.json` patches a transitive advisory in the Vercel adapter.
- **Fonts are self-hosted**, downloaded and subset at build time. No request is made to a font
  provider at runtime.

### Adding analytics

Nothing is loaded and no measurement ID is present. To add a provider:

1. Set `PUBLIC_ANALYTICS_PROVIDER` and `PUBLIC_ANALYTICS_SITE_ID`.
2. Implement the loader in `src/components/Analytics.astro`. The consent gate is already there — it
   waits for `localStorage['pb-consent'] === 'granted'` or a `pb-consent-granted` event.
3. **Extend the CSP** `directives` in `astro.config.mjs` to allow the provider's script and connect
   origins. The policy is strict and will block anything not listed.
4. Add a consent banner if one is legally required in your markets, and update
   `src/data/policies.ts` (privacy policy) to describe what is collected.

---

## Deployment

Configured for **Vercel** using `@astrojs/vercel`. The site builds statically; `/api/quote/` becomes
a serverless function.

```bash
npm run verify          # type check + build + all three audits
vercel --prod
```

`vercel.json` handles:

- `www.peptidesboxes.com` → `peptidesboxes.com` (301, non-www is canonical)
- Trailing-slash enforcement
- Legacy path redirects (`/faq`, `/shop`, `/quote`, `/sitemap-index.xml`, …)
- Security headers and long-lived cache headers for hashed assets

HTTP → HTTPS and HSTS are handled by Vercel plus the `Strict-Transport-Security` header.

### Deploying elsewhere

Swap the adapter in `astro.config.mjs` (`@astrojs/node`, `@astrojs/netlify`, …) and port the
`vercel.json` redirects and headers to that platform's equivalent. If you deploy fully statically
with no adapter, `/api/quote/` will not exist — point the form at an external form service instead.

---

## Pre-launch checklist

**Business information**

- [ ] Add a phone number in `src/config/site.ts`, or confirm none should be published
- [ ] Add a physical address, or confirm none should be published
- [ ] Add business hours, or confirm none should be published
- [ ] Add real social profile URLs, or leave the array empty
- [ ] Confirm the email addresses (`quotes@`, `hello@`, `artwork@`) exist and are monitored
- [ ] Confirm the governing law and jurisdiction referenced in `/terms-and-conditions/`
- [ ] Review `policiesUpdated` in `src/config/site.ts`

**Technical**

- [ ] `npm run verify` passes with no failures
- [ ] `QUOTE_DELIVERY` and its adapter variables set in Vercel
- [ ] Send a real test enquiry through the live form and confirm it arrives
- [ ] `peptidesboxes.com` and `www.peptidesboxes.com` both pointed at Vercel, www redirecting
- [ ] `https://peptidesboxes.com/sitemap.xml` and `/robots.txt` return 200
- [ ] Submit the sitemap in Google Search Console
- [ ] Confirm the 404 page returns a real 404 status
- [ ] Confirm security headers with an external checker
- [ ] Run Lighthouse on the homepage, a product page and a blog post

**Content**

- [ ] Read `docs/internal-link-audit.md`, `docs/duplicate-content-audit.md` and `docs/seo-audit.md`
- [ ] Have someone qualified review the compliance language on the compound-specific pages
- [ ] Confirm the product photography may be used commercially

---

## Project structure

```
src/
  assets/products/      79 product photographs
  components/           UI components (header, footer, cards, form, gallery…)
  config/site.ts        ← the one file to edit before launch
  content/blog/         12 Markdown articles
  content.config.ts     Blog collection schema
  data/                 All page content as typed data
    products/           28 products, split by category
    categories.ts       6 hub pages
    guides.ts           6 resource pages
    policies.ts         6 policy pages
    locations.ts        20 state pages
    faqs.ts             Homepage and grouped FAQs
    nav.ts              Navigation structure
    routes.ts           Route registry (drives the sitemap)
    types.ts            Shared content types
  layouts/              BaseLayout — head, metadata, landmarks
  lib/                  Images, schema, rich text, quote validation
  pages/                Routes (mostly thin wrappers over data)
    api/quote.ts        The only server-rendered route
    sitemap.xml.ts      XML sitemap
    robots.txt.ts       robots.txt
  styles/global.css     Design system
scripts/                Build-time audits
docs/                   Generated audit reports
public/                 Favicons and web manifest
```

### A note on claims

This site deliberately avoids several things a packaging site could easily assert but could not
support: guaranteed cold-chain hold times, blanket recyclability claims, regulatory-compliance
claims, invented testimonials, fabricated statistics, and structured data containing prices, ratings
or product identifiers that do not exist. If you add content, please keep to that standard — several
audit checks in `scripts/` will fail the build if fabricated commercial data appears in JSON-LD.
