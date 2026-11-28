// Zustand des Treffpunkts: eine Wahrheit für alle Ansichten. Beiträge, Gefällt mir, Gemerkt, Folgen, Umfragen,
// Kommentare, Gespräche, Mitteilungen, Suche, Schlagwort, Einstellungen und Meldungen. Teile lesen hier und rufen die
// Aktionen unten; Zeitabläufe (Antwort im Gespräch, Standzeit der Meldung) laufen in den Teilen, die sie zeigen.
import { social, personById } from '@designkatalog/demo-content';
import {
  ownPosts,
  tagsByPost,
  commentsByPost,
  extraMessages,
  replies,
  defaultReply,
  followingAtStart,
  profiles,
  ownSince,
} from '../data.js';

export const ME = social.me;
export const me = personById(ME);

/** @typedef {{ id: string, author: string, ago: string, text: string, audience?: 'alle' | 'folgende', likes: number, comments: number, shares: number, media?: string, poll?: [string, number][] }} Post */

let counter = 0;
const uid = (prefix) => `${prefix}${Date.now().toString(36)}${++counter}`;

export const net = $state({
  /** @type {Post[]} */
  posts: [...social.posts, ...ownPosts],
  hidden: /** @type {string[]} */ ([]),
  liked: /** @type {string[]} */ ([]),
  saved: /** @type {string[]} */ (['s4']),
  following: [...followingAtStart],
  votes: /** @type {Record<string, number>} */ ({}),
  comments: structuredClone(commentsByPost),
  open: /** @type {string[]} */ ([]),
  bio: social.profile.bio,
  query: '',
  trend: '',
  feed: 'alle',
  threadQuery: '',
  /** Einstellungen */
  commentsOpen: false,
  replyToasts: true,
  threads: social.threads.map((t) => ({ ...t })),
  messages: /** @type {Record<string, { id: string, from: string, text: string, time: string }[]>} */ ({}),
  /** Gespräch, in dem die Gegenseite gerade schreibt */
  typing: '',
  notifications: social.notifications.map((n, i) => ({ ...n, id: `n${i + 1}`, unread: i < 2 })),
});
net.messages = Object.fromEntries(
  Object.entries({ t1: social.messages, ...extraMessages }).map(([id, list]) => [id, list.map((m, i) => ({ ...m, id: `${id}-${i}` }))]),
);

// ---------- Meldungen (Toast) ----------
/** @typedef {{ id: string, text: string, tone: 'normal' | 'fehler', icon?: string, undo?: () => void }} Note */
export const notes = $state({ list: /** @type {Note[]} */ ([]) });

/** @param {string} text @param {{ undo?: () => void, tone?: 'normal' | 'fehler', icon?: string }} [options] */
export function notify(text, options = {}) {
  const note = { id: uid('m'), text, tone: options.tone ?? 'normal', icon: options.icon, undo: options.undo };
  notes.list = [note, ...notes.list].slice(0, 3);
}
export const dismiss = (id) => (notes.list = notes.list.filter((n) => n.id !== id));

