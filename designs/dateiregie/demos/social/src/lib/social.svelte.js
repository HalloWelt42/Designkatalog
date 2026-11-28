// Zustand des Netzwerks: eine Wahrheit für alle Ansichten. Beiträge, Gefällt mir, Gemerkt, Folgen, Umfragen,
// Kommentare, Gespräche, Mitteilungen, Suche, Schlagwort-Filter, Einstellungen und die laufende Veröffentlichung.
// Teile lesen hier und rufen die Aktionen unten; Zeitabläufe (Veröffentlichen, Antwort im Gespräch) laufen als
// $effect in den Teilen, die sie zeigen, damit sie beim Verlassen aufgeräumt werden.
import { social, personById } from '@designkatalog/demo-content';
import { createToasts } from '@designkatalog/dateiregie';
import {
  ownPosts,
  tagsByPost,
  commentsByPost,
  extraMessages,
  replies,
  defaultReply,
  followingAtStart,
  profileStats,
  ownSince,
} from '../data.js';

export const ME = social.me;
export const me = personById(ME);

/** @typedef {{ id: string, author: string, ago: string, text: string, likes: number, comments: number, shares: number, media?: string, poll?: [string, number][] }} Post */

let counter = 0;
const uid = (prefix) => `${prefix}${Date.now().toString(36)}${++counter}`;

export const toasts = createToasts({ infoMs: 5000 });

export const net = $state({
  /** @type {Post[]} */
  posts: [...social.posts, ...ownPosts],
  hidden: /** @type {string[]} */ ([]),
  liked: /** @type {string[]} */ ([]),
  saved: /** @type {string[]} */ (['s4']),
  following: [...followingAtStart],
  votes: /** @type {Record<string, number>} */ ({}),
  comments: structuredClone(commentsByPost),
  bios: /** @type {Record<string, string>} */ ({ [ME]: social.profile.bio }),
  query: '',
  trend: '',
  feed: 'alle',
  order: 'neu',
  commentsOpen: false,
  replyToasts: true,
  threads: social.threads.map((t) => ({ ...t })),
  messages: { t1: social.messages.map((m) => ({ ...m })), ...structuredClone(extraMessages) },
  /** Gespräch, in dem die Gegenseite gerade schreibt */
  typing: '',
  notifications: social.notifications.map((n, i) => ({ ...n, id: `n${i + 1}`, unread: i < 2 })),
  /** Entwurf und laufende Veröffentlichung (Fortschritt 0 bis 100, null in Ruhe) */
  draft: '',
  publishing: /** @type {number | null} */ (null),
});

export const MAX_LENGTH = 280;

