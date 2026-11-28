// Zustand dieser Sitzung: gemerkte Beiträge und eigene Kommentare. Nichts wird gespeichert oder gesendet.
import { baseComments } from '../posts.js';

export const saved = $state({ ids: /** @type {string[]} */ (['b3']) });

/** @param {string} id @returns {boolean} gemerkt nach dem Umschalten */
export function toggleSaved(id) {
  saved.ids = saved.ids.includes(id) ? saved.ids.filter((x) => x !== id) : [...saved.ids, id];
  return saved.ids.includes(id);
}

/** @typedef {{ id: string, post: string, author?: string, name?: string, date: string, text: string, own?: boolean }} Comment */
export const comments = $state({ list: /** @type {Comment[]} */ ([...baseComments]) });

export const commentsOf = (postId) => comments.list.filter((c) => c.post === postId);

let next = 1;
/** @param {string} postId @param {string} name @param {string} text @returns {string} Kennung */
export function addComment(postId, name, text) {
  const id = `eigen-${next++}`;
  comments.list = [...comments.list, { id, post: postId, name, date: '2026-11-28', text, own: true }];
  return id;
}

/** @param {string} id */
export function removeComment(id) {
  comments.list = comments.list.filter((c) => c.id !== id);
}
