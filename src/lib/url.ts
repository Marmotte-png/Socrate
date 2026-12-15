/** Préfixe un chemin interne avec le `base` du site (ex. /socrate/). */
export function lien(chemin = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const propre = chemin.startsWith('/') ? chemin : `/${chemin}`;
  return `${base}${propre}`;
}

/** Transforme un libellé en slug d'URL. */
export function slugifier(texte: string): string {
  return texte
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
