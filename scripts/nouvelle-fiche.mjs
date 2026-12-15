#!/usr/bin/env node
// Usage : npm run nouvelle-fiche <slug>
import { readFile, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slug = process.argv[2];

if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error('Usage : npm run nouvelle-fiche <slug>');
  console.error('Le slug doit être en minuscules, sans accents, mots séparés par des tirets (ex. : inuit-du-nunavik).');
  process.exit(1);
}

const cible = path.join(racine, 'src/content/peuples', `${slug}.md`);
try {
  await access(cible);
  console.error(`La fiche existe déjà : ${path.relative(racine, cible)}`);
  process.exit(1);
} catch { /* n'existe pas : parfait */ }

const nom = slug.split('-').map((m) => m[0].toUpperCase() + m.slice(1)).join(' ');
const aujourdhui = new Date().toISOString().slice(0, 10);
const gabarit = await readFile(path.join(racine, 'gabarits/fiche.md'), 'utf8');
const contenu = gabarit
  .replaceAll('{{NOM}}', nom)
  .replaceAll('{{DATE}}', aujourdhui)
  .replaceAll('{{ANNEE}}', aujourdhui.slice(0, 4));

await writeFile(cible, contenu, 'utf8');
console.log(`Fiche créée : ${path.relative(racine, cible)}`);
console.log('Remplacez les TODO, puis lancez « npm run build » pour valider.');
