// Ergänzungen zu den gemeinsamen Musikinhalten für das Lagerbuch der Musik: Codes je Album (wie die Code-Stempel
// der Vorlage), Kategoriefarbe und Symbol je Richtung, Künstler, Inhalte der Wiedergabelisten und Hilfen für Dauer
// und Verweise. Alles erfunden und neutral. Bilder kommen aus dem Bildplan (bildFuer: m1 bis m6, pl1 bis pl4).
import { bildFuer, music } from '@designkatalog/demo-content';

/** @typedef {{ album: string, track: number }} TrackRef */
/** @typedef {'messing' | 'moos' | 'ochsenblut' | 'tinte'} Tone */
/** @typedef {typeof music.albums[number] & { code: string, tone: Tone, icon: string, artistId: string }} Album */
/** @typedef {{ title: string, secs: number, index: number, key: string, album: Album }} Track */
/** @typedef {{ id: string, title: string, text: string, tracks: TrackRef[], own?: boolean }} Playlist */
/** @typedef {{ id: string, name: string, city: string, albums: Album[] }} Artist */

export const appName = music.title;

/** Richtung -> Kategoriefarbe und Symbol (Erscheinungsbild, Pille; nie als große Fläche, Vorgabe 5.7) */
const GENRES = {
  Elektronisch: { tone: 'tinte', icon: 'wave-square' },
  Pop: { tone: 'messing', icon: 'microphone' },
  Akustik: { tone: 'moos', icon: 'guitar' },
  Rock: { tone: 'ochsenblut', icon: 'bolt' },
  Klassik: { tone: 'messing', icon: 'music' },
  Jazz: { tone: 'moos', icon: 'record-vinyl' },
};
/** Pille je Kategoriefarbe: Chip kennt neutral, messing, moos, ochsenblut */
export const chipTone = (/** @type {Tone} */ tone) => (tone === 'tinte' ? 'neutral' : tone);

/** Code-Stempel je Album (vier Zeichen wie die Etiketten der Vorlage) */
const CODES = {
  m1: 'K7S2',
  m2: 'H4L9',
  m3: 'D3R5',
  m4: 'S8G1',
  m5: 'R2M6',
  m6: 'N5B4',
};
const CITIES = {
  'Nordlicht Kollektiv': 'Tromsund',
  'Mira und die Möwen': 'Kiel',
  'Trio Feldweg': 'Görlitz',
  Kurzwelle: 'Leipzig',
  'Ensemble Echo': 'Freiburg',
  'Samuel Okoro': 'Hamburg',
};

const slug = (/** @type {string} */ text) =>
  text
    .toLocaleLowerCase('de-DE')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** @type {Album[]} */
export const albums = music.albums.map((album) => ({
  ...album,
  code: CODES[album.id] ?? 'X0X0',
  tone: /** @type {Tone} */ (GENRES[album.genre]?.tone ?? 'tinte'),
  icon: GENRES[album.genre]?.icon ?? 'music',
  artistId: slug(album.artist),
}));
export const albumById = (/** @type {string | null | undefined} */ id) => albums.find((album) => album.id === id);

/** @type {Artist[]} */
export const artists = [...new Set(albums.map((a) => a.artist))].map((name) => ({
  id: slug(name),
  name,
  city: CITIES[name] ?? '',
  albums: albums.filter((a) => a.artist === name),
}));
export const artistById = (/** @type {string | null | undefined} */ id) => artists.find((a) => a.id === id);

/** @param {TrackRef} ref */
export const trackKey = (ref) => `${ref.album}-${ref.track}`;

/** @param {TrackRef} ref @returns {Track} */
export function trackOf(ref) {
  const album = /** @type {Album} */ (albumById(ref.album));
  return {
    ...album.tracks[ref.track],
    index: ref.track,
    key: trackKey(ref),
    album,
  };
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

/** Bild zu einem Album oder einer Liste; eigene Listen haben keins (der Platzhalter bleibt) */
export const coverOf = (/** @type {string} */ id) => bildFuer(id);

const r = (/** @type {string} */ album, /** @type {number} */ track) => ({
  album,
  track,
});

/** Beschreibungen und Inhalte der Wiedergabelisten (Titel aus den gemeinsamen Inhalten) */
const PLAYLIST_DETAILS = {
  pl1: {
    text: 'Ruhige Stücke ohne Gesang für lange Arbeitsphasen.',
    tracks: [r('m1', 0), r('m1', 3), r('m5', 0), r('m5', 2), r('m6', 1), r('m3', 1), r('m1', 5), r('m5', 1)],
  },
  pl2: {
    text: 'Akustisches und Leises für den langsamen Start.',
    tracks: [r('m3', 0), r('m2', 2), r('m6', 0), r('m3', 3), r('m2', 4), r('m5', 2)],
  },
  pl3: {
    text: 'Gleichmäßiger Takt für die Runde um den See.',
    tracks: [r('m4', 0), r('m4', 1), r('m2', 0), r('m4', 4), r('m1', 1), r('m2', 3), r('m4', 2)],
  },
  pl4: {
    text: 'Frische Titel, jeden Montag neu zusammengestellt.',
    tracks: [r('m1', 1), r('m4', 3), r('m6', 2), r('m2', 1), r('m1', 4)],
  },
};

/** @returns {Playlist[]} */
export const startPlaylists = () =>
  music.playlists.map((list) => ({
    id: list.id,
    title: list.title,
    text: PLAYLIST_DETAILS[list.id].text,
    tracks: [...PLAYLIST_DETAILS[list.id].tracks],
  }));

/** Zuletzt gehört: Alben und Listen gemischt, mit Zeitpunkt */
export const recent = [
  { kind: 'album', id: 'm1', when: 'heute 19:40' },
  { kind: 'playlist', id: 'pl1', when: 'heute 08:15' },
  { kind: 'album', id: 'm6', when: 'gestern 22:05' },
  { kind: 'album', id: 'm4', when: 'Mo 18:30' },
];

/** Verlauf der Sammlung in klarer Sprache (wer, wann, was) */
export const history = [
  {
    when: 'heute 19:40',
    who: 'Mara',
    text: 'Kalte Sterne gestartet, Titel 2 von 6',
  },
  {
    when: 'heute 08:15',
    who: 'Mara',
    text: 'Konzentriert arbeiten 52 Minuten gehört',
  },
  {
    when: 'gestern 22:05',
    who: 'Jonas',
    text: 'Nachtbus bis Endstation gehört',
  },
  { when: 'Mo 18:30', who: 'Mara', text: 'Signal in die Sammlung aufgenommen' },
  { when: 'So 10:12', who: 'Jonas', text: 'Sonntagmorgen um 2 Titel ergänzt' },
];

/** Anfangs gemerkte Titel und gespeicherte Alben */
export const likedStart = ['m1-1', 'm2-1', 'm6-2', 'm3-0', 'm5-1'];
export const savedStart = ['m1', 'm6'];

/** Hörerin der Vorschau (erfunden) */
export const listener = { name: 'Mara Lindholm', detail: 'Haushalt Lindholm' };
