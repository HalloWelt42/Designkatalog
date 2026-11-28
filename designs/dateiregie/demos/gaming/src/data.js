// Daten der Spielhalle: die gemeinsamen Inhalte aus demo-content, ergänzt um das, was die Seite zusätzlich zeigt
// (zuletzt gespielt, Kurztexte, weitere Erfolge, Rangliste je Zeitraum, mehr Freunde, Spielzeit der Woche).
// Alles erfunden und neutral. Bilder kommen aus dem Bildplan (bildFuer), Kennungen g1 bis g8.
import { gaming, people, personById } from '@designkatalog/demo-content';

export const appName = gaming.title;

/** Ergänzungen je Spiel: zuletzt gespielt (Tage her), Kurztext */
const EXTRA = {
  g1: { daysAgo: 0, text: 'Ein stilles Meer aus Glas, darunter versunkene Leuchttürme. Wer taucht, findet die alten Wege wieder.' },
  g2: { daysAgo: 1, text: 'Eine Stadt wächst Viertel um Viertel. Licht, Wege und Werkstätten wollen gut verteilt sein.' },
  g3: { daysAgo: 2, text: 'Rennen durch nasse Straßen bei Nacht, allein oder mit bis zu acht Fahrenden.' },
  g4: { daysAgo: 9, text: 'Sieben Uhren, ein Turm und ein Uhrwerk, das nur rückwärts läuft. Jedes Stockwerk ist ein Rätsel.' },
  g5: { daysAgo: 4, text: 'Ein Wald, der bei Nacht seine Wege ändert. Zu zweit geht man weiter als allein.' },
  g6: { daysAgo: 14, text: 'Briefe austragen in einem kleinen Dorf, in eigenem Takt und ohne Eile.' },
  g7: { daysAgo: 3, text: 'Zwei Flotten, ein Ringplanet, wenige Züge. Wer die Bahnen liest, gewinnt.' },
  g8: { daysAgo: 21, text: 'Über klares Wasser springen, ohne die Wellen zu brechen. Kurze Runden, viele Versuche.' },
};

/**
 * Kategoriefarbe je Genre: die Farben der Dateiarten (Vorgabe 5.6), nur als Symbol am Schildchen.
 * @type {Record<string, { art: string, icon: string }>}
 */
export const GENRES = {
  Erkundung: { art: 'bild', icon: 'compass' },
  Aufbau: { art: 'tabelle', icon: 'city' },
  Rennen: { art: 'video', icon: 'flag-checkered' },
  Rätsel: { art: 'code', icon: 'puzzle-piece' },
  Abenteuer: { art: 'buch', icon: 'tree' },
  Gemütlich: { art: 'audio', icon: 'mug-hot' },
  Taktik: { art: 'praesentation', icon: 'chess-knight' },
  Geschick: { art: 'archiv', icon: 'person-running' },
};

/** Spiele mit Ergänzungen, zuletzt gespielt zuerst */
export const games = gaming.games.map((g) => ({ ...g, ...EXTRA[g.id] })).sort((a, b) => a.daysAgo - b.daysAgo);
export const gameById = (/** @type {string | null | undefined} */ id) => games.find((g) => g.id === id);

/** Weitere Erfolge, damit jedes Spiel welche hat */
const MORE_ACHIEVEMENTS = [
  { id: 'a5', game: 'g2', title: 'Stadtplanerin', text: 'Zehn Viertel ohne Stau verbunden', rarity: 18.4, done: true },
  { id: 'a6', game: 'g2', title: 'Nachtschicht', text: 'Eine Nacht ohne Stromausfall', rarity: 7.9, done: false },
  { id: 'a7', game: 'g3', title: 'Regenrunde', text: 'Ein Rennen im Regen gewonnen', rarity: 22.6, done: true },
  { id: 'a8', game: 'g3', title: 'Ohne Kratzer', text: 'Eine Strecke ohne Berührung', rarity: 4.3, done: true },
  { id: 'a9', game: 'g4', title: 'Zeitlos', text: 'Alle sieben Uhren gestellt', rarity: 9.8, done: true },
  { id: 'a10', game: 'g4', title: 'Rückwärts', text: 'Ein Stockwerk ohne Hinweis gelöst', rarity: 2.4, done: true },
  { id: 'a11', game: 'g5', title: 'Wegfinder', text: 'Den Wald ohne Karte durchquert', rarity: 11.2, done: false },
  { id: 'a12', game: 'g5', title: 'Zu zweit', text: 'Ein Kapitel gemeinsam beendet', rarity: 31.5, done: true },
  { id: 'a13', game: 'g6', title: 'Erste Runde', text: 'Alle Briefe eines Tages zugestellt', rarity: 72.0, done: true },
  { id: 'a14', game: 'g7', title: 'Bahnenleser', text: 'Eine Partie in fünf Zügen gewonnen', rarity: 5.6, done: true },
  { id: 'a15', game: 'g7', title: 'Ringschluss', text: 'Den Planeten einmal umrundet', rarity: 14.1, done: false },
  { id: 'a16', game: 'g8', title: 'Glatte See', text: 'Zehn Sprünge ohne Welle', rarity: 3.7, done: false },
];
export const achievements = [...gaming.achievements, ...MORE_ACHIEVEMENTS];
export const achievementsFor = (/** @type {string} */ gameId) => achievements.filter((a) => a.game === gameId);

