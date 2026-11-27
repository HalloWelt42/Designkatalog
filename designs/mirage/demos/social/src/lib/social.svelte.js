// Inhalte und Handlungen des Netzwerks, nur im Speicher: Beiträge, Folgen, Gespräche, Mitteilungen.
// Ausgangsdaten aus @designkatalog/demo-content (social) und ../data.js. Jede Handlung meldet sich per Toast.
import { social as source, personById } from '@designkatalog/demo-content';
import { SvelteSet } from 'svelte/reactivity';
import * as data from '../data.js';
import { notify } from './ui.svelte.js';
import { clock } from './format.js';

const newId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
const REPLY_DELAY = { typing: 900, answer: 2200 };

/**
 * @typedef {{ id: string, who: string, text: string, ago: string }} Comment
 * @typedef {{ label: string, votes: number }} PollOption
 * @typedef {{
 *   id: string, author: string, ago: string, text: string, likes: number, comments: number, shares: number,
 *   media?: 'wide' | 'gallery' | 'audio', older: boolean, hidden: boolean, liked: boolean, saved: boolean,
 *   commentList: Comment[], poll: { options: PollOption[], vote: number | null } | null
 * }} Post
 * @typedef {{ id: string, from: string, text: string, time: string }} Message
 * @typedef {{ id: string, with: string, unread: number, last: string, ago: string, day: string, typing: boolean, messages: Message[] }} Thread
 * @typedef {{ id: string, kind: 'like' | 'follow' | 'comment' | 'mention', who: string, text: string, ago: string, read: boolean }} Notice
 */

/** @returns {Post} */
function makePost(raw, older = false) {
  return {
    ...raw,
    older,
    hidden: false,
    liked: data.initialLiked.includes(raw.id),
    saved: false,
    commentList: (data.comments[raw.id] ?? []).map((c) => ({ ...c, id: newId() })),
    poll: raw.poll
      ? { options: raw.poll.map(([label, share]) => ({ label, votes: Math.round((share * data.pollVotes) / 100) })), vote: null }
      : null,
  };
}

/** @returns {Thread} */
function makeThread(raw) {
  const messages = raw.id === 't1' ? source.messages : data.threadMessages[raw.id] ?? [];
  return { ...raw, day: data.threadDay[raw.id] ?? 'Heute', typing: false, messages: messages.map((m) => ({ ...m, id: newId() })) };
}

class Social {
  meId = source.me;
  title = source.title;
  trends = source.trends;

  /** @type {Post[]} */
  posts = $state([...source.posts.map((p) => makePost(p)), ...data.olderPosts.map((p) => makePost(p, true))]);
  olderLoaded = $state(false);
  following = new SvelteSet(data.initialFollowing);
  bio = $state(source.profile.bio);
  /** Eigene Beiträge seit dem Laden (verändert die Zahl im Profil) */
  ownDelta = $state(0);

  /** Verlauf: Trend-Filter und Auswahl "Für dich" oder "Folge ich" */
  tag = $state(/** @type {string | null} */ (null));
  feedMode = $state('all');
  /** Suchbegriff (rechte Spalte und Suchseite) */
  query = $state('');

  /** @type {Thread[]} */
  threads = $state(source.threads.map(makeThread));
  /** @type {Notice[]} */
  notifications = $state([
    ...source.notifications.map((n, i) => ({ ...n, id: newId(), read: i >= data.unreadNotifications })),
    ...data.olderNotifications.map((n) => ({ ...n, id: newId(), read: true })),
  ]);

  unreadNotifications = $derived(this.notifications.filter((n) => !n.read).length);
  unreadMessages = $derived(this.threads.reduce((sum, t) => sum + t.unread, 0));
  saved = $derived(this.posts.filter((p) => p.saved && !p.hidden));

  feed = $derived.by(() => {
    const visible = this.posts.filter((p) => !p.hidden);
    let list = this.tag ? visible.filter((p) => (data.trendPosts[this.tag] ?? []).includes(p.id)) : visible.filter((p) => !p.older || this.olderLoaded);
    if (this.feedMode === 'following') list = list.filter((p) => p.author === this.meId || this.following.has(p.author));
    return list;
  });

  hasOlder = $derived(!this.olderLoaded && !this.tag);

  get me() {
    return personById(this.meId);
  }

  // Profile

  profile(id) {
    const person = personById(id);
    if (!person) return null;
    const base = id === this.meId ? source.profile : data.profiles[id];
    const followed = this.following.has(id);
    return {
      person,
      bio: id === this.meId ? this.bio : base.bio,
      posts: base.posts + (id === this.meId ? this.ownDelta : 0),
      followers: base.followers + (followed ? 1 : 0),
      following: id === this.meId ? base.following - data.initialFollowing.length + this.following.size : base.following,
    };
  }

  postsBy(id) {
    return this.posts.filter((p) => p.author === id && !p.hidden);
  }

  likedBy(id) {
    if (id === this.meId) return this.posts.filter((p) => p.liked && !p.hidden);
    const ids = data.likedBy[id] ?? [];
    return this.posts.filter((p) => ids.includes(p.id) && !p.hidden);
  }

  /** Personen zum Folgen, ohne die schon gefolgten. */
  get suggestions() {
    return data.suggestions.map(personById);
  }

  // Suche

  searchPeople(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return data.suggestions
      .concat(Object.keys(data.profiles).filter((id) => !data.suggestions.includes(id)))
      .map(personById)
      .filter((p) => [p.name, p.handle, p.role, p.city].some((v) => v.toLowerCase().includes(q)));
  }

