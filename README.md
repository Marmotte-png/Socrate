# Socrate

**Socrate** est une encyclopédie ethnologique libre, en français, écrite collectivement.
Chaque peuple a sa fiche en Markdown, sourcée et ouverte à la relecture.

🌍 Site : https://marmotte-png.github.io/Socrate/

## Contenu

- **62 fiches** de peuples réparties en 13 régions, de l’Afrique à la Sibérie et aux Amériques
  (dont une région « Russie et Sibérie »). Chaque fiche suit le même plan : Présentation, Histoire,
  Organisation sociale, Parenté, Économie, Croyances et rites, Culture matérielle, Langue,
  Situation actuelle, Bibliographie.
- **Thèmes** (`/tags/`) : chaque thème (nilotiques, potlatch, matrilinéaire…) a sa page et son explication.
- **Objets** (`/objets/`) : plus de 200 objets liés aux peuples (outils, parures, objets rituels),
  présentés sur chaque fiche et regroupés par région ; certains sont illustrés.
- **Photos** : uniquement des images sous licence libre (CC0 ou domaine public), venant des
  collections ouvertes de musées (Metropolitan Museum of Art, Cleveland Museum of Art…), avec
  légende, licence et lien vers la notice du musée. Quelques fiches ont aussi des **photos
  d'archives** (Europeana : musée Náprstek, Wellcome Collection, Rijksmuseum…, sous CC BY 4.0 ou
  domaine public), présentées comme un regard d'époque.
- **Populations et langues** : chiffres tirés de recensements quand c’est possible (US Census 2010,
  recensement russe 2021…), classification des langues d’après [Glottolog](https://glottolog.org).

Toutes les fiches portent encore le bandeau « À VÉRIFIER » : elles n’ont pas été relues par des
spécialistes. Les références sont vérifiées (Open Library, Crossref) ; ce qui n’a pas pu l’être est
signalé par un `TODO` plutôt qu’inventé.

## Fonctionnalités

- Fiches validées par un schéma (build en échec si une source manque, si un voisin n'existe pas…)
- Liste filtrable par région, famille linguistique et thème
- Carte interactive (Leaflet + OpenStreetMap)
- Page des objets, avec photos sous licence libre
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
src/lib/tags.ts           thèmes et leurs explications
src/pages/                pages du site (peuples, carte, thèmes, objets, recherche…)
src/components/           composants (infobox, carte, ImageObjet…)
public/images/objets/     photos d’objets (licences libres uniquement)
public/images/photos/     photos d’archives (licences libres uniquement)
gabarits/fiche.md         gabarit d'une fiche vide
scripts/                  nouvelle-fiche, vérification des liens
```

Tous les liens internes passent par `lien()` (`src/lib/url.ts`) pour respecter le
`base: '/Socrate'` de GitHub Pages.

## Licences

- Code : [MIT](LICENSE)
- Contenu : [CC BY-SA 4.0](LICENSE-CONTENU.md)
- Photos d’objets et d’archives : licence propre à chaque image (CC0, CC BY 4.0 ou domaine public), indiquée sous l’image
  et dans le champ `image` de la fiche
