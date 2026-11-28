// Zugriff auf die Blog-Inhalte: Beiträge mit vollem Text, Kommentare, Verfasser, Schlagworte.
// Ansichten und Seitenteile lesen nur hier, nie direkt aus den Rohdaten.
import { blog, personById, bildFuer } from '@designkatalog/demo-content';
import { extraBody, bios, extraComments, tagIcons } from './data.js';

/**
 * @typedef {{ type: string, text?: string, items?: string[], lang?: string }} Block
 * @typedef {{ id: string, slug: string, author: string, date: string, minutes: number, tags: string[],
 *   title: string, teaser: string, body: Block[] }} Post
 */

export const blogTitle = blog.title;
export const tagline = blog.tagline;
export const tags = blog.tags;

/** @type {Post[]} Neueste zuerst, Text um die Ergänzungen verlängert */
export const posts = blog.posts
  .map((post) => ({ ...post, body: [...post.body, ...(extraBody[post.id] ?? [])] }))
  .sort((a, b) => b.date.localeCompare(a.date));

export const postById = (id) => posts.find((post) => post.id === id);
export const imageOf = (post) => bildFuer(post.id);

/** Kommentare aus den Inhalten; eigene Kommentare dieser Sitzung kommen aus dem Zustand dazu. */
export const baseComments = [...blog.comments, ...extraComments];

export const authorIds = [...new Set(posts.map((post) => post.author))];
export const authors = authorIds.map((id) => ({ ...personById(id), bio: bios[id] ?? '' }));
export const authorById = (id) => authors.find((a) => a.id === id) ?? { ...personById(id), bio: bios[id] ?? '' };
export const postsBy = (id) => posts.filter((post) => post.author === id);

export const tagIcon = (tag) => tagIcons[tag] ?? 'hashtag';
export const postsWithTag = (tag) => posts.filter((post) => post.tags.includes(tag));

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

/** Wörter im Text eines Beitrags (für die Angaben). */
export const wordsOf = (post) =>
  post.body.reduce((sum, block) => sum + [block.text ?? '', ...(block.items ?? [])].join(' ').split(/\s+/).filter(Boolean).length, 0);

/** Weitere Beiträge: gemeinsame Schlagworte zuerst, dann die neuesten. */
export function relatedTo(post, count = 3) {
  const others = posts.filter((p) => p.id !== post.id);
  const score = (p) => p.tags.filter((t) => post.tags.includes(t)).length;
  return [...others].sort((a, b) => score(b) - score(a) || b.date.localeCompare(a.date)).slice(0, count);
}

const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

/** Archiv nach Monaten, neueste zuerst. */
export const archive = Object.values(
  posts.reduce((acc, post) => {
    const [year, month] = post.date.split('-');
    const key = `${year}-${month}`;
    acc[key] ??= { key, label: `${MONTHS[Number(month) - 1]} ${year}`, count: 0 };
    acc[key].count += 1;
    return acc;
  }, /** @type {Record<string, { key: string, label: string, count: number }>} */ ({})),
);

export const totalMinutes = posts.reduce((sum, post) => sum + post.minutes, 0);
