import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projecten = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projecten' }),
  schema: z.object({
    titel: z.string(),
    artiest: z.string(),
    rol: z.array(z.string()).default([]),
    jaar: z.number().optional(),
    afbeelding: z.string().optional(),
    youtube: z.string().optional(),
    spotify: z.string().optional(),
    uitgelicht: z.boolean().default(false),
    volgorde: z.number().default(100),
  }),
});

const videos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/videos' }),
  schema: z.object({
    titel: z.string(),
    youtube: z.string(),
    categorie: z.enum(['compositie', 'productie', 'live', 'cursus', 'andere']).default('andere'),
    datum: z.coerce.date(),
  }),
});

const cursussen = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cursussen' }),
  schema: z.object({
    titel: z.string(),
    code: z.string(),
    prijs: z.number(),
    oudePrijs: z.number().optional(),
    niveau: z.string().optional(),
    bundel: z.boolean().default(false),
    koopUrl: z.string().url(),
    trailer: z.string().optional(),
    volgorde: z.number().default(100),
  }),
});

const paginas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }),
  schema: z.object({
    titel: z.string(),
    afbeelding: z.string().optional(),
  }),
});

export const collections = { projecten, videos, cursussen, paginas };
