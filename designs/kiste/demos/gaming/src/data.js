// Ergänzungen zu den gemeinsamen Spielinhalten für das Spielregal im Haus: Ort (Gerät und Raum), Reihe, Code wie auf
// dem Etikett, Kapitel, Verleih, Sitzungen und eine vierstufige Wertung. Alles erfunden und neutral.
// Bilder aus dem Bildplan (bildFuer: g1 bis g8), Personen aus people (personById).
import { bildFuer, gaming, personById } from '@designkatalog/demo-content';

/** @typedef {'messing' | 'moos' | 'ochsenblut' | 'tinte'} Tone */
/** @typedef {{ when: string, who?: string, text: string }} Session */
/** @typedef {typeof gaming.games[number] & { code: string, tone: Tone, icon: string, place: string, series: string,
 *   chapters: number, chapter: number, since: string, lentTo: string | null, lentSince: string | null, sessions: Session[] }} Game */

export const appName = gaming.title;
export const player = gaming.player;

/** Geräte mit Raum: die oberste Ebene des Baums */
export const places = [
  {
    id: 'rechner',
    label: 'Rechner im Arbeitszimmer',
    short: 'Rechner',
    icon: 'desktop',
  },
  {
    id: 'konsole',
    label: 'Konsole im Wohnzimmer',
    short: 'Konsole',
    icon: 'tv',
  },
  { id: 'tragbar', label: 'Tragbar', short: 'Tragbar', icon: 'gamepad' },
];

/** Reihen je Gerät: die zweite Ebene */
export const series = [
  {
    id: 'aufbau',
    place: 'rechner',
    label: 'Aufbau und Taktik',
    icon: 'chess-rook',
  },
  { id: 'ruhig', place: 'rechner', label: 'Ruhige Welten', icon: 'water' },
  { id: 'abenteuer', place: 'konsole', label: 'Abenteuer', icon: 'map' },
  { id: 'tempo', place: 'konsole', label: 'Tempo', icon: 'gauge-high' },
  {
    id: 'unterwegs',
    place: 'tragbar',
    label: 'Für unterwegs',
    icon: 'suitcase',
  },
];

const EXTRA = {
  g1: {
    code: 'G1M8',
    tone: 'tinte',
    icon: 'water',
    series: 'ruhig',
    chapters: 9,
    since: '03.08.2026',
  },
  g2: {
    code: 'F2S4',
    tone: 'messing',
    icon: 'city',
    series: 'aufbau',
    chapters: 12,
    since: '14.01.2025',
  },
  g3: {
    code: 'N3L7',
    tone: 'ochsenblut',
    icon: 'flag-checkered',
    series: 'tempo',
    chapters: 6,
    since: '22.09.2026',
  },
  g4: {
    code: 'T4U1',
    tone: 'messing',
    icon: 'clock',
    series: 'abenteuer',
    chapters: 7,
    since: '02.05.2026',
  },
  g5: {
    code: 'E5W2',
    tone: 'moos',
    icon: 'tree',
    series: 'abenteuer',
    chapters: 10,
    since: '18.06.2026',
    lentTo: 'p2',
    lentSince: '12.11.2026',
  },
  g6: {
    code: 'P6X9',
    tone: 'moos',
    icon: 'envelope',
    series: 'unterwegs',
    chapters: 8,
    since: '30.10.2026',
  },
  g7: {
    code: 'O7R3',
    tone: 'tinte',
    icon: 'satellite',
    series: 'aufbau',
    chapters: 8,
    since: '11.02.2026',
  },
  g8: {
    code: 'W8B5',
    tone: 'ochsenblut',
    icon: 'person-swimming',
    series: 'tempo',
    chapters: 5,
    since: '20.11.2026',
  },
};

