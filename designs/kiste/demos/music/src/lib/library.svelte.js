// Sammlung der Hörerin: gemerkte Titel, gespeicherte Alben, eigene Wiedergabelisten, Suchbegriff und die Meldungen.
// Meldungen (Toast der Bibliothek) stehen hier als Liste; jede kennt ihr Rückgängig. Die Standzeit trägt der Toast selbst.
import { SvelteSet } from 'svelte/reactivity';
import { likedStart, savedStart, startPlaylists } from '../data.js';

const newId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;

/** @typedef {{ id: string, text: string, tone: 'normal' | 'fehler', undo?: () => void }} Note */

class Notes {
  /** @type {Note[]} */
  list = $state([]);

  /** @param {string} text @param {{ tone?: 'normal' | 'fehler', undo?: () => void }} [options] */
  push(text, options = {}) {
    this.list = [{ id: newId(), text, tone: options.tone ?? 'normal', undo: options.undo }, ...this.list].slice(0, 3);
  }

  /** @param {string} id */
  drop(id) {
    this.list = this.list.filter((note) => note.id !== id);
  }
}

export const notes = new Notes();

class Library {
  liked = new SvelteSet(likedStart);
  savedAlbums = new SvelteSet(savedStart);
  /** @type {import('../data.js').Playlist[]} */
  playlists = $state(startPlaylists());
  /** Suchbegriff; Mittelspalte und Suchansicht teilen ihn */
  query = $state('');

  /** Merkt einen Titel oder nimmt ihn heraus, mit Meldung und Rückgängig. @param {import('../data.js').Track} track */
  toggleLike(track) {
    const was = this.liked.has(track.key);
    if (was) this.liked.delete(track.key);
    else this.liked.add(track.key);
    notes.push(was ? `"${track.title}" nicht mehr gemerkt` : `"${track.title}" gemerkt`, {
      undo: () => (was ? this.liked.add(track.key) : this.liked.delete(track.key)),
    });
  }

  /** @param {import('../data.js').Album} album */
  toggleSaved(album) {
    const was = this.savedAlbums.has(album.id);
    if (was) this.savedAlbums.delete(album.id);
    else this.savedAlbums.add(album.id);
    notes.push(was ? `"${album.title}" aus den Lieblingsalben genommen` : `"${album.title}" zu den Lieblingsalben gelegt`, {
      undo: () => (was ? this.savedAlbums.add(album.id) : this.savedAlbums.delete(album.id)),
    });
  }

  /** @param {string | null | undefined} id */
  playlist(id) {
    return this.playlists.find((list) => list.id === id);
  }

  /** @param {string} title @returns {string} Kennung der neuen Liste */
  createPlaylist(title) {
    const id = `eigen-${newId()}`;
    this.playlists.push({
      id,
      title,
      text: 'Eigene Liste',
      tracks: [],
      own: true,
    });
    return id;
  }

  /** @param {string} id @param {import('../data.js').TrackRef} ref */
  addToPlaylist(id, ref) {
    this.playlist(id)?.tracks.push({ album: ref.album, track: ref.track });
  }
}

export const library = new Library();
