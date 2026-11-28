// Gemeinsame Klassenlisten der Gruppe content (Vorgabe 1.9, 1.10, B7, C7, Abschnitt 4 Inhalt).
// Ganze Zeichenketten, damit Tailwind sie findet. Keine Liste enthält eine Breite (Lehre 1).

/** Überschriften (Vorgabe 4, headings): h1 20 px 700, Fenstertitel h2 16 px 700, Tafeltitel als Etikett, tiefer 14 px 600 */
export const HEADING_LEVELS = {
  1: 'text-dr-titel font-bold leading-[1.2] text-dr-text',
  2: 'text-dr-gross font-bold text-dr-text',
  3: 'dr-etikett inline-flex items-center gap-2',
  4: 'text-dr-klein font-semibold text-dr-text',
};

/** Schauüberschrift: Barlow 700, 1,8fach (36 px) oder 2,4fach (48 px) des Titels, Zeilenhöhe 1,1, keine Großbuchstaben */
export const DISPLAY_SIZES = {
  md: 'text-[calc(var(--dr-titel)*1.8)]',
  lg: 'text-[calc(var(--dr-titel)*2.4)]',
};
export const DISPLAY_BASE = 'font-bold leading-[1.1] text-dr-text';

/** Einleitung (Vorgabe 4, lead): Grundschrift in Nebentext, höchstens 65 Zeichen breit */
export const LEAD = 'text-dr-gross text-dr-text-2 max-w-[65ch]';

/** Auszeichnungen im Text (1.9) */
export const INLINE = {
  strong: 'font-semibold text-dr-text',
  zahl: 'dr-zahl whitespace-nowrap',
  code: 'dr-code dr-umbruch',
  klein: 'dr-klein',
  leise: 'text-dr-text-3',
  problem: 'dr-problem',
  platzhalter: 'dr-code whitespace-nowrap text-dr-akzent font-semibold',
  treffer: 'font-semibold text-dr-text bg-dr-akzent-weich rounded-dr-r1 px-0.5',
  em: 'italic',
  del: 'line-through text-dr-text-3',
};

/** Code im Fließtext: Systemschrift für Code, 13 px, Grund --dr-flaeche-2, Ecke 3 px */
export const CODE_INLINE = 'dr-code dr-umbruch rounded-dr-r1 bg-dr-flaeche-2 px-1 py-px text-dr-text';

/** Codeblock: Feldgrund, Feldrand, Ecke 4 px, Innenrand 12 px, rollt statt umzubrechen */
export const CODE_BLOCK_FRAME = 'min-w-0 overflow-hidden rounded-dr-r2 border border-dr-rand-feld bg-dr-feld';
export const CODE_BLOCK_PRE = 'dr-code m-0 overflow-auto p-3 leading-[1.5] text-dr-text';

/** Taste (Vorgabe 4, kbd): Chakra Petch 13 px, 20 px hoch, unten 2 px Rand, nie umbrechend */
export const KBD =
  'dr-zahl inline-flex h-5 min-w-5 items-center justify-center rounded-dr-r1 border border-b-2 border-dr-rand bg-dr-flaeche px-1.5 text-dr-marke leading-none text-dr-text whitespace-nowrap';

/** Listen (F1 .eingaben und Vorschläge) */
export const LIST_VARIANTS = {
  // Eingaben einer Vorlage: Punkte, 14 px Nebentext, Lücke 1 px
  punkte: 'm-0 grid list-disc gap-px pl-[1.1rem] text-dr-klein text-dr-text-2',
  // nummeriert: Ziffern in Chakra Petch, leise
  nummern: 'm-0 grid list-decimal gap-px pl-[1.4rem] text-dr-klein text-dr-text-2 marker:font-dr-zahl marker:text-dr-text-3',
  // ohne Zeichen
  schlicht: 'm-0 grid list-none gap-1 p-0 text-dr-klein text-dr-text',
  // mit Symbol je Zeile
  symbole: 'm-0 grid list-none gap-1.5 p-0 text-dr-klein text-dr-text',
};

