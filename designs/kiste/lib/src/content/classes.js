// Gemeinsame Klassenlisten der Gruppe content (Vorgabe 1.6, 1.7, A6, C15 und Abschnitt 4). Ganze Zeichenketten,
// damit Tailwind sie findet. Titel in Fraunces mit Achsen, Beschriftungen in Mono Großbuchstaben, Lesetext luftig.

/** Überschriften h1 bis h6 (1.6, 1.7): Titelschrift 400, -0,01em, Zeilenhöhe 1,15; h5 und h6 in der Textschrift 600 */
export const HEADING_LEVELS = {
  1: 'ki-titelschrift text-ki-titel font-normal leading-[1.15]',
  2: 'ki-titelschrift text-ki-titel-2 font-medium leading-[1.15]',
  3: 'ki-titelschrift text-ki-titel-3 font-normal leading-[1.15]',
  4: 'ki-titelschrift text-ki-gross font-semibold leading-[1.15]',
  5: 'font-ki-text text-ki-grund font-semibold leading-tight',
  6: 'font-ki-text text-ki-klein font-semibold leading-tight text-ki-tinte-weich',
};

/** Schauüberschrift (Abschnitt 4): Titelschrift 400, Zeilenhöhe 1,05, -0,02em; Stufen 1 bis 4 (56, 48, 40, 34 px) */
export const DISPLAY_SIZES = {
  1: 'text-[3.5rem]',
  2: 'text-[3rem]',
  3: 'text-[2.5rem]',
  4: 'text-[2.125rem]',
};
export const DISPLAY_BASE = 'ki-titelschrift font-normal leading-[1.05] tracking-[-0.02em] text-ki-tinte ki-umbruch';

/** Überzeile (Abschnitt 4): Mono winzig Großbuchstaben, gesperrt 0,12em */
export const EYEBROW_TONES = { leise: 'text-ki-tinte-leise', messing: 'text-ki-messing-schrift font-semibold' };

/** Lesetext der Hilfe (A6 .z-hilfetext): 1,0625em, Zeilenhöhe 1,6, Blöcke mit 0,75em Abstand, Listen mit Einzug */
export const PROSE =
  'grid gap-[0.75em] text-[1.0625em] leading-[1.6] text-ki-tinte max-w-[68ch] [&_h2]:mt-[0.5em] [&_h2]:font-ki-titel [&_h2]:text-[1.15em] [&_h2]:font-semibold [&_h3]:font-ki-titel [&_h3]:text-[1.05em] [&_h3]:font-semibold [&_ul]:m-0 [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-[0.35em] [&_ul]:ps-[1.4em] [&_ol]:m-0 [&_ol]:grid [&_ol]:list-decimal [&_ol]:gap-[0.35em] [&_ol]:ps-[1.4em] [&_strong]:font-semibold [&_code]:font-ki-code [&_code]:text-[0.9em] [&_a]:font-semibold [&_a]:text-ki-messing-schrift [&_a]:underline [&_table]:w-full [&_table]:border-collapse [&_table]:text-[0.95em] [&_th]:border-b [&_th]:border-ki-papier-linie [&_th]:px-[0.5em] [&_th]:py-[0.35em] [&_th]:text-start [&_th]:align-top [&_th]:font-semibold [&_th]:text-ki-tinte-weich [&_td]:border-b [&_td]:border-ki-papier-linie [&_td]:px-[0.5em] [&_td]:py-[0.35em] [&_td]:align-top [&_td]:ki-umbruch';

/** Tabelle (C15 .r-tabelle): Kopf Mono winzig 500 Großbuchstaben auf Papier, Zellen 8/12, Linie unten */
export const TABLE = 'w-full border-collapse text-ki-grund';
export const TABLE_HEAD_CELL =
  'border-b border-ki-papier-linie bg-ki-papier align-middle font-ki-code text-ki-winzig font-medium tracking-[0.1em] uppercase whitespace-nowrap text-ki-tinte-leise';
export const TABLE_STICKY = 'sticky top-0 z-[1]';
export const TABLE_CELL = 'border-b border-ki-papier-linie px-3 py-2 align-middle';
export const TABLE_DENSE_CELL = 'border-b border-ki-papier-linie px-2 py-1 align-middle text-ki-klein';
export const TABLE_NUMERIC = 'text-end ki-zahl whitespace-nowrap';
/** Rollfeld der Tabelle: ist sie zu breit, rollt nur ihr Feld */
export const TABLE_FIELD = 'min-w-0 overflow-x-auto';

/** Codeblock (Abschnitt 4 .s-code): Mono 14 px, Zeilenhöhe 1,6, Papier tief, Ecke 4 */
export const CODE_BLOCK = 'm-0 rounded-ki-2 bg-ki-papier-tief p-4 font-ki-code text-[0.875rem] leading-[1.6] text-ki-tinte';
/** Code im Text (A6): Mono 0,9em */
export const CODE_INLINE = 'rounded-ki-1 bg-ki-papier-tief px-[0.3em] py-[0.05em] font-ki-code text-[0.9em]';
/** Taste (Abschnitt 4): Mono 0,8em 600, Papier tief, Ecke 2, ohne Rand */
export const KBD = 'inline-block rounded-ki-1 bg-ki-papier-tief px-[0.45em] py-[0.05em] font-ki-code text-[0.8em] font-semibold whitespace-nowrap text-ki-tinte';
