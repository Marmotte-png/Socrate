# Socrate

**Socrate** est une encyclopédie ethnologique libre, en français, écrite collectivement.
Chaque peuple a sa fiche en Markdown, sourcée et relue.

🌍 Site : https://marmotte-png.github.io/Socrate/

## Fonctionnalités

- Fiches validées par un schéma (build en échec si une source manque, si un voisin n'existe pas…)
- Liste filtrable par région, famille linguistique et thème
- Carte interactive (Leaflet + OpenStreetMap)
- Recherche plein texte (Pagefind, sans serveur)
- Mode sombre, responsive, accessible au clavier
- Détection des liens morts à chaque build

## Démarrer

Prérequis : Node.js ≥ 22.

```bash
npm install
npm run dev            # http://localhost:4321/Socrate/
npm run build          # vérification + build + index de recherche + liens morts
npm run preview        # sert le dossier dist/
```

La recherche ne fonctionne qu'après `npm run build` (l'index Pagefind est généré à ce moment-là).

## Ajouter une fiche

```bash
npm run nouvelle-fiche nom-du-peuple
```

Puis remplissez `src/content/peuples/nom-du-peuple.md`. Tout est expliqué dans
[CONTRIBUTING.md](CONTRIBUTING.md).

## Structure

```
src/content.config.ts     schéma Zod des fiches
src/content/peuples/      les fiches (Markdown)
src/lib/regions.ts        liste fermée des régions
src/pages/                pages du site
gabarits/fiche.md         gabarit d'une fiche vide
scripts/                  nouvelle-fiche, vérification des liens
```

Tous les liens internes passent par `lien()` (`src/lib/url.ts`) pour respecter le
`base: '/Socrate'` de GitHub Pages.

## Licences

- Code : [MIT](LICENSE)
- Contenu : [CC BY-SA 4.0](LICENSE-CONTENU.md)
