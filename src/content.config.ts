import { defineCollection } from 'astro:content';
import * as z from 'zod/v4';
import { glob } from 'astro/loaders';

/**
 * Blog collection. Articles are Markdown so that contextual links sit in the
 * prose where they belong, and headings can be extracted for a table of
 * contents without any client-side work.
 */
const blog = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/._*'], base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** H1 on the article page, when it differs from the meta title. */
    heading: z.string().optional(),
    /** Shorter title for the <title> tag when the article title runs long. */
    seoTitle: z.string().max(52).optional(),
    description: z.string().max(165),
    summary: z.string(),
    published: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    /** Filename inside src/assets/products/. */
    heroImage: z.string(),
    heroAlt: z.string(),
    topic: z.string(),
    /** Show a table of contents. Off for short articles. */
    toc: z.boolean().default(true),
    /** Closing call to action, written for this article specifically. */
    cta: z.object({ heading: z.string(), body: z.string(), button: z.string() }),
    related: z
      .array(
        z.object({
          path: z.string().startsWith('/').endsWith('/'),
          title: z.string(),
          why: z.string(),
        }),
      )
      .min(3),
    /**
     * The article's own FAQ block. When present it replaces the route-keyed
     * entry in src/data/page-faqs.json. Answers are plain text and may use
     * the site's inline syntax (**bold**, [anchor](/path/)).
     */
    faqHeading: z.string().optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).min(10).optional(),
    /** Other articles worth reading next. */
    furtherReading: z
      .array(z.object({ slug: z.string(), title: z.string() }))
      .default([]),
  }),
});

export const collections = { blog };