// ---------- Lesen ----------
export const tagsOf = (id) => tagsByPost[id] ?? net.posts.find((p) => p.id === id)?.text.match(/#[\p{L}\d]+/gu) ?? [];

/** Beiträge des Verlaufs nach Auswahl (Alle, Folge ich), Schlagwort und Suche */
export function feedPosts() {
  const needle = net.query.trim().toLowerCase();
  return net.posts.filter((p) => {
    if (net.hidden.includes(p.id)) return false;
    if (net.feed === 'folge' && !net.following.includes(p.author) && p.author !== ME) return false;
    if (net.trend && !tagsOf(p.id).includes(net.trend)) return false;
    if (!needle) return true;
    const who = personById(p.author);
    return [p.text, who.name, who.handle, ...tagsOf(p.id)].some((s) => s.toLowerCase().includes(needle));
  });
}

export const postsBy = (author) => net.posts.filter((p) => p.author === author && !net.hidden.includes(p.id));
export const savedPosts = () => net.saved.map((id) => net.posts.find((p) => p.id === id)).filter(Boolean);
export const isLiked = (id) => net.liked.includes(id);
export const isSaved = (id) => net.saved.includes(id);
export const isFollowing = (id) => net.following.includes(id);
export const likesOf = (post) => post.likes + (isLiked(post.id) ? 1 : 0);
export const commentsOf = (id) => net.comments[id] ?? [];
export const isOpen = (id) => net.open.includes(id) !== net.commentsOpen;

export function profileOf(id) {
  if (id === ME) return { ...social.profile, posts: social.profile.posts + postsBy(ME).length - ownPosts.length, bio: net.bio, since: ownSince };
  const base = profiles[id] ?? { posts: 0, followers: 0, following: 0, bio: '', since: '' };
  return { ...base, followers: base.followers + (isFollowing(id) ? 1 : 0) };
}

export const unreadNotifications = () => net.notifications.filter((n) => n.unread).length;
export const unreadMessages = () => net.threads.reduce((sum, t) => sum + t.unread, 0);

/** Gespräche nach der Suche in der Mittelspalte */
export function visibleThreads() {
  const needle = net.threadQuery.trim().toLowerCase();
  if (!needle) return net.threads;
  return net.threads.filter((t) => {
    const who = personById(t.with);
    return [who.name, who.handle, t.last].some((s) => s.toLowerCase().includes(needle));
  });
}

// ---------- Handeln ----------
/** @param {string[]} list @param {string} id */
const toggleIn = (list, id) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export const toggleLike = (id) => (net.liked = toggleIn(net.liked, id));
export const toggleComments = (id) => (net.open = toggleIn(net.open, id));

export function toggleSave(id) {
  const saving = !isSaved(id);
  net.saved = toggleIn(net.saved, id);
  notify(saving ? 'Beitrag gemerkt.' : 'Aus Gemerkt entfernt.', { icon: 'bookmark', undo: () => (net.saved = toggleIn(net.saved, id)) });
}

export function toggleFollow(id) {
  const follow = !isFollowing(id);
  net.following = toggleIn(net.following, id);
  notify(follow ? `Du folgst jetzt ${personById(id).name}.` : `Du folgst ${personById(id).name} nicht mehr.`, { icon: follow ? 'user-plus' : 'user-minus' });
}

export function hidePost(id) {
  net.hidden = [...net.hidden, id];
  notify('Beitrag ausgeblendet.', { icon: 'eye-slash', undo: () => (net.hidden = net.hidden.filter((x) => x !== id)) });
}

export const vote = (postId, index) => (net.votes = { ...net.votes, [postId]: index });
export function unvote(postId) {
  const { [postId]: _, ...rest } = net.votes;
  net.votes = rest;
}

export const setTrend = (tag) => (net.trend = net.trend === tag ? '' : tag);

export function addComment(postId, text) {
  const clean = text.trim();
  if (!clean) return;
  const id = uid('c');
  net.comments = { ...net.comments, [postId]: [...commentsOf(postId), { id, author: ME, text: clean, ago: 'gerade eben' }] };
  net.posts = net.posts.map((p) => (p.id === postId ? { ...p, comments: p.comments + 1 } : p));
  notify('Kommentar gesendet.', {
    icon: 'comment',
    undo: () => {
      net.comments = { ...net.comments, [postId]: commentsOf(postId).filter((c) => c.id !== id) };
      net.posts = net.posts.map((p) => (p.id === postId ? { ...p, comments: p.comments - 1 } : p));
    },
  });
}

/** Neuer Beitrag oben im Verlauf; die Meldung "Gesendet" nimmt ihn zurück */
/** @param {string} text @param {'alle' | 'folgende'} [audience] */
export function publish(text, audience = 'alle') {
  const clean = text.trim();
  if (!clean) return;
  const id = uid('o');
  net.posts = [{ id, author: ME, ago: 'gerade eben', text: clean, likes: 0, comments: 0, shares: 0, audience }, ...net.posts];
  net.feed = 'alle';
  net.trend = '';
  net.query = '';
  notify(audience === 'folgende' ? 'Gesendet. Nur Folgende sehen den Beitrag.' : 'Gesendet. Der Beitrag steht oben im Verlauf.', { icon: 'paper-plane', undo: () => (net.posts = net.posts.filter((p) => p.id !== id)) });
}

export function updateBio(text) {
  const before = net.bio;
  net.bio = text.trim();
  notify('Profil gespeichert.', { undo: () => (net.bio = before) });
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

function setLast(threadId) {
  const list = net.messages[threadId] ?? [];
  const last = list.at(-1);
  net.threads = net.threads.map((t) => (t.id === threadId ? { ...t, last: last?.text ?? 'Noch keine Nachricht', ago: last ? last.time : t.ago } : t));
}

export function sendMessage(threadId, text) {
  const clean = text.trim();
  if (!clean) return;
  const id = uid('n');
  net.messages = { ...net.messages, [threadId]: [...(net.messages[threadId] ?? []), { id, from: ME, text: clean, time: 'jetzt' }] };
  setLast(threadId);
  net.typing = threadId;
  notify('Gesendet.', {
    icon: 'paper-plane',
    undo: () => {
      net.messages = { ...net.messages, [threadId]: net.messages[threadId].filter((m) => m.id !== id) };
      if (net.typing === threadId) net.typing = '';
      setLast(threadId);
    },
  });
}

/** Antwort der Gegenseite trifft ein (vom Gespräch nach kurzer Zeit gerufen) */
export function receiveReply(threadId) {
  const thread = net.threads.find((t) => t.id === threadId);
  net.typing = '';
  if (!thread) return;
  const text = replies[threadId] ?? defaultReply;
  net.messages = { ...net.messages, [threadId]: [...(net.messages[threadId] ?? []), { id: uid('n'), from: thread.with, text, time: 'jetzt' }] };
  setLast(threadId);
  if (net.replyToasts) notify(`${personById(thread.with).name} hat geantwortet.`, { icon: 'envelope' });
}

export const markNotification = (id) => (net.notifications = net.notifications.map((n) => (n.id === id ? { ...n, unread: false } : n)));
export function markAllNotifications() {
  const before = net.notifications;
  net.notifications = net.notifications.map((n) => ({ ...n, unread: false }));
  notify('Alle Mitteilungen gelesen.', { undo: () => (net.notifications = before) });
}

/** Verweis auf einen Beitrag in die Ablage; meldet in Klartext, ob es geklappt hat */
export async function copyLink(postId) {
  const url = new URL(`?id=${postId}`, location.href).href;
  try {
    await navigator.clipboard.writeText(url);
    net.posts = net.posts.map((p) => (p.id === postId ? { ...p, shares: p.shares + 1 } : p));
    notify('Verweis kopiert. Er führt direkt zum Beitrag.', { icon: 'link' });
  } catch {
    notify('Der Browser hat die Ablage nicht freigegeben. Der Verweis wurde nicht kopiert.', { tone: 'fehler' });
  }
}