/** Begriffsliste (dl.form): Bezeichnung in fester Spalte 108 px, Wert rechts; unter 20rem Feldbreite untereinander */
export const DL_GRID =
  'm-0 grid grid-cols-[var(--dr-bez-b)_minmax(0,1fr)] items-baseline gap-x-3 gap-y-2 @max-xs:grid-cols-1 @max-xs:gap-y-1';
export const DL_TERM = 'text-dr-klein font-semibold text-dr-text-2 @max-xs:[&:not(:first-child)]:mt-2';
export const DL_VALUE = 'm-0 min-w-0 text-dr-klein text-dr-text dr-umbruch';

/** Zitat (Vorgabe 4, blockquote): Bereichsfläche mit Rand, keine Seitenlinie */
export const QUOTE = 'm-0 grid gap-2 rounded-dr-r2 border border-dr-rand bg-dr-bereich px-4 py-3';

/* ---------- C7 Tabelle: eine Wahrheit für alle Tabellen (Dateiliste, Vorschau, Ergebnis, Verlauf) ---------- */

/** Tabelle: feste Spalten, getrennte Ränder, 14 px */
export const TABLE = 'w-full border-separate border-spacing-0 table-fixed text-dr-klein';
/** Kopfzelle: klebt oben, 36 px, Tafelfläche, 13 px 600 Nebentext, Linie unten als Innenschatten 1 px in --dr-rand */
export const TH =
  'sticky top-0 z-1 h-dr-h2 bg-dr-flaeche px-3 py-[0.45rem] text-left align-middle text-dr-marke font-semibold whitespace-nowrap text-dr-text-2 shadow-[inset_0_-1px_var(--dr-rand)]';
/** Datenzelle: Linie oben (nicht in der ersten Zeile), Namen brechen an jeder Stelle um */
export const TD = 'px-3 py-[0.45rem] text-left align-middle dr-umbruch border-t border-dr-rand [tr:first-child>&]:border-t-0';
/** Zeile in Ruhe: Hover --dr-bereich */
export const TR = 'hover:*:bg-dr-bereich';
/** gewählte Zeile: weicher Akzent, Hover eine Spur kräftiger */
export const TR_SELECTED = '*:bg-dr-akzent-weich hover:*:bg-[color-mix(in_srgb,var(--dr-akzent-weich)_80%,var(--dr-akzent)_6%)]';
/** ausgelassene Zeile: Namen leise */
export const TR_OFF = 'text-dr-text-3';
/** Spalten mit festen Breiten (C7): Haken 44, Art 100, Größe 104 rechts, Zeit 140 */
export const COL = {
  wahl: 'w-11 text-center',
  art: 'w-[6.25rem]',
  zahl: 'w-[6.5rem] text-right',
  zeit: 'w-[8.75rem]',
  knopf: 'w-12 text-center',
};
/** Zelle mit Größe: rechtsbündig, Nebentext, kein Umbruch */
export const TD_NUMBER = 'text-right text-dr-text-2 whitespace-nowrap [overflow-wrap:normal]';
/** Zelle mit Zeit: Chakra Petch 13 px, Nebentext, kein Umbruch */
export const TD_TIME = 'dr-zahl text-dr-marke text-dr-text-2 whitespace-nowrap [overflow-wrap:normal]';
/** Zelle mit Grund: 13 px Nebentext */
export const TD_REASON = 'text-dr-marke text-dr-text-2';
/** Sortierknopf im Kopf: randlos, erbt Schrift; Fokus als Fläche */
export const SORT_BUTTON =
  'dr-fokus -mx-1 inline-flex cursor-pointer items-center gap-1 rounded-dr-r1 border-0 bg-transparent px-1 font-semibold text-inherit whitespace-nowrap hover:text-dr-text';
/** Rollfeld der Tabelle: rollt waagrecht und senkrecht, Bezugsrahmen */
export const TABLE_SCROLL = 'relative min-h-0 overflow-auto';
