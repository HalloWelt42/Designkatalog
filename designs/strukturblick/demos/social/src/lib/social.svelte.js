// Zustand des Netzwerks: Beiträge, Gefällt mir, Gemerkt, Folgen, Gespräche, Mitteilungen, Suche und Trend-Filter.
// Eine Wahrheit für alle Ansichten; Teile lesen hier und rufen die Aktionen unten.
import { social, personById } from '@designkatalog/demo-content';
import {
  ownPosts,
  tagsByPost,
  commentsByPost,
  extraMessages,
  replies,
  followingAtStart,
  profileStats,
} from '../data.js';

export const ME = social.me;
export const meName = personById(ME).name;

/** @typedef {{ id: string, author: string, ago: string, text: string, likes: number, comments: number, shares: number, media?: string, poll?: [string, number][] }} Post */

let counter = 0;
const uid = (prefix) => `${prefix}${++counter}`;

export const net = $state({
  /** @type {Post[]} */
  posts: [...social.posts, ...ownPosts],
  liked: /** @type {string[]} */ ([]),
  saved: /** @type {string[]} */ ([]),
  following: [...followingAtStart],
  votes: /** @type {Record<string, number>} */ ({}),
  comments: structuredClone(commentsByPost),
  /** Suchtext aus dem Kopf und Trend-Filter aus der Seitenspalte */
  query: '',
  trend: '',
  feed: 'alle',
  threads: social.threads.map((t) => ({ ...t })),
  messages: { t1: social.messages.map((m) => ({ ...m })), ...structuredClone(extraMessages) },
  typing: '',
  notifications: social.notifications.map((n, i) => ({ ...n, id: `m${i + 1}`, unread: i < 2 })),
  toast: /** @type {{ id: number, text: string, undo?: () => void } | null} */ (null),
  composeOpen: false,
});

export const tagsOf = (id) => tagsByPost[id] ?? (net.posts.find((p) => p.id === id)?.text.match(/#[\p{L}\d]+/gu) ?? []);

/** Beiträge des Verlaufs nach Auswahl (Alle, Folge ich), Trend und Suchtext */
export function feedPosts() {
  const needle = net.query.trim().toLowerCase();
  return net.posts.filter((p) => {
    if (net.feed === 'folge' && !net.following.includes(p.author) && p.author !== ME) return false;
    if (net.trend && !tagsOf(p.id).includes(net.trend)) return false;
    if (!needle) return true;
    const who = personById(p.author);
    return [p.text, who.name, who.handle, ...tagsOf(p.id)].some((s) => s.toLowerCase().includes(needle));
  });
}

export const postsBy = (author) => net.posts.filter((p) => p.author === author);

export function profileOf(id) {
  if (id === ME) return { ...social.profile, posts: social.profile.posts + postsBy(ME).length - ownPosts.length };
  const base = profileStats[id] ?? { posts: 0, followers: 0, following: 0, bio: '' };
  return { ...base, followers: base.followers + (net.following.includes(id) ? 1 : 0) };
}

export function showToast(text, undo) {
  net.toast = { id: ++counter, text, undo };
}

export function toggleLike(post) {
  const on = net.liked.includes(post.id);
  net.liked = on ? net.liked.filter((x) => x !== post.id) : [...net.liked, post.id];
}

export function toggleSave(post) {
  const on = net.saved.includes(post.id);
  net.saved = on ? net.saved.filter((x) => x !== post.id) : [...net.saved, post.id];
  showToast(on ? 'Aus Gemerkt entfernt' : 'Beitrag gemerkt', () => toggleSave(post));
}

export function share(post) {
  const url = `${location.origin}${location.pathname}?seite=profil&id=${post.author}`;
  navigator.clipboard?.writeText(url).catch(() => {});
  showToast('Verweis auf den Beitrag kopiert');
}

export function toggleFollow(id) {
  const on = net.following.includes(id);
  net.following = on ? net.following.filter((x) => x !== id) : [...net.following, id];
  showToast(on ? `Du folgst ${personById(id).name} nicht mehr` : `Du folgst jetzt ${personById(id).name}`, () => toggleFollow(id));
}

export function vote(post, index) {
  net.votes[post.id] = index;
}

export function addComment(postId, text) {
  const list = net.comments[postId] ?? [];
  net.comments[postId] = [...list, { id: uid('k'), author: ME, text, ago: 'gerade eben' }];
}

export function publish(text) {
  const post = { id: uid('n'), author: ME, ago: 'gerade eben', text, likes: 0, comments: 0, shares: 0 };
  net.posts = [post, ...net.posts];
  net.trend = '';
  net.query = '';
  showToast('Beitrag veröffentlicht', () => (net.posts = net.posts.filter((p) => p.id !== post.id)));
}

export function setTrend(tag) {
  net.trend = net.trend === tag ? '' : tag;
}

export function markRead(id) {
  net.notifications = net.notifications.map((n) => (id === undefined || n.id === id ? { ...n, unread: false } : n));
}

export const unreadNotifications = () => net.notifications.filter((n) => n.unread).length;
export const unreadMessages = () => net.threads.reduce((s, t) => s + t.unread, 0);

export function openThread(id) {
  if (!net.threads.find((t) => t.id === id)?.unread) return;
  net.threads = net.threads.map((t) => (t.id === id ? { ...t, unread: 0 } : t));
}

const time = () => new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });

/** Eigene Nachricht senden; die Antwort kommt nach kurzer Zeit. Gibt die Aufräumfunktion für den Zeitgeber zurück. */
export function send(threadId, text) {
  const thread = net.threads.find((t) => t.id === threadId);
  if (!thread) return () => {};
  net.messages[threadId] = [...(net.messages[threadId] ?? []), { from: ME, text, time: time() }];
  updateThread(threadId, text);
  net.typing = threadId;
  const timer = setTimeout(() => {
    net.typing = '';
    const reply = replies[threadId] ?? 'Danke!';
    net.messages[threadId] = [...net.messages[threadId], { from: thread.with, text: reply, time: time() }];
    updateThread(threadId, reply);
  }, 1800);
  return () => {
    clearTimeout(timer);
    net.typing = '';
  };
}

function updateThread(id, last) {
  net.threads = net.threads.map((t) => (t.id === id ? { ...t, last, ago: time() } : t));
}
