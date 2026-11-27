// Bibliothek der Hörerin: gemerkte Titel, gespeicherte Alben, eigene Wiedergabelisten. Dazu die Meldungen der Seite.
import { SvelteSet } from 'svelte/reactivity';
import { createToasts } from '@designkatalog/mirage';
import { likedStart, startPlaylists } from '../data.js';

const newId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;

class Library {
  liked = new SvelteSet(likedStart);
  savedAlbums = new SvelteSet(['m1', 'm6']);
  /** @type {import('../data.js').Playlist[]} */
  playlists = $state(startPlaylists());

  /** @param {string} key */
  toggleLike(key) {
    if (this.liked.has(key)) this.liked.delete(key);
    else this.liked.add(key);
  }

  /** @param {string} id */
  toggleSaved(id) {
    if (this.savedAlbums.has(id)) this.savedAlbums.delete(id);
    else this.savedAlbums.add(id);
  }

  /** @param {string} id */
  playlist(id) {
    return this.playlists.find((list) => list.id === id);
  }

  /** @param {string} title @returns {string} Kennung der neuen Liste */
  createPlaylist(title) {
    const id = `eigen-${newId()}`;
    this.playlists.push({ id, title, text: 'Eigene Liste', tracks: [], own: true });
    return id;
  }

  /** @param {string} id @param {import('../data.js').TrackRef} ref */
  addToPlaylist(id, ref) {
    this.playlist(id)?.tracks.push({ album: ref.album, track: ref.track });
  }
}

export const library = new Library();
export const toasts = createToasts({ duration: 3500 });
