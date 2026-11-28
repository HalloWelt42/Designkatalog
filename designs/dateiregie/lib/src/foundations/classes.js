// Gemeinsame Klassenlisten der Grundlagen. Vollständige Zeichenketten, damit Tailwind sie findet.
// Flächen enthalten nie eine Breite (Lehre 1).

/** Flächen der Vorlage (1.2, B8): alle flach, 1 px Rand, ruhiger Schatten nur an Tafeln */
export const SURFACE = {
  // Tafel: Tafeln, Aktionsleiste, Liste, Stammordner-Karte
  tafel: 'bg-dr-flaeche border border-dr-rand rounded-dr-r3 shadow-dr-ruhig',
  // schwebend: Meldung, Dialog, Menü
  schwebend: 'bg-dr-flaeche border border-dr-rand rounded-dr-r3 shadow-dr-schwebend',
  // Leiste: Statuszeile, Fensterkopf (als freistehendes Band mit Ecke 4 px)
  leiste: 'bg-dr-leiste border border-dr-rand rounded-dr-r2',
  // Bereich: Seitenleiste, Tabellenkopfzeile, Zitat
  bereich: 'bg-dr-bereich border border-dr-rand rounded-dr-r2',
  // Grund: Fensterinhalt im Dialog, Musterfläche
  grund: 'bg-dr-hg',
};

/** Etikett (1.9): 13 px, 600, Nebentext; keine Großbuchstaben, kein Sperren */
export const LABEL = 'dr-etikett';
/** Zahl in Chakra Petch mit festen Ziffernbreiten */
export const NUMERIC = 'dr-zahl';
/** Code und Pfad in der Systemschrift für Code, 13 px */
export const CODE = 'dr-code';
/** Nebentext 14 px */
export const SMALL = 'dr-klein';
/** Problem in der Gefahrfarbe */
export const PROBLEM = 'dr-problem';

/** Gewählter Eintrag, gewählte Zeile (1.5): weicher Akzent als Grund, Schrift Akzent 600 */
export const SELECTED = 'bg-dr-akzent-weich text-dr-akzent font-semibold';

/** Zustandsfarben als Schrift */
export const TONE_TEXT = {
  akzent: 'text-dr-akzent',
  gut: 'text-dr-gut',
  warn: 'text-dr-warn',
  gefahr: 'text-dr-gefahr',
  info: 'text-dr-info',
  ordner: 'text-dr-ordner',
  leise: 'text-dr-text-3',
};

/** Getönt: weiche, deckende Fläche, Schrift und Symbol in voller Farbe (Regel 1.5) */
export const TONE_SOFT = {
  neutral: 'bg-dr-flaeche-2 text-dr-text-2',
  akzent: 'bg-dr-akzent-weich text-dr-akzent',
  gut: 'bg-dr-gut-weich text-dr-gut',
  warn: 'bg-dr-warn-weich text-dr-warn',
  gefahr: 'bg-dr-gefahr-weich text-dr-gefahr',
  info: 'bg-dr-info-weich text-dr-info',
  // nur Innenlinie, leiser Text (ausgelassen, geplant)
  ring: 'bg-transparent shadow-[inset_0_0_0_1px_var(--dr-rand)] text-dr-text-3',
};
