// Zugriff auf die Blog-Inhalte: sortierte Beiträge, Text, Autorinnen, Schlagworte, Kommentare, verwandte Beiträge.
// Ansichten und Seitenteile lesen nur hier, nie direkt aus den Rohdaten.
import { blog, personById } from '@designkatalog/demo-content';
import { extraBody, bios, postTones, personTones } from './data.js';

/** Beiträge, neueste zuerst. */
export const posts = [...blog.posts].sort((a, b) => b.date.localeCompare(a.date));

export const postById = (id) => posts.find((post) => post.id === id);

/** Alle Blöcke eines Beitrags (gemeinsamer Text plus Ergänzung). */
export const bodyOf = (post) => [...post.body, ...(extraBody[post.id] ?? [])];

/** Sprungziel einer Zwischenüberschrift. */
export const headingId = (text) =>
  text
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Inhaltsverzeichnis aus den Zwischenüberschriften. */
export const tocOf = (post) =>
  bodyOf(post)
    .filter((block) => block.type === 'h2')
    .map((block) => ({ id: headingId(block.text), title: block.text, level: /** @type {2} */ (2) }));

export const toneOf = (post) => postTones[post.id] ?? 'violet';

/** Person mit Avatarton und Vorstellung. */
export function person(id) {
  const found = personById(id);
  return found ? { ...found, tone: personTones[id] ?? 'slate', bio: bios[id] ?? '' } : null;
}

/** Autorinnen und Autoren mit Anzahl ihrer Beiträge, nach Anzahl sortiert. */
export const authors = [...new Set(posts.map((post) => post.author))]
  .map((id) => ({ ...person(id), count: posts.filter((post) => post.author === id).length }))
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

/** Schlagworte mit Anzahl. */
export const tagCounts = blog.tags.map((tag) => ({ tag, count: posts.filter((post) => post.tags.includes(tag)).length }));

export const commentsOf = (postId) => blog.comments.filter((comment) => comment.post === postId);

/** Verwandte Beiträge: zuerst gemeinsame Schlagworte, dann Aktualität. */
export function relatedTo(post, count = 3) {
  return posts
    .filter((other) => other.id !== post.id)
    .map((other) => ({ other, shared: other.tags.filter((tag) => post.tags.includes(tag)).length }))
    .sort((a, b) => b.shared - a.shared || b.other.date.localeCompare(a.other.date))
    .slice(0, count)
    .map(({ other }) => other);
}

const LONG_DATE = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });

/** 2026-11-21 -> 21. November 2026 */
export const longDate = (iso) => LONG_DATE.format(new Date(`${iso}T12:00:00`));

export const blogTitle = blog.title;
export const blogTagline = blog.tagline;
