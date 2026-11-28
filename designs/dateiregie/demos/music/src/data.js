// Ergänzungen zu den gemeinsamen Musikinhalten: Inhalte der Wiedergabelisten, Dateiendung je Album (die Musik liegt
// wie in der Werkzeugvorlage als Dateien vor), Hilfen für Dauer und Verweise. Alles erfunden und neutral.
// Bilder kommen aus dem Bildplan (bildFuer), Kennungen m1 bis m6 und pl1 bis pl4.
import { bildFuer, music } from '@designkatalog/demo-content';

/** @typedef {{ album: string, track: number }} TrackRef */
/** @typedef {{ title: string, secs: number, index: number, key: string, album: Album }} Track */
/** @typedef {typeof music.albums[number] & { ending: string }} Album */
/** @typedef {{ id: string, title: string, text: string, tracks: TrackRef[], own?: boolean }} Playlist */

export const appName = music.title;

/** Dateiendung je Album: zeigt die Art der Aufnahme als Schildchen (Kategoriefarbe Audio) */
const ENDINGS = { m1: 'flac', m2: 'mp3', m3: 'flac', m4: 'm4a', m5: 'wav', m6: 'flac' };

/** @type {Album[]} */
export const albums = music.albums.map((album) => ({ ...album, ending: ENDINGS[album.id] ?? 'mp3' }));
export const albumById = (/** @type {string | null | undefined} */ id) => albums.find((album) => album.id === id);

/** @param {TrackRef} ref */
export const trackKey = (ref) => `${ref.album}-${ref.track}`;

/** @param {TrackRef} ref @returns {Track} */
export function trackOf(ref) {
  const album = /** @type {Album} */ (albumById(ref.album));
  return { ...album.tracks[ref.track], index: ref.track, key: trackKey(ref), album };
}

/** @param {string} key @returns {TrackRef} */
export function refFromKey(key) {
  const [album, track] = key.split('-');
  return { album, track: Number(track) };
}

/** Alle Titel eines Albums als Verweise */
export const albumRefs = (/** @type {Album} */ album) => album.tracks.map((_, track) => ({ album: album.id, track }));

/** Alle Titel aller Alben */
export const allRefs = albums.flatMap(albumRefs);

/** @param {{ secs: number }[]} tracks */
export const totalSecs = (tracks) => tracks.reduce((sum, track) => sum + track.secs, 0);

/** Lange Dauer: "23 Min." oder "1 Std. 12 Min." */
export function formatLong(/** @type {number} */ secs) {
  const minutes = Math.round(secs / 60);
  if (minutes < 60) return `${minutes} Min.`;
  return `${Math.floor(minutes / 60)} Std. ${minutes % 60} Min.`;
}

/** Bild zu einem Album oder einer Liste; eigene Listen haben keins (der Platzhalter bleibt sichtbar) */
export const coverOf = (/** @type {string} */ id) => bildFuer(id);

const r = (/** @type {string} */ album, /** @type {number} */ track) => ({ album, track });

/** Beschreibungen und Inhalte der Wiedergabelisten (Titel aus den gemeinsamen Inhalten) */
const PLAYLIST_DETAILS = {
  pl1: { text: 'Ruhige Stücke ohne Gesang für lange Arbeitsphasen.', tracks: [r('m1', 0), r('m1', 3), r('m5', 0), r('m5', 2), r('m6', 1), r('m3', 1), r('m1', 5), r('m5', 1)] },
  pl2: { text: 'Akustisches und Leises für den langsamen Start.', tracks: [r('m3', 0), r('m2', 2), r('m6', 0), r('m3', 3), r('m2', 4), r('m5', 2)] },
  pl3: { text: 'Gleichmäßiger Takt für die Runde um den See.', tracks: [r('m4', 0), r('m4', 1), r('m2', 0), r('m4', 4), r('m1', 1), r('m2', 3), r('m4', 2)] },
  pl4: { text: 'Frische Titel, jeden Montag neu zusammengestellt.', tracks: [r('m1', 1), r('m4', 3), r('m6', 2), r('m2', 1), r('m1', 4)] },
};

/** @returns {Playlist[]} */
export const startPlaylists = () =>
  music.playlists.map((list) => ({ id: list.id, title: list.title, text: PLAYLIST_DETAILS[list.id].text, tracks: [...PLAYLIST_DETAILS[list.id].tracks] }));

/** Zuletzt gehört: Alben und Listen gemischt */
export const recent = [
  { kind: 'album', id: 'm1' },
  { kind: 'playlist', id: 'pl1' },
  { kind: 'album', id: 'm6' },
  { kind: 'album', id: 'm4' },
];

/** Anfangs gemerkte Titel und gespeicherte Alben */
export const likedStart = ['m1-1', 'm2-1', 'm6-2', 'm3-0', 'm5-1'];
export const savedStart = ['m1', 'm6'];

/** Richtungen in der Reihenfolge der Alben */
export const genres = [...new Set(albums.map((album) => album.genre))];
