import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One file per project case. Facts only from Padel4yu; anything unconfirmed is marked "confirm".
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    place: z.string(),
    country: z.enum(['Croatia', 'Serbia', 'Bosnia and Herzegovina', 'Kosovo', 'Montenegro', 'North Macedonia', 'Slovenia']),
    segment: z.enum(['club', 'hotel', 'residential', 'municipality']),
    sport: z.enum(['padel', 'pickleball', 'tennis', 'multisport']).default('padel'),
    courts: z.string(),
    models: z.array(z.enum(['STEEL', 'VISION', 'TECHNIC', 'CARBON'])).default([]),
    indoor: z.enum(['indoor', 'outdoor', 'both', 'confirm']).default('confirm'),
    photos: z.string(), // folder name under src/assets/projects/
    link: z.string().url().optional(),
    headline: z.string().optional(), // short sales line, used where the project is featured (the menu)
    featured: z.boolean().default(false),
    order: z.number().default(99),
    confirm: z.array(z.string()).default([]), // facts still to confirm with Padel4yu
  }),
});

export const collections = { projects };
