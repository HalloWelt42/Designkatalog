// Zugriff auf die Blog-Inhalte: Beiträge mit vollem Text, Kommentare, Verfasser, Schlagworte.
// Ansichten und Seitenteile lesen nur hier, nie direkt aus den Rohdaten.
import { blog, personById, bildFuer, initials, formatDate } from '@designkatalog/demo-content';
import { extraBody, captions, bios, extraComments, tagStyle } from './data.js';

/**
 * @typedef {{ type: string, text?: string, items?: string[] }} Block
 * @typedef {{ id: string, slug: string, author: string, date: string, minutes: number, tags: string[],
 *   title: string, teaser: string, body: Block[] }} Post
 */

export const blogTitle = blog.title;
export const tagline = blog.tagline;
export const tags = blog.tags;
export { formatDate };

/** @type {Post[]} Neueste zuerst, Text um die Ergänzungen verlängert */
export const posts = blog.posts
  .map((post) => ({ ...post, body: [...post.body, ...(extraBody[post.id] ?? [])] }))
  .sort((a, b) => b.date.localeCompare(a.date));

export const postById = (id) => posts.find((post) => post.id === id);
export const imageOf = (id) => bildFuer(id);
export const captionOf = (id) => captions[id] ?? '';

export const baseComments = [...blog.comments, ...extraComments];

export const authorIds = [...new Set(posts.map((post) => post.author))];
export const authorById = (id) => {
  const person = personById(id);
  return person ? { ...person, bio: bios[id] ?? '', initials: initials(person.name) } : null;
};
export const authors = authorIds.map((id) => authorById(id));
export const postsBy = (id) => posts.filter((post) => post.author === id);

export const styleOf = (tag) => tagStyle[tag] ?? { icon: 'hashtag', tone: 'keiner' };
export const postsWithTag = (tag) => posts.filter((post) => post.tags.includes(tag));

/** Kategorie als Pillenton: der Farbton des Schlagworts, Tinte wird zur neutralen Pille */
export const chipTone = (tag) => {
  const tone = styleOf(tag).tone;
  return tone === 'tinte' || tone === 'keiner' ? 'neutral' : tone;
};

/** Zwischentitel als Sprungmarken: Kennung aus dem Text, gleiche Regel für Text und Verzeichnis. */
export const anchorOf = (text) =>
  'abschnitt-' +
  text
    .toLowerCase()
    .replaceAll('ä', 'ae')
    .replaceAll('ö', 'oe')
    .replaceAll('ü', 'ue')
    .replaceAll('ß', 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Wörter im Text eines Beitrags (für die Eigenschaften). */
export const wordsOf = (post) =>
  post.body.reduce((sum, block) => sum + [block.text ?? '', ...(block.items ?? [])].join(' ').split(/\s+/).filter(Boolean).length, 0);

/** Weitere Beiträge: gemeinsame Schlagworte zuerst, dann die neuesten. */
export function relatedTo(post, count = 3) {
  const others = posts.filter((p) => p.id !== post.id);
  const score = (p) => p.tags.filter((t) => post.tags.includes(t)).length;
  return [...others].sort((a, b) => score(b) - score(a) || b.date.localeCompare(a.date)).slice(0, count);
}

/** Reihenfolgen mit deutscher Beschriftung */
export const ORDERS = [
  { value: 'neu', label: 'Neueste' },
  { value: 'alt', label: 'Älteste' },
  { value: 'kurz', label: 'Kürzeste' },
];

/**
 * Gefilterte und sortierte Beiträge.
 * @param {{ q?: string, tag?: string, sort?: string, only?: string[] | null }} filter
 */
export function filterPosts({ q = '', tag = '', sort = 'neu', only = null }) {
  const needle = q.trim().toLowerCase();
  const list = posts.filter(
    (p) =>
      (!only || only.includes(p.id)) &&
      (!tag || p.tags.includes(tag)) &&
      (!needle || `${p.title} ${p.teaser} ${p.tags.join(' ')}`.toLowerCase().includes(needle)),
  );
  if (sort === 'alt') return [...list].sort((a, b) => a.date.localeCompare(b.date));
  if (sort === 'kurz') return [...list].sort((a, b) => a.minutes - b.minutes || b.date.localeCompare(a.date));
  return list;
}

export const totalMinutes = posts.reduce((sum, post) => sum + post.minutes, 0);
