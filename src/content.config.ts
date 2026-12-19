import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** News posts: add a Markdown file to src/content/news/ and it appears on /news/, the landing page and the RSS feed. */
const news = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Path under src/assets, e.g. "hero.jpg" or "screens/story_map.jpg". */
    image: z.string(),
    imageAlt: z.string(),
    /** CSS object-position of the picture inside its frame. */
    imagePosition: z.string().default('50% 50%'),
    tags: z.array(z.enum(['Announcement', 'Update', 'Devlog', 'Guide', 'Myth'])).min(1),
    /** Optional pair of pictures shown inside the post, with a caption. */
    figure: z
      .object({
        images: z.array(z.object({ src: z.string(), alt: z.string() })),
        caption: z.string(),
        /** The figure goes after this many paragraphs of the text. */
        after: z.number().default(2),
      })
      .optional(),
  }),
});

/** Guide articles: add a Markdown file to src/content/guide/ and it appears on /guide/ in `order`. */
const guide = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guide' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** One line for the landing page card (optional). */
    order: z.number(),
    date: z.coerce.date(),
    updated: z.coerce.date(),
    image: z.string(),
    imageAlt: z.string().default(''),
    imagePosition: z.string().default('50% 50%'),
    /** Show the picture as a centred icon on a dark tile instead of a cover photo. */
    imageIcon: z.boolean().default(false),
    /** Data block from content.json rendered after the text. */
    data: z.enum(['controls', 'skills', 'training', 'side-tasks', 'bosses']).optional(),
  }),
});

export const collections = { news, guide };
