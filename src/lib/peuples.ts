import { getCollection, type CollectionEntry } from 'astro:content';
import { TAGS } from './tags';

export type Peuple = CollectionEntry<'peuples'>;

let cache: Peuple[] | undefined;

/**
 * Toutes les fiches, triées par nom.
 * Vérifie au passage que chaque `peuples_voisins` pointe vers une fiche
 * existante : sinon le build échoue.
 */
export async function tousLesPeuples(): Promise<Peuple[]> {
  if (cache) return cache;
  const fiches = (await getCollection('peuples')).sort((a, b) =>
    a.data.nom.localeCompare(b.data.nom, 'fr'),
  );
  const ids = new Set(fiches.map((f) => f.id));
  const erreurs: string[] = [];
  for (const f of fiches) {
    for (const v of f.data.peuples_voisins) {
      if (!ids.has(v)) erreurs.push(`  - ${f.id} → « ${v} » (aucune fiche avec ce slug)`);
      if (v === f.id) erreurs.push(`  - ${f.id} se cite lui-même comme voisin`);
    }
    for (const t of f.data.tags) {
      if (!TAGS[t]) erreurs.push(`  - ${f.id} → tag « ${t} » sans explication dans src/lib/tags.ts`);
    }
  }
  if (erreurs.length) {
    throw new Error(`Fiches invalides :\n${erreurs.join('\n')}`);
  }
  cache = fiches;
  return fiches;
}

export function formaterPopulation(p: Peuple['data']['population']): string {
  const chiffre = p.nombre !== undefined ? p.nombre.toLocaleString('fr-FR') : p.estimation;
  return p.annee ? `${chiffre} (${p.annee})` : `${chiffre}`;
}

export function tousLesTags(fiches: Peuple[]): Map<string, number> {
  const m = new Map<string, number>();
  for (const f of fiches) for (const t of f.data.tags) m.set(t, (m.get(t) ?? 0) + 1);
  return new Map([...m].sort((a, b) => a[0].localeCompare(b[0], 'fr')));
}
