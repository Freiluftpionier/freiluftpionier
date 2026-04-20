import { defineCollection, z } from 'astro:content';

const seoSchema = z.object({
  title: z.string(),
  description: z.string(),
});

const tours = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    description: z.string(),
    region: z.string(),
    difficulty: z.enum(['leicht', 'mittel', 'anspruchsvoll']),
    distanceKm: z.number().nonnegative(),
    elevationGain: z.number().nonnegative(),
    duration: z.string(),
    season: z.array(z.enum(['Frühling', 'Sommer', 'Herbst', 'Winter'])).min(1),
    groupSizeMin: z.number().int().positive(),
    groupSizeMax: z.number().int().positive(),
    priceFrom: z.number().nonnegative(),
    outdooractiveRouteId: z.string().optional(),
    outdooractiveEmbedCode: z.string().optional(),
    outdooractiveUrl: z.string().url().optional(),
    highlights: z.array(z.string()).min(1),
    equipment: z.array(z.string()).min(1),
    familySuitable: z.boolean(),
    featured: z.boolean().default(false),
    heroImage: z.string(),
    gallery: z.array(z.string()).default([]),
    seo: seoSchema,
  }),
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    publishedAt: z.coerce.date(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    heroImage: z.string(),
    seo: seoSchema,
    relatedTours: z.array(z.string()).default([]),
  }),
});

const tips = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    heroImage: z.string(),
    seo: seoSchema,
    relatedTours: z.array(z.string()).default([]),
  }),
});

const offers = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    heroImage: z.string(),
    audience: z.string(),
    summaryPoints: z.array(z.string()).min(1),
    seo: seoSchema,
  }),
});

export const collections = {
  tours,
  blog,
  tips,
  offers,
};
