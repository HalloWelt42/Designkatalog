// Sammlung der Hörerin: gemerkte Titel, gespeicherte Alben, eigene Wiedergabelisten, Suchbegriff und die Meldungen.
// Meldungen laufen über den Stapel der Bibliothek (createToasts): Info verschwindet von selbst, Fehler bleiben.
import { SvelteSet } from 'svelte/reactivity';
import { createToasts } from '@designkatalog/dateiregie';
import { likedStart, savedStart, startPlaylists } from '../data.js';

const newId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export const toasts = createToasts({ infoMs: 4500 });

class Library {
  liked = new SvelteSet(likedStart);
  savedAlbums = new SvelteSet(savedStart);
  /** @type {import('../data.js').Playlist[]} */
  playlists = $state(startPlaylists());
  /** Suchbegriff; Kopfleiste und Suchansicht teilen ihn */
  query = $state('');

  /** @param {string} key @returns {boolean} true, wenn der Titel jetzt gemerkt ist */
  toggleLike(key) {
    if (this.liked.has(key)) this.liked.delete(key);
    else this.liked.add(key);
    return this.liked.has(key);
  }

  /** @param {string} id @returns {boolean} true, wenn das Album jetzt gespeichert ist */
  toggleSaved(id) {
    if (this.savedAlbums.has(id)) this.savedAlbums.delete(id);
    else this.savedAlbums.add(id);
    return this.savedAlbums.has(id);
  }

  /** @param {string | null | undefined} id */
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