/** Sitzungen je Spiel in klarer Sprache (die jüngste zuerst) */
const SESSIONS = {
  g1: [
    {
      when: 'heute 18:10',
      who: 'Ida',
      text: '1 Std. 20 Min. gespielt, Kapitel 6 abgeschlossen',
    },
    {
      when: 'gestern 21:00',
      who: 'Ida',
      text: '45 Min. gespielt, Leuchtturm im Norden entzündet',
    },
    {
      when: 'Mo 19:30',
      who: 'Ida',
      text: '2 Std. gespielt, Grund des Meeres erreicht',
    },
  ],
  g2: [
    {
      when: 'Sa 15:00',
      who: 'Jonas',
      text: '3 Std. gespielt, zweites Viertel beleuchtet',
    },
    { when: 'Do 20:15', who: 'Ida', text: '1 Std. 10 Min. gespielt' },
  ],
  g3: [
    {
      when: 'Fr 22:40',
      who: 'Ida',
      text: '35 Min. gespielt, Bestzeit auf der Hafenstrecke',
    },
  ],
  g4: [
    {
      when: '10.11.',
      who: 'Ida',
      text: 'Letztes Kapitel beendet, alle Uhren gestellt',
    },
  ],
  g5: [
    {
      when: '11.11.',
      who: 'Ida',
      text: '50 Min. gespielt, danach an Jonas verliehen',
    },
  ],
  g6: [
    {
      when: 'So 09:30',
      who: 'Ida',
      text: '25 Min. gespielt, erste Post zugestellt',
    },
  ],
  g7: [
    {
      when: 'Mi 20:00',
      who: 'Lena',
      text: '1 Std. 40 Min. zu zweit gespielt, Ring 3 erobert',
    },
  ],
  g8: [{ when: '20.11.', who: 'Ida', text: '20 Min. ausprobiert' }],
};

/** @returns {Game[]} frische Liste mit Kapitel aus dem Fortschritt */
export function startGames() {
  return gaming.games.map((g) => {
    const extra = EXTRA[g.id];
    return {
      ...g,
      code: extra.code,
      tone: /** @type {Tone} */ (extra.tone),
      icon: extra.icon,
      series: extra.series,
      place: series.find((s) => s.id === extra.series)?.place ?? 'rechner',
      chapters: extra.chapters,
      // abgeschlossene Kapitel; das laufende ist chapter + 1
      chapter: g.progress >= 100 ? extra.chapters : Math.floor((g.progress / 100) * extra.chapters),
      since: extra.since,
      lentTo: extra.lentTo ?? null,
      lentSince: extra.lentSince ?? null,
      sessions: [...(SESSIONS[g.id] ?? [])],
    };
  });
}

export const coverOf = (/** @type {string} */ id) => bildFuer(id);

/** Wertung in vier Stufen aus der Bewertung (Marke der Vorlage: 1 beste Stufe) */
export function grade(/** @type {number} */ rating) {
  if (rating >= 4.6) return { stufe: 1, word: 'sehr gut' };
  if (rating >= 4.3) return { stufe: 2, word: 'gut' };
  if (rating >= 4.0) return { stufe: 3, word: 'ordentlich' };
  return { stufe: 4, word: 'schwach' };
}

/** Pille je Kategoriefarbe */
export const chipTone = (/** @type {Tone} */ tone) => (tone === 'tinte' ? 'neutral' : tone);

/** Stunden als Text mit Komma */
export const hoursText = (/** @type {number} */ h) => (Math.round(h * 10) / 10).toLocaleString('de-DE');

/** Freundinnen und Freunde mit Person */
export const friends = gaming.friends.map((f) => ({
  ...f,
  person: personById(f.id),
}));
export const friendName = (/** @type {string | null} */ id) => (id ? (personById(id)?.name.split(' ')[0] ?? 'jemand') : '');

export const achievementsStart = () => gaming.achievements.map((a) => ({ ...a }));
export const leaderboard = gaming.leaderboard;

/** Diese Woche: Verlauf über alle Spiele */
export const week = [
  {
    when: 'heute 18:10',
    who: 'Ida',
    text: 'Glasmeer 1 Std. 20 Min., Kapitel 6 abgeschlossen',
  },
  { when: 'gestern 21:00', who: 'Ida', text: 'Glasmeer 45 Min.' },
  {
    when: 'Sa 15:00',
    who: 'Jonas',
    text: 'Funkenstadt 3 Std., zweites Viertel beleuchtet',
  },
  {
    when: 'Fr 22:40',
    who: 'Ida',
    text: 'Nachtläufer 35 Min., Bestzeit auf der Hafenstrecke',
  },
  { when: 'Mi 20:00', who: 'Lena', text: 'Orbitale 1 Std. 40 Min. zu zweit' },
];
