import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) => {
    const photo = z.object({
      src: image(),
      alt: z.string().min(1),
      caption: z.string().optional(),
    });
    return z.object({
      title: z.string(),
      discipline: z.string(),
      order: z.number(),
      summary: z.string().optional(),
      date: z.string().optional(),
      status: z.enum(['In progress', 'Complete', 'On hold']).optional(),
      recognition: z.string().optional(),
      tools: z.array(z.string()).default([]),
      cover: photo.optional(),
      gallery: z.array(photo).default([]),
      videos: z.array(z.object({
        src: z.string(),
        title: z.string(),
        captions: z.string().optional(),
      })).default([]),
      documents: z.array(z.object({ title: z.string(), href: z.string() })).default([]),
      model: z.object({ name: z.string(), file: z.string(), views: z.string() }).optional(),
      repository: z.url().optional(),
    });
  },
});

export const collections = { projects };
