import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const methodologyNotes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    pageId: z.string(),
    updatedAt: z.string(),
  }),
});

export const collections = { methodologyNotes };
