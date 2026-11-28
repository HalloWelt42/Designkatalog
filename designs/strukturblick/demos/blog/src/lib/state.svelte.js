// Zustand dieser Sitzung: gemerkte Beiträge, eigene Kommentare, Meldungen. Nichts wird gespeichert oder gesendet.
import { baseComments } from '../posts.js';

export const saved = $state({ ids: /** @type {string[]} */ (['b3']) });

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

/** Meldungen unten in der Mitte; jede schließt sich nach einigen Sekunden selbst. */
export const toasts = $state({ list: /** @type {{ id: number, tone: 'success' | 'info' | 'error', text: string }[]} */ ([]) });
let toastId = 1;
/** @param {string} text @param {'success' | 'info' | 'error'} [tone] */
export function notify(text, tone = 'success') {
  toasts.list = [...toasts.list.slice(-2), { id: toastId++, tone, text }];
}
export function dismiss(id) {
  toasts.list = toasts.list.filter((t) => t.id !== id);
}
