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
      source: z.object({ title: z.string(), href: z.url() }).optional(),
    });
    return z.object({
      title: z.string(),
      discipline: z.string(),
      order: z.number(),
      feature: z.enum(['forecast', 'roller', 'motors', 'stars', 'impulse']).optional(),
      summary: z.string().optional(),
      date: z.string().optional(),
      status: z.enum(['In progress', 'Complete', 'On hold']).optional(),
      recognition: z.string().optional(),
      tools: z.array(z.string()).default([]),
      cover: photo.extend({version: z.number().optional()}).optional(),
      gallery: z.array(photo.extend({version: z.number().optional()})).default([]),
      videos: z.array(z.object({
        src: z.string(),
        title: z.string(),
        poster: z.string().optional(),
        portrait: z.boolean().optional(),
        jump: z.string().optional(),
        description: z.string().optional(),
        credit: z.object({ name: z.string(), link: z.url(), license: z.url() }).optional(),
        captions: z.string().optional(),
      })).default([]),
      documents: z.array(z.object({ title: z.string(), href: z.string() })).default([]),
      models: z.array(z.object({ name: z.string(), file: z.string(), views: z.string(), note: z.string() })).default([]),
      repository: z.url().optional(),
    });
  },
});

export const collections = { projects };
