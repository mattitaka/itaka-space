import type { CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

type News = CollectionEntry<'news'>;

/** La versione della news nell'altra lingua, se nel campo "traduzione" c'è il nome di un file esistente. */
export function translationOf(entry: News, all: News[]): News | undefined {
  const id = entry.data.traduzione?.trim().replace(/\.md$/, '');
  const other = id ? all.find((n) => n.id === id) : undefined;
  return other && other.data.lang !== entry.data.lang ? other : undefined;
}

/** Le news da mostrare in una lista: se una news esiste anche nella lingua della pagina, si mostra solo quella. */
export function forLang(items: News[], lang: Lang): News[] {
  return items.filter((n) => n.data.lang === lang || translationOf(n, items)?.data.lang !== lang);
}
