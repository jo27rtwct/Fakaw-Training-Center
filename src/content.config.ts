import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const TYPES = ['cardio', 'pliométrie', 'renforcement', 'explosivité', 'mobilité'] as const;

const seances = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*'], base: './src/content/seances' }),
  schema: z.object({
    titre: z.string(),
    type: z.enum(TYPES),
    description: z.string(),
    duree: z.number(),              // minutes
    materiel: z.array(z.string()).default([]), // [] = aucun matériel
    niveau: z.enum(['débutant', 'intermédiaire', 'avancé']).default('intermédiaire'),
    videos: z.array(z.string().url()).default([]),
  }),
});

export const collections = { seances };
