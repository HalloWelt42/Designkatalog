// Beispielinhalte des Ton-Schnitts: ein erfundenes Projekt mit Spuren und Clips. Die Spur Musik spielt die gemeinsame
// Musikdemo (tonFuer('musik')); ihre Wellenform und ihre Pegel stammen aus der Aufnahme selbst (welle.json). Die übrigen
// Spuren sind stumme Beispiele mit erzeugten Hüllkurven, damit Schnitt, Mischpult und Pegel etwas zu zeigen haben.
import welle from './welle.json';

export const programm = 'Ton-Schnitt';
export const projektName = 'Abendstimmung';
export const datei = 'abendstimmung.tsp';

/** Länge der Zeitleiste in Sekunden */
export const DAUER = 300;
/** Abtastrate und Bittiefe des Projekts (Angaben, keine Rechnung) */
export const FORMAT = { rate: 48, bits: 24 };

/** Wellenform der Aufnahme: Spitzenwerte 0 bis 1, 4 je Sekunde; Pegel links und rechts, 10 je Sekunde */
export const AUFNAHME = welle;

/** Kleiner, fester Zufall, damit die erzeugten Hüllkurven bei jedem Laden gleich aussehen */
function zufall(saat) {
  let s = saat >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Hüllkurve einer stummen Beispielquelle, 4 Werte je Sekunde über die ganze Zeitleiste.
 * art stimme: Silben und Pausen; geraeusch: einzelne Schläge; flaeche: ruhiges, langsam atmendes Band.
 */
function huelle(art, saat) {
  const r = zufall(saat);
  const n = DAUER * 4;
  const out = new Array(n);
  let silbe = 0;
  for (let i = 0; i < n; i++) {
    if (art === 'stimme') {
      if (silbe <= 0) silbe = r() < 0.18 ? -Math.ceil(r() * 4) : Math.ceil(r() * 3);
      out[i] = silbe > 0 ? 0.35 + r() * 0.55 : 0.04 + r() * 0.06;
      silbe += silbe > 0 ? -1 : 1;
    } else if (art === 'geraeusch') {
      out[i] = r() < 0.22 ? 0.4 + r() * 0.55 : 0.05 + r() * 0.12;
    } else {
      out[i] = 0.22 + 0.12 * Math.sin(i / 23) + r() * 0.08;
    }
  }
  return out.map((v) => Math.round(Math.min(1, v) * 100) / 100);
}

/** Quellen: musik ist die echte Aufnahme, die übrigen sind stumme Hüllkurven */
export const QUELLEN = {
  musik: { name: 'Musikdemo', hoerbar: true, welle: welle.welle, dauer: welle.dauer },
  stimme: { name: 'Sprachaufnahme', hoerbar: false, welle: huelle('stimme', 7), dauer: DAUER },
  geraeusch: { name: 'Geräusche', hoerbar: false, welle: huelle('geraeusch', 11), dauer: DAUER },
  atmo: { name: 'Atmosphäre', hoerbar: false, welle: huelle('flaeche', 5), dauer: DAUER },
};

/** Ausschnitt der Wellenform einer Quelle (4 Werte je Sekunde) */
export function welleVon(quelle, offset, laenge) {
  const q = QUELLEN[quelle];
  if (!q) return [];
  const von = Math.max(0, Math.round(offset * 4));
  const bis = Math.max(von + 1, Math.round((offset + laenge) * 4));
  return q.welle.slice(von, bis);
}

/** Neue Kennung für Clips und Spuren */
export const kennung = (vorsilbe) =>
  `${vorsilbe}-${globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}`;

/** Clip anlegen: Lage auf der Zeitleiste (start, length) und Stelle in der Quelle (offset) */
export function clip(name, quelle, start, length, offset = start, extra = {}) {
  return { id: kennung('clip'), name, quelle, start, length, offset, gain: 0, fadeIn: 0, fadeOut: 0, wave: welleVon(quelle, offset, length), ...extra };
}

/** Anfangsstand des Projekts. fader und gain in dB, pan von -100 (links) bis 100 (rechts) */
export function startSpuren() {
  return [
    {
      id: 'spur-musik',
      name: 'Musik',
      farbe: 'akzent',
      mute: false,
      solo: false,
      fader: 0,
      pan: 0,
      clips: [clip('Musik Anfang', 'musik', 4, 118, 0, { fadeIn: 2 }), clip('Musik Schluss', 'musik', 128, 150, 132, { fadeOut: 6 })],
    },
    {
      id: 'spur-stimme',
      name: 'Stimme',
      mute: false,
      solo: false,
      fader: -2,
      pan: 0,
      clips: [clip('Begrüßung', 'stimme', 6, 16), clip('Zwischentext', 'stimme', 118, 16), clip('Abschied', 'stimme', 262, 22)],
    },
    {
      id: 'spur-geraeusch',
      name: 'Geräusche',
      mute: false,
      solo: false,
      fader: -6,
      pan: -30,
      clips: [clip('Tür', 'geraeusch', 1, 3), clip('Schritte', 'geraeusch', 30, 9), clip('Regen', 'geraeusch', 140, 58)],
    },
    {
      id: 'spur-atmo',
      name: 'Atmo',
      mute: false,
      solo: false,
      fader: -12,
      pan: 20,
      clips: [clip('Abendwind', 'atmo', 0, 290, 0, { fadeIn: 8, fadeOut: 12 })],
    },
    {
      id: 'spur-effekte',
      name: 'Effekte',
      mute: false,
      solo: false,
      fader: -8,
      pan: 40,
      clips: [clip('Glocke', 'geraeusch', 64, 4, 210), clip('Donner', 'geraeusch', 150, 7, 12), clip('Uhr', 'geraeusch', 228, 10, 90)],
    },
    { id: 'spur-mitschnitt', name: 'Mitschnitt', mute: false, solo: false, fader: 0, pan: 0, clips: [] },
  ];
}

/** Raster für Verschieben und Teilen */
export const RASTER = [
  { value: 'takt', label: 'Takt' },
  { value: 'schlag', label: 'Schlag' },
  { value: 'sekunde', label: 'Sekunde' },
  { value: 'aus', label: 'Aus' },
];

export const TAKTARTEN = [
  { value: '3', label: '3/4' },
  { value: '4', label: '4/4' },
  { value: '6', label: '6/8' },
];

export const EXPORT_FORMATE = [
  { value: 'wav', label: 'WAV, 48 kHz, 24 Bit' },
  { value: 'flac', label: 'FLAC, 48 kHz, 24 Bit' },
  { value: 'mp3', label: 'MP3, 320 kbit/s' },
];

/** Zeit als 1:23,4 */
export function zeitText(s, zehntel = true) {
  const t = Math.max(0, s);
  const m = Math.floor(t / 60);
  const sek = Math.floor(t % 60);
  const z = Math.floor((t * 10) % 10);
  return `${m}:${String(sek).padStart(2, '0')}${zehntel ? `,${z}` : ''}`;
}

/** Pegel in dB als Text: -7,4 oder -∞ */
export function dbText(db) {
  if (!Number.isFinite(db) || db <= -60) return '-∞';
  return (Math.round(db * 10) / 10).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

export const dbZuFaktor = (db) => (db <= -60 ? 0 : 10 ** (db / 20));
export const faktorZuDb = (f) => (f <= 0.001 ? -Infinity : 20 * Math.log10(f));

/** Tastenkürzel für die Übersicht (Hilfe, ⌘/) */
export const KUERZEL = [
  {
    title: 'Transport',
    items: [
      { label: 'Abspielen und Anhalten', keys: 'Leertaste' },
      { label: 'Zum Anfang', keys: 'Pos1' },
      { label: '5 Sekunden zurück', keys: '←' },
      { label: '5 Sekunden vor', keys: '→' },
      { label: 'Schleife ein und aus', keys: 'L' },
      { label: 'Aufnahme', keys: 'R' },
    ],
  },
  {
    title: 'Schnitt',
    items: [
      { label: 'Am Abspielkopf teilen', keys: '⌘T' },
      { label: 'Bereich löschen', keys: '⌘X' },
      { label: 'Clip löschen', keys: '⌫' },
      { label: 'Clip nach links', keys: '⌥←' },
      { label: 'Clip nach rechts', keys: '⌥→' },
      { label: 'Rückgängig', keys: '⌘Z' },
      { label: 'Wiederholen', keys: '⇧⌘Z' },
    ],
  },
  {
    title: 'Spuren',
    items: [
      { label: 'Neue Spur', keys: '⇧⌘N' },
      { label: 'Gewählte Spur stumm', keys: 'M' },
      { label: 'Gewählte Spur solo', keys: 'S' },
    ],
  },
  {
    title: 'Ansicht',
    items: [
      { label: 'Vergrößern', keys: '⌘+' },
      { label: 'Verkleinern', keys: '⌘-' },
      { label: 'Schrift größer', keys: '⌥⌘+' },
      { label: 'Schrift kleiner', keys: '⌥⌘-' },
      { label: 'Schrift normal', keys: '⌥⌘0' },
      { label: 'Tastenkürzel', keys: '⌘/' },
    ],
  },
  {
    title: 'Projekt',
    items: [
      { label: 'Sichern', keys: '⌘S' },
      { label: 'Exportieren', keys: '⇧⌘E' },
    ],
  },
];
