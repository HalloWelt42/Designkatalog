// Zustand dieser Sitzung: gemerkte Beiträge, eigene Kommentare, Bezug und Meldungen. Nichts wird gespeichert oder gesendet.
import { createToasts } from '@designkatalog/dateiregie';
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
/** @param {string} postId @param {string} name @param {string} text */
export function addComment(postId, name, text) {
  comments.list = [...comments.list, { id: `eigen-${next++}`, post: postId, name, date: '2026-11-28', text, own: true }];
}

/** Bezug neuer Beiträge (nur in dieser Sitzung) */
export const subscription = $state({ active: false, weekly: true, tags: /** @type {string[]} */ ([]) });

export const toasts = createToasts({ infoMs: 5000 });
