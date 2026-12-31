/* The shape of a post. A mistake in a Markdown file stops the build and names the field. */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  posts: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/posts' }),
    schema: z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()),
      drawing: z.enum(['kettle', 'chair', 'button', 'radio', 'umbrella', 'wheel']),
      /* The handwriting beside the post on the start page. */
      margin: z.string(),
      time: z.string(),
    }),
  }),
};
