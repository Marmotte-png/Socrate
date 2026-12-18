# Contribuer à Socrate

Merci ! Socrate vit de ses contributeurs et contributrices. Voici les règles du jeu.

## Ajouter une fiche

1. Forkez le dépôt, clonez-le, `npm install`.
2. Créez la fiche : `npm run nouvelle-fiche mon-slug`
   - le slug est en minuscules, sans accents, avec des tirets (`inuit-du-nunavik`) ;
   - il sert d'URL (`/peuples/mon-slug/`) et d'identifiant dans `peuples_voisins`.
3. Remplissez le front-matter et les sections. Laissez `TODO` là où vous ne savez pas.
4. Lancez `npm run build`. Il échoue si :
   - un champ obligatoire manque ou est mal formé ;
   - `sources` est vide ;
   - la `region` n'est pas dans `src/lib/regions.ts` ;
   - un slug de `peuples_voisins` ne correspond à aucune fiche ;
   - un lien interne est mort.
5. Ouvrez une pull request en remplissant le modèle.

## Champs du front-matter

| Champ | Obligatoire | Remarque |
|---|---|---|
| `nom` | oui | Nom usuel en français |
| `endonyme` | oui | Le nom que le peuple se donne |
| `exonymes` | non | `{nom, pejoratif, note}`, signalez les termes péjoratifs |
| `region` | oui | Valeur de `src/lib/regions.ts` |
| `pays` | oui | Au moins un |
| `coordonnees` | oui | `{lat, lon}`, point **indicatif** |
| `langues`, `famille_linguistique` | oui | |
| `population` | oui | `nombre` **ou** `estimation` (ex. « 20 000–30 000 »), + `annee`, `source` |
| `tags` | non | minuscules et tirets : `matrilineaire`, `nomade`… |
| `peuples_voisins` | non | slugs d'autres fiches |
| `objets` | non | `{nom, nom_local?, description, source?}` ; `source` renvoie à une source de la fiche (« Auteur année ») ; `image?` : `{fichier, alt, legende?, auteur?, licence, licence_url?, source}`, fichier dans `public/images/objets/`, **licence libre obligatoire** (domaine public, CC0, CC BY, CC BY-SA) |
| `photos` | non | liste d'images `{fichier, alt, legende?, auteur?, licence, licence_url?, source}`, fichiers dans `public/images/photos/`, mêmes règles de licence ; pas de restes humains, pas de photos dégradantes |
| `sources` | oui (≥ 1) | `{auteur, titre, annee, editeur?, url?, isbn?, doi?, note?}` |
| `derniere_revision` | oui | `AAAA-MM-JJ` |
| `a_verifier` | non | `true` affiche un bandeau « À VÉRIFIER » |

Sections du corps (titres `##`) : Présentation, Histoire, Organisation sociale, Parenté,
Économie, Croyances et rites, Culture matérielle, Langue, Situation actuelle, Bibliographie.

## Règles de sourçage

- **Toute affirmation non triviale doit pouvoir être rattachée à une source** listée dans `sources`.
- **Sources acceptées** : ouvrages scientifiques, articles à comité de lecture, thèses, rapports
  d'institutions (instituts statistiques, UNESCO, etc.), travaux publiés par les communautés
  elles-mêmes. Wikipédia n'est **pas** une source (mais ses références peuvent en être).
- **Vérifiez vous-même** chaque référence : auteur, titre, année, éditeur. Une référence
  approximative ou inventée est le pire défaut possible pour une encyclopédie.
- Si vous n'êtes pas sûr·e : écrivez `TODO` et expliquez dans la PR.
- **Population** : toujours avec année et source. Préférez une fourchette à une fausse précision.
- **Situez les sources dans le temps** : « dans les années 1930, Evans-Pritchard décrit… ».

## Règles éthiques

- Privilégiez l'endonyme ; signalez les exonymes péjoratifs (`pejoratif: true`).
- Bannissez les clichés : « primitif », « sauvage », « préservé de la modernité », « dernier… ».
- Ne publiez pas de savoirs que les communautés souhaitent garder restreints.
- Pas d'images de personnes identifiables sans consentement documenté et licence compatible.
- Écrivez au passé ce qui relève d'une description datée ; évitez le « présent ethnographique ».

## Corriger une fiche

Petite correction : modifiez directement le fichier via GitHub et ouvrez une PR.
Sinon, ouvrez un ticket « Correction ». Mettez à jour `derniere_revision` à chaque modification.

## Licence

En contribuant, vous acceptez que le contenu soit publié sous **CC BY-SA 4.0** et le code sous **MIT**.
