// Ergänzungen zu den gemeinsamen Musikinhalten: Inhalte der Wiedergabelisten, zuletzt gehört, Hilfsfunktionen.
// Alles erfunden und neutral. Bilder kommen aus dem Bildplan (bildFuer), Kennungen m1 bis m6 und pl1 bis pl4.
import { bildFuer, music } from '@designkatalog/demo-content';

/** @typedef {{ album: string, track: number }} TrackRef */
/** @typedef {{ title: string, secs: number, index: number, key: string, album: typeof music.albums[number] }} Track */

export const appName = music.title;
export const albums = music.albums;
export const albumById = (id) => albums.find((album) => album.id === id);

/** @param {TrackRef} ref */
export const trackKey = (ref) => `${ref.album}-${ref.track}`;

/** @param {TrackRef} ref @returns {Track} */
export function trackOf(ref) {
  const album = albumById(ref.album);
  return { ...album.tracks[ref.track], index: ref.track, key: trackKey(ref), album };
}

/** @param {string} key @returns {TrackRef} */
export function refFromKey(key) {
  const [album, track] = key.split('-');
  return { album, track: Number(track) };
}

/** Alle Titel eines Albums als Verweise. */
export const albumRefs = (album) => album.tracks.map((_, track) => ({ album: album.id, track }));

/** @param {{ secs: number }[]} tracks */
export const totalSecs = (tracks) => tracks.reduce((sum, track) => sum + track.secs, 0);

/** Lange Dauer: "23 Min." oder "1 Std. 12 Min." */
export function formatLong(secs) {
  const minutes = Math.round(secs / 60);
  if (minutes < 60) return `${minutes} Min.`;
  return `${Math.floor(minutes / 60)} Std. ${minutes % 60} Min.`;
}

/** Bild zu einem Album oder einer Liste; eigene Listen haben keins (der Platzhalter bleibt sichtbar). */
export const coverOf = (id) => bildFuer(id);

const r = (album, track) => ({ album, track });

/** Inhalte und Beschreibungen der Wiedergabelisten (Titel aus den gemeinsamen Inhalten). */
const playlistDetails = {
  pl1: { text: 'Ruhige Stücke ohne Gesang für lange Arbeitsphasen.', tracks: [r('m1', 0), r('m1', 3), r('m5', 0), r('m5', 2), r('m6', 1), r('m3', 1), r('m1', 5), r('m5', 1)] },
  pl2: { text: 'Akustisches und Leises für den langsamen Start.', tracks: [r('m3', 0), r('m2', 2), r('m6', 0), r('m3', 3), r('m2', 4), r('m5', 2)] },
  pl3: { text: 'Gleichmäßiger Takt für die Runde um den See.', tracks: [r('m4', 0), r('m4', 1), r('m2', 0), r('m4', 4), r('m1', 1), r('m2', 3), r('m4', 2)] },
  pl4: { text: 'Frische Titel, jeden Montag neu zusammengestellt.', tracks: [r('m1', 1), r('m4', 3), r('m6', 2), r('m2', 1), r('m1', 4)] },
};

/** @typedef {{ id: string, title: string, text: string, tracks: TrackRef[], own?: boolean }} Playlist */

/** @returns {Playlist[]} */
export const startPlaylists = () =>
  music.playlists.map((list) => ({ id: list.id, title: list.title, text: playlistDetails[list.id].text, tracks: [...playlistDetails[list.id].tracks] }));

/** Kacheln "Zuletzt gehört": Alben und Listen gemischt. */
export const recent = [
  { kind: 'album', id: 'm1' },
  { kind: 'playlist', id: 'pl1' },
  { kind: 'album', id: 'm6' },
  { kind: 'album', id: 'm4' },
];

/** Anfangs gemerkte Titel und gespeicherte Alben. */
export const likedStart = ['m1-1', 'm2-1', 'm6-2', 'm3-0'];
export const savedStart = ['m1', 'm6'];

export const genres = [...new Set(albums.map((album) => album.genre))];

export const genreIcons = {
  Elektronisch: 'wave-square',
  Pop: 'star',
  Akustik: 'guitar',
  Rock: 'bolt',
  Klassik: 'music',
  Jazz: 'moon',
};
