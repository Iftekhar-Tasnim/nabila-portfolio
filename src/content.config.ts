import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      sheetNo: z.string(),
      order: z.number(),
      category: z.enum(['Commercial', 'Cultural', 'Upcoming', 'Residential', 'Urban', 'Competition', 'Drawings']),
      studio: z.string(),
      status: z.string(),
      location: z.string(),
      year: z.string(),
      scale: z.string().optional(),
      area: z.string().optional(),
      featured: z.boolean().default(false),
      summary: z.string(),
      coverImage: image().optional(),
      coverAlt: z.string().optional(),
      coverMonochrome: z.boolean().default(false),
      specs: z
        .array(
          z.object({
            label: z.string(),
            value: z.string(),
          })
        )
        .default([]),
      tags: z.array(z.string()).default([]),
      upcomingNote: z.string().optional(),
    }),
});

export const collections = { projects };
