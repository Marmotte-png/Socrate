#!/usr/bin/env node
// Vérifie que tous les liens internes de dist/ pointent vers un fichier existant.
// Lancé automatiquement à la fin de « npm run build ».
import { readFile, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(racine, 'dist');
const BASE = '/Socrate';

async function* fichiersHtml(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* fichiersHtml(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

async function existe(p) {
  try { return (await stat(p)).isFile(); } catch { return false; }
}

async function resoudre(url) {
  let chemin = decodeURIComponent(url.split(/[?#]/)[0]);
  if (!chemin.startsWith(BASE + '/') && chemin !== BASE) return null; // hors base = erreur
  chemin = chemin.slice(BASE.length) || '/';
  const cand = path.join(dist, chemin);
  if (chemin.endsWith('/')) return (await existe(path.join(cand, 'index.html'))) ? cand : null;
  if (await existe(cand)) return cand;
  if (await existe(path.join(cand, 'index.html'))) return cand;
  return null;
}

const erreurs = [];
let total = 0;
const re = /\s(?:href|src)="([^"]+)"/g;

for await (const fichier of fichiersHtml(dist)) {
  const html = await readFile(fichier, 'utf8');
  const ancres = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, brut] of html.matchAll(re)) {
    const url = brut.replaceAll('&amp;', '&');
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(url) || url.startsWith('//')) continue;
    total++;
    const rel = path.relative(dist, fichier);
    if (url.startsWith('#')) {
      if (url.length > 1 && !ancres.has(decodeURIComponent(url.slice(1)))) erreurs.push(`${rel} → ${url} (ancre absente)`);
      continue;
    }
    if (!url.startsWith('/')) { erreurs.push(`${rel} → ${url} (lien relatif : utilisez lien())`); continue; }
    if (!(await resoudre(url))) erreurs.push(`${rel} → ${url}`);
  }
}

if (erreurs.length) {
  console.error(`\n✗ ${erreurs.length} lien(s) mort(s) sur ${total} :`);
  for (const e of erreurs) console.error('  - ' + e);
  process.exit(1);
}
console.log(`✓ ${total} liens internes vérifiés, aucun lien mort.`);
