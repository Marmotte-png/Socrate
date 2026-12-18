import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { REGIONS } from './lib/regions';

const exonyme = z.object({
  nom: z.string().min(1),
  pejoratif: z.boolean().default(false),
  note: z.string().optional(),
});

const source = z
  .object({
    auteur: z.string().min(1),
    titre: z.string().min(1),
    annee: z.number().int(),
    editeur: z.string().optional(),
    url: z.url().optional(),
    isbn: z.string().optional(),
    doi: z.string().optional(),
    note: z.string().optional(),
  });

const image = z.object({
  fichier: z.string().regex(/^[a-z0-9-]+\.(jpg|png|webp)$/),
  alt: z.string().min(1),
  legende: z.string().optional(),
  auteur: z.string().optional(),
  licence: z.string().min(1),
  licence_url: z.url().optional(),
  source: z.url(),
});

const objet = z.object({
  nom: z.string().min(1),
  nom_local: z.string().optional(),
  description: z.string().min(1),
  source: z.string().optional(),
  image: image.optional(),
});

const population = z
  .object({
    nombre: z.number().int().positive().optional(),
    estimation: z.string().optional(),
    annee: z.number().int().optional(),
    source: z.string().min(1),
  })
  .refine((p) => p.nombre !== undefined || p.estimation !== undefined, {
    message: 'population : renseigner « nombre » ou « estimation »',
  });

const peuples = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/peuples' }),
  schema: z.object({
    nom: z.string().min(1),
    endonyme: z.string().min(1),
    exonymes: z.array(exonyme).default([]),
    region: z.enum(REGIONS),
    pays: z.array(z.string()).min(1),
    coordonnees: z.object({
      lat: z.number().min(-90).max(90),
      lon: z.number().min(-180).max(180),
    }),
    langues: z.array(z.string()).min(1),
    famille_linguistique: z.string().min(1),
    population,
    tags: z.array(z.string().regex(/^[a-z0-9-]+$/, 'tag : minuscules, chiffres et tirets uniquement')).default([]),
    peuples_voisins: z.array(z.string()).default([]),
    objets: z.array(objet).default([]),
    photos: z.array(image).default([]),
    sources: z.array(source).min(1, 'au moins une source est obligatoire'),
    derniere_revision: z.coerce.date(),
    a_verifier: z.boolean().default(false),
  }),
});

export const collections = { peuples };
