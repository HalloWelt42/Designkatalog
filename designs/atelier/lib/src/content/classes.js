// Gemeinsame Klassenlisten der Gruppe content (Vorgabe 1.8, 1.9, A13, C3, Abschnitt 4 Inhalt). Ganze Zeichenketten.

/** Überschriften im Maß der Werkbank: Seite 20 px 700, Abschnitt 15 px 600, Tafel 12,5 px 600, Kopfzeile 11 px */
export const HEADING_LEVELS = {
  1: 'text-[calc(1.25rem*var(--at-faktor))] leading-[1.2] font-bold text-at-text',
  2: 'text-[calc(0.9375rem*var(--at-faktor))] leading-[1.25] font-semibold text-at-text',
  3: 'text-at-basis font-semibold text-at-text',
  4: 'at-kopfzeile',
};

/** Code im Text (Vorgabe 4 code-inline): Systemschrift für Code 0,92 em, Innenrand 0 4 px, --at-feld mit 1 px Rand */
export const CODE_INLINE = 'rounded-none border border-at-rand bg-at-feld px-at-l4 font-at-code text-[0.92em] whitespace-nowrap text-at-text';

/** Tastenkappe (A13 .be-kuerzel kbd): mindestens 20 x 20 px, Innenrand 0 5 px, Rand --at-rand-stark, Ecke 4 px, --at-feld */
export const KEYCAP =
  'inline-grid h-[calc(1.25rem*var(--at-faktor))] min-w-[calc(1.25rem*var(--at-faktor))] place-items-center rounded-at-r3 border border-at-rand-stark bg-at-feld px-at-l5 font-at text-at-zahl leading-none text-at-text-2';

/** Kopf einer Tabelle wie das Lineal (G6): 20 px, --at-lineal-grund, Schrift --at-text-3, Linien als Schatten */
export const TABLE_HEAD = 'h-[calc(1.25rem*var(--at-faktor))] bg-at-lineal-grund px-at-l6 text-left font-normal whitespace-nowrap text-at-text-3 shadow-[inset_0_-1px_0_var(--at-rand)]';
/** Zelle: 22 px, Innenrand 0 6 px, Linie unten */
export const TABLE_CELL = 'h-[calc(1.375rem*var(--at-faktor))] px-at-l6 shadow-[inset_0_-1px_0_var(--at-rand)]';
/** Zahl in der Zelle: rechtsbündig, Chakra Petch, kein Umbruch */
export const TABLE_NUMERIC = 'text-right font-at-zahl tabular-nums whitespace-nowrap';

/** Schachbrett der Leinwand (B8): 16 px Felder aus --at-schachbrett-a und -b */
export const CHECKERBOARD = 'bg-[repeating-conic-gradient(var(--at-schachbrett-a)_0_25%,var(--at-schachbrett-b)_0_50%)] bg-size-[16px_16px]';
/** Schachbrett der Ebenenvorschau (C5): 6 px Felder */
export const CHECKERBOARD_SMALL = 'bg-[repeating-conic-gradient(var(--at-schachbrett-a)_0_25%,var(--at-schachbrett-b)_0_50%)] bg-size-[6px_6px]';