/** Spielerin der Sitzung */
export const player = { ...gaming.player, person: people.find((p) => p.handle === gaming.player.name) };

/** Spielzeit der letzten sieben Tage in Minuten (Montag bis Sonntag) */
export const week = {
  days: ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'],
  short: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
  minutes: [45, 30, 95, 20, 140, 210, 130],
};

/** Rangliste: Grundwerte aus demo-content, weitere Plätze, je Zeitraum eigene Punkte */
const BOARD = [
  ...gaming.leaderboard,
  { rank: 6, name: 'elif.a', score: 86410, delta: 3 },
  { rank: 7, name: 'tiefseeblau', score: 84020, delta: 0 },
  { rank: 8, name: 'lenab', score: 80955, delta: -1 },
  { rank: 9, name: 'mondwache', score: 77300, delta: 1 },
  { rank: 10, name: 'rfaber', score: 75120, delta: -3 },
];
export const PERIODS = [
  { value: 'woche', label: 'Woche' },
  { value: 'monat', label: 'Monat' },
  { value: 'gesamt', label: 'Gesamt' },
];
const ORDER = {
  woche: [3, 1, 0, 4, 2, 6, 5, 9, 7, 8],
  monat: [0, 1, 2, 3, 5, 4, 6, 7, 8, 9],
  gesamt: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
};
const FACTOR = { woche: 0.08, monat: 0.31, gesamt: 1 };
const DELTA = {
  woche: [2, 1, -1, 3, -2, 0, 1, -1, 0, -2],
  monat: [0, 1, -1, 2, 1, -2, 0, -1, 1, 0],
};

/** @param {string} period @returns {{ id: string, rank: number, name: string, score: number, delta: number, me: boolean }[]} */
export function leaderboard(period) {
  const p = /** @type {'woche' | 'monat' | 'gesamt'} */ (period in FACTOR ? period : 'woche');
  const scores = BOARD.map((e) => Math.round(e.score * FACTOR[p])).sort((a, b) => b - a);
  return ORDER[p].map((i, place) => ({
    id: BOARD[i].name,
    name: BOARD[i].name,
    rank: place + 1,
    score: scores[place],
    delta: p === 'gesamt' ? BOARD[i].delta : DELTA[p][place],
    me: BOARD[i].name === player.name,
  }));
}

/** Freunde mit Personen, dazu weitere */
const MORE_FRIENDS = [
  { id: 'p3', status: 'online', activity: 'spielt Orbitale' },
  { id: 'p1', status: 'abwesend', activity: 'vor 40 Minuten' },
  { id: 'p8', status: 'offline', activity: 'vor 3 Tagen' },
];
export const friends = [...gaming.friends, ...MORE_FRIENDS].map((f) => ({ ...f, person: personById(f.id) }));

/** Zustand eines Freundes als Leuchte (Form spricht mit) und Wort */
export const STATUS = {
  online: { tone: /** @type {const} */ ('gut'), label: 'online' },
  abwesend: { tone: /** @type {const} */ ('warn'), label: 'abwesend' },
  offline: { tone: /** @type {const} */ ('aus'), label: 'offline' },
};

/** "heute", "gestern", "vor 3 Tagen" */
export function lastPlayedLabel(/** @type {number} */ daysAgo) {
  if (daysAgo === 0) return 'heute';
  if (daysAgo === 1) return 'gestern';
  return `vor ${daysAgo} Tagen`;
}

/** Minuten als "3 h 30 min" bzw. "45 min" */
export function formatMinutes(/** @type {number} */ min) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** Sekunden als "1:02:03" bzw. "02:03" */
export function formatClock(/** @type {number} */ sec) {
  const h = Math.floor(sec / 3600);
  const mm = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export const formatScore = (/** @type {number} */ n) => n.toLocaleString('de-DE');
export const formatRating = (/** @type {number} */ r) => r.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const initialsOf = (/** @type {string} */ name) =>
  name
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2);
