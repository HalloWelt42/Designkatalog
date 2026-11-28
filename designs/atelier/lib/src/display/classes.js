// Gemeinsame Klassenlisten der Gruppe display (Vorgabe 1.6, B12, C7, E6, G8). Ganze Zeichenketten, damit Tailwind sie findet.
// Kein Zustand nur über Farbe: Wort, Symbol oder Form kommt immer dazu.

import { TONE_SOFT, TONE_TEXT } from '../foundations/classes.js';

/** Marke (E6 Ortmarke in Werkbankmaß): 16 px hoch, Innenrand 6 px, Lücke 5 px, Ecke 2 px, 11 px 600, kein Umbruch */
export const BADGE_BASE =
  'inline-flex h-at-marke shrink-0 items-center gap-at-l5 rounded-at-r1 px-at-l6 text-at-einheit font-semibold whitespace-nowrap';
/** Töne der Marke: 14 % der Farbe auf --at-flaeche, Schrift in voller Farbe; neutral --at-flaeche-2 */
export const BADGE_TONES = TONE_SOFT;
/** Marke ohne Fläche (.ort im Tafeltitel und in der Optionsleiste): nur Symbol und Wort, 11,5 px */
export const BADGE_PLAIN = 'inline-flex shrink-0 items-center gap-at-l4 text-at-status whitespace-nowrap';
export const BADGE_PLAIN_TONES = {
  neutral: 'text-at-text-3',
  akzent: TONE_TEXT.akzent,
  flieder: TONE_TEXT.flieder,
  gut: TONE_TEXT.gut,
  warn: TONE_TEXT.warn,
  gefahr: TONE_TEXT.gefahr,
  info: TONE_TEXT.info,
};

/** Chip (C7 .mk-chip, C8 .fi-filter): 20 px, Innenrand 6 px, --at-flaeche-2, Rand 1 px --at-rand, 11,5 px */
export const CHIP_BASE =
  'inline-flex h-at-klein shrink-0 items-center gap-at-l4 border border-at-rand bg-at-flaeche-2 text-at-status whitespace-nowrap text-at-text-2';

/** Zahl (.zahl): Chakra Petch mit festen Ziffernbreiten; Ton erbt, leise, stark oder Akzent */
export const COUNTER_BASE = 'font-at-zahl tabular-nums whitespace-nowrap';
export const COUNTER_TONES = {
  inherit: '',
  leise: 'text-at-text-3',
  stark: 'font-semibold text-at-text',
  akzent: 'font-semibold text-at-akzent',
};
/** Zahl als Marke (Mail: Zähler der Postfächer): --at-flaeche-2, Innenrand 5 px, Ecke 2 px, 11 px */
export const COUNTER_BOXED = 'inline-flex h-at-marke items-center rounded-at-r1 bg-at-flaeche-2 px-at-l5 text-at-einheit';

/** Zustandslampe (B12 .punkt): 7 px; Form spricht mit: Kreis gut und Leitstelle, Dreieck Warnung, Raute Fehler, leer aus */
export const DOT = {
  gut: 'inline-block size-at-punkt flex-none rounded-full bg-at-gut',
  flieder: 'inline-block size-at-punkt flex-none rounded-full bg-at-flieder',
  warn: 'inline-block h-at-punkt w-at-l8 flex-none bg-at-warn [clip-path:polygon(50%_0,100%_100%,0_100%)]',
  gefahr: 'inline-block size-at-l8 flex-none bg-at-gefahr [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]',
  aus: 'inline-block size-at-punkt flex-none rounded-full bg-transparent shadow-[inset_0_0_0_1px_var(--at-text-3)]',
};
/** Lampe mit Wort: Lücke 5 px */
export const DOT_ROW = 'inline-flex items-center gap-at-l5 whitespace-nowrap';

/** Kennzahl (G8 .at-kennzahl): --at-feld, Rand 1 px, Innenrand 6 px 8 px, Lücke 2 px */
export const STAT_BASE = 'grid min-w-0 content-start gap-at-l2 border border-at-rand bg-at-feld px-at-l8 py-at-l6';
/** Ziffer Chakra Petch 18 px 600, bricht nie um; Einheit 11 px leise */
export const STAT_VALUE = 'flex items-baseline gap-at-l3 font-at-zahl text-at-kennzahl leading-[1.15] font-semibold whitespace-nowrap';
export const STAT_LABEL = 'text-at-einheit text-at-text-3';
export const STAT_TONES = {
  normal: 'text-at-text',
  akzent: 'text-at-akzent',
  flieder: 'text-at-flieder',
  gut: 'text-at-gut',
  warn: 'text-at-warn',
  gefahr: 'text-at-gefahr',
};
/** Reihe der Kennzahlen: gleich breit, brechen als Ganzes um, Lücke 4 px */
export const STAT_ROW = 'flex min-w-0 flex-wrap gap-at-l4 *:min-w-max *:flex-[1_0_0]';

/** Typmarke (Dateiart): Symbol und Endung, kein Umbruch */
export const FILE_KIND_BASE = 'inline-flex h-at-marke shrink-0 items-center gap-at-l4 whitespace-nowrap';
/** Schildchen: 14 % der Artfarbe (--at-f) auf der Fläche, Innenrand 5 px, Ecke 2 px */
export const FILE_KIND_TAG = 'rounded-at-r1 bg-[color-mix(in_srgb,var(--at-f)_14%,var(--at-flaeche))] px-at-l5';

/** Karte: Tafelfläche mit 1 px Linie, Ecke 4 px, gleich hoch in einer Reihe (Lehre 9) */
export const CARD_SURFACE = 'relative flex h-full min-w-0 flex-col overflow-hidden rounded-at-r3 bg-at-flaeche shadow-[0_0_0_1px_var(--at-rand)]';
/** Textteil der Karte: Innenrand 8 px 10 px, Lücke 6 px */
export const CARD_BODY = 'flex min-w-0 flex-1 flex-col gap-at-l6 px-at-l10 py-at-l8';

/** Avatar: feste Maße je Größe, Ecke 3 px, nie volle Breite (Lehre 1) */
export const AVATAR_SIZES = {
  sm: 'size-[calc(1rem*var(--at-faktor))] text-at-skala',
  md: 'size-[calc(1.375rem*var(--at-faktor))] text-at-einheit',
  lg: 'size-[calc(2rem*var(--at-faktor))] text-at-zeichen',
};

/** Zeile einer Liste (C6 .verlauf .v, C7 .mk-eintrag): Spalten Symbol 22 px, Rest, Zusatz; Lücke 6 px */
export const LIST_ROW = 'grid min-h-at-zeile w-full grid-cols-[calc(1.375rem*var(--at-faktor))_minmax(0,1fr)_auto] items-center gap-at-l6 px-at-l8 py-at-l2 text-left';
