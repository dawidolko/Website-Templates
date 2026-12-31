/* The shape of a walk. A mistake in a Markdown file stops the build and names the field. */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  walks: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/walks' }),
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        summary: z.string(),
        date: z.coerce.date(),
        season: z.enum(['Winter', 'Spring', 'Summer', 'Autumn']),
        ground: z.string(),
        /* True when the walk starts and ends at a station. */
        train: z.boolean(),
        arrive: z.string(),
        photo: image(),
        alt: z.string(),
        /* The line: [kilometre, metres above the sea], from the start to the end. */
        line: z.array(z.tuple([z.number(), z.number()])).min(4),
        /* The kilometre of every heading in the text, in the same order. */
        stops: z.array(z.number()),
      }),
  }),
};