export const tagsOf = (id) => tagsByPost[id] ?? net.posts.find((p) => p.id === id)?.text.match(/#[\p{L}\d]+/gu) ?? [];

/** Beiträge des Verlaufs nach Auswahl (Alle, Folge ich), Schlagwort, Suche und Reihenfolge */
export function feedPosts() {
  const needle = net.query.trim().toLowerCase();
  const list = net.posts.filter((p) => {
    if (net.hidden.includes(p.id)) return false;
    if (net.feed === 'folge' && !net.following.includes(p.author) && p.author !== ME) return false;
    if (net.trend && !tagsOf(p.id).includes(net.trend)) return false;
    if (!needle) return true;
    const who = personById(p.author);
    return [p.text, who.name, who.handle, ...tagsOf(p.id)].some((s) => s.toLowerCase().includes(needle));
  });
  return net.order === 'beliebt' ? [...list].sort((a, b) => likesOf(b) - likesOf(a)) : list;
}

export const postsBy = (author) => net.posts.filter((p) => p.author === author && !net.hidden.includes(p.id));
export const postById = (id) => net.posts.find((p) => p.id === id);

export const isLiked = (id) => net.liked.includes(id);
export const isSaved = (id) => net.saved.includes(id);
export const isFollowing = (id) => net.following.includes(id);
export const likesOf = (post) => post.likes + (isLiked(post.id) ? 1 : 0);
export const commentsOf = (id) => net.comments[id] ?? [];

export function profileOf(id) {
  if (id === ME) {
    return { ...social.profile, posts: social.profile.posts + postsBy(ME).length - ownPosts.length, bio: net.bios[ME], since: ownSince };
  }
  const base = profileStats[id] ?? { posts: 0, followers: 0, following: 0, bio: '', since: '' };
  return { ...base, followers: base.followers + (isFollowing(id) ? 1 : 0) };
}

export const unreadNotifications = () => net.notifications.filter((n) => n.unread).length;
export const unreadMessages = () => net.threads.reduce((sum, t) => sum + t.unread, 0);

/** @param {string[]} list @param {string} id */
const toggleIn = (list, id) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export function toggleLike(id) {
  net.liked = toggleIn(net.liked, id);
}

export function toggleSave(id) {
  const saving = !isSaved(id);
  net.saved = toggleIn(net.saved, id);
  toasts.push(saving ? 'Beitrag gemerkt.' : 'Aus Gemerkt entfernt.', 'info');
}

export function toggleFollow(id) {
  const follow = !isFollowing(id);
  net.following = toggleIn(net.following, id);
  toasts.push(follow ? `Du folgst jetzt ${personById(id).name}.` : `Du folgst ${personById(id).name} nicht mehr.`, 'info');
}

export function hidePost(id) {
  net.hidden = [...net.hidden, id];
  net.saved = net.saved.filter((x) => x !== id);
  toasts.push('Beitrag ausgeblendet. Er erscheint nicht mehr im Verlauf.', 'info');
}

export function vote(postId, index) {
  net.votes = { ...net.votes, [postId]: index };
}
export function unvote(postId) {
  const { [postId]: _, ...rest } = net.votes;
  net.votes = rest;
}

export function setTrend(tag) {
  net.trend = net.trend === tag ? '' : tag;
}

export function addComment(postId, text) {
  const clean = text.trim();
  if (!clean) return;
  net.comments = { ...net.comments, [postId]: [...commentsOf(postId), { id: uid('c'), author: ME, text: clean, ago: 'gerade eben' }] };
  net.posts = net.posts.map((p) => (p.id === postId ? { ...p, comments: p.comments + 1 } : p));
}

/** Startet die Veröffentlichung des Entwurfs; der Fortschritt läuft im Composer ($effect). */
export function startPublishing() {
  if (!net.draft.trim() || net.publishing !== null) return;
  net.publishing = 0;
}

/** Schließt die Veröffentlichung ab: neuer Beitrag oben im Verlauf. */
export function finishPublishing() {
  const text = net.draft.trim();
  net.publishing = null;
  if (!text) return;
  net.posts = [{ id: uid('o'), author: ME, ago: 'gerade eben', text, likes: 0, comments: 0, shares: 0 }, ...net.posts];
  net.draft = '';
  net.feed = 'alle';
  net.trend = '';
  net.query = '';
  toasts.push('Beitrag veröffentlicht. Er steht oben im Verlauf.', 'gut');
}

export function cancelPublishing() {
  net.publishing = null;
  toasts.push('Veröffentlichen abgebrochen. Der Entwurf bleibt im Feld.', 'warn');
}

export function updateBio(text) {
  net.bios = { ...net.bios, [ME]: text.trim() };
  toasts.push('Profil gespeichert.', 'gut');
}

export function markThreadRead(id) {
  if (!net.threads.some((t) => t.id === id && t.unread)) return;
  net.threads = net.threads.map((t) => (t.id === id ? { ...t, unread: 0 } : t));
}

/** Gespräch mit einer Person; legt eins an, wenn es noch keins gibt. Gibt die Kennung zurück. */
export function threadWith(person) {
  const found = net.threads.find((t) => t.with === person);
  if (found) return found.id;
  const id = uid('t');
  net.threads = [{ id, with: person, unread: 0, last: 'Noch keine Nachricht', ago: 'jetzt' }, ...net.threads];
  net.messages = { ...net.messages, [id]: [] };
  return id;
}

export function sendMessage(threadId, text) {
  const clean = text.trim();
  if (!clean) return;
  net.messages = { ...net.messages, [threadId]: [...(net.messages[threadId] ?? []), { from: ME, text: clean, time: 'jetzt' }] };
  net.threads = net.threads.map((t) => (t.id === threadId ? { ...t, last: clean, ago: 'jetzt' } : t));
  net.typing = threadId;
}

/** Antwort der Gegenseite trifft ein (vom Gespräch nach kurzer Zeit gerufen) */
export function receiveReply(threadId) {
  const thread = net.threads.find((t) => t.id === threadId);
  net.typing = '';
  if (!thread) return;
  const text = replies[threadId] ?? defaultReply;
  net.messages = { ...net.messages, [threadId]: [...(net.messages[threadId] ?? []), { from: thread.with, text, time: 'jetzt' }] };
  net.threads = net.threads.map((t) => (t.id === threadId ? { ...t, last: text, ago: 'jetzt' } : t));
  if (net.replyToasts) toasts.push(`${personById(thread.with).name} hat geantwortet.`, 'info');
}

export function markNotification(id) {
  net.notifications = net.notifications.map((n) => (n.id === id ? { ...n, unread: false } : n));
}
export function markAllNotifications() {
  net.notifications = net.notifications.map((n) => ({ ...n, unread: false }));
  toasts.push('Alle Mitteilungen gelesen.', 'info');
}

/** Verweis auf einen Beitrag in die Ablage; meldet in Klartext, ob es geklappt hat */
export async function copyLink(postId) {
  const url = new URL(`?seite=start&id=${postId}`, location.href).href;
  try {
    await navigator.clipboard.writeText(url);
    net.posts = net.posts.map((p) => (p.id === postId ? { ...p, shares: p.shares + 1 } : p));
    toasts.push('Verweis kopiert. Er führt direkt zum Beitrag.', 'gut');
  } catch {
    toasts.push('Der Browser hat die Ablage nicht freigegeben. Der Verweis wurde nicht kopiert.', 'warn');
  }
}