  searchPosts(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return this.posts.filter((p) => {
      if (p.hidden) return false;
      const author = personById(p.author);
      return p.text.toLowerCase().includes(q) || author.name.toLowerCase().includes(q) || author.role.toLowerCase().includes(q);
    });
  }

  // Beiträge

  /** @param {Post} post */
  toggleLike(post) {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
  }

  /** @param {Post} post */
  toggleSave(post) {
    post.saved = !post.saved;
    notify(post.saved ? 'Gemerkt' : 'Nicht mehr gemerkt', post.saved ? 'Du findest den Beitrag unter "Gemerkt".' : 'Der Beitrag ist aus "Gemerkt" entfernt.', post.saved ? 'success' : 'info');
  }

  /** @param {Post} post @param {number} index */
  vote(post, index) {
    if (!post.poll || post.poll.vote !== null) return;
    post.poll.vote = index;
    post.poll.options[index].votes += 1;
    notify('Stimme gezählt', `Du hast für "${post.poll.options[index].label}" gestimmt.`);
  }

  /** @param {Post} post @param {string} text */
  addComment(post, text) {
    const clean = text.trim();
    if (!clean) return false;
    post.commentList.push({ id: newId(), who: this.meId, text: clean, ago: 'gerade eben' });
    post.comments += 1;
    notify('Kommentar gesendet', `${personById(post.author).name} sieht ihn jetzt unter dem Beitrag.`);
    return true;
  }

  /** @param {Post} post */
  repost(post) {
    post.shares += 1;
    notify('Geteilt', 'Der Beitrag steht jetzt auch in deinem Verlauf für deine Follower.');
  }

  /** @param {Post} post */
  async copyLink(post) {
    const url = new URL(location.href);
    url.search = `?seite=profil&id=${post.author}`;
    try {
      await navigator.clipboard.writeText(url.toString());
      notify('Link kopiert', 'Der Link zum Beitrag liegt in der Zwischenablage.');
    } catch {
      notify('Link nicht kopiert', 'Die Zwischenablage ist hier gesperrt. Kopiere die Adresse aus der Adresszeile.', 'warning');
    }
  }

  /** @param {Post} post */
  hide(post) {
    post.hidden = true;
    notify('Beitrag ausgeblendet', `Du siehst ihn nicht mehr in deinem Verlauf.`, 'info');
  }

  /** @param {string} id */
  remove(id) {
    const index = this.posts.findIndex((p) => p.id === id);
    if (index < 0) return;
    this.posts.splice(index, 1);
    this.ownDelta -= 1;
    notify('Beitrag gelöscht', 'Er ist aus deinem Verlauf und deinem Profil entfernt.', 'info');
  }

  /** @param {string} text @param {boolean} withImage */
  publish(text, withImage) {
    const clean = text.trim();
    if (!clean) return false;
    const post = makePost({ id: newId(), author: this.meId, ago: 'gerade eben', text: clean, likes: 0, comments: 0, shares: 0, media: withImage ? 'wide' : undefined });
    this.posts.unshift(post);
    this.ownDelta += 1;
    this.tag = null;
    notify('Beitrag veröffentlicht', 'Er steht jetzt oben in deinem Verlauf.');
    return true;
  }

  loadOlder() {
    this.olderLoaded = true;
  }

  // Folgen

  toggleFollow(id) {
    const name = personById(id).name;
    if (this.following.has(id)) {
      this.following.delete(id);
      notify('Nicht mehr gefolgt', `Beiträge von ${name} erscheinen nicht mehr unter "Folge ich".`, 'info');
    } else {
      this.following.add(id);
      notify('Du folgst jetzt ' + name, 'Neue Beiträge erscheinen in deinem Verlauf.');
    }
  }

  saveBio(text) {
    this.bio = text.trim();
    notify('Profil gespeichert', 'Deine neue Beschreibung ist sichtbar.');
  }

  // Gespräche

  thread(id) {
    return this.threads.find((t) => t.id === id) ?? null;
  }

  open(id) {
    const thread = this.thread(id);
    if (thread) thread.unread = 0;
  }

  /** Gespräch mit einer Person finden oder neu anlegen; liefert die Kennung. */
  threadWith(personId) {
    const existing = this.threads.find((t) => t.with === personId);
    if (existing) return existing.id;
    const thread = { id: newId(), with: personId, unread: 0, last: '', ago: '', day: 'Heute', typing: false, messages: [] };
    this.threads.unshift(thread);
    return thread.id;
  }

  /** @param {string} id @param {string} text */
  send(id, text) {
    const thread = this.thread(id);
    const clean = text.trim();
    if (!thread || !clean) return false;
    const time = clock();
    thread.messages.push({ id: newId(), from: this.meId, text: clean, time });
    thread.last = clean;
    thread.ago = time;
    this.#answer(thread);
    return true;
  }

  /** Antwort der anderen Seite: erst "schreibt", dann eine kurze Nachricht. */
  #answer(thread) {
    setTimeout(() => (thread.typing = true), REPLY_DELAY.typing);
    setTimeout(() => {
      const text = data.replies[thread.with] ?? data.fallbackReply;
      const time = clock();
      thread.typing = false;
      thread.messages.push({ id: newId(), from: thread.with, text, time });
      thread.last = text;
      thread.ago = time;
    }, REPLY_DELAY.answer);
  }

  // Mitteilungen

  markRead(id) {
    const notice = this.notifications.find((n) => n.id === id);
    if (notice) notice.read = true;
  }

  markAllRead() {
    const count = this.unreadNotifications;
    this.notifications.forEach((n) => (n.read = true));
    notify('Alles gelesen', count === 1 ? 'Eine Mitteilung ist als gelesen markiert.' : `${count} Mitteilungen sind als gelesen markiert.`);
  }
}

export const social = new Social();
