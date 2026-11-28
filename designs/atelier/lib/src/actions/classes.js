// Gemeinsame Klassenlisten der Gruppe actions (Vorgabe A1, A2, A3). Ganze Zeichenketten, damit Tailwind sie findet.
// Lehre 1: keine Liste enthält eine Breite. Volle Breite kommt nur über BLOCK; Bauteile mit festen Maßen
// (Symbolknopf, Schließen) nehmen BLOCK nie.
// Fokus ohne Ring: jede Knopfart trägt Überfahren und Fokus als Flächenwechsel in ihrer Hilfsklasse (styles/base.css).
// Gesperrt reagiert auf nichts (aria-disabled) und nennt seinen Grund als Kurzinfo (helpers/Reason.svelte).

import { TIP_ANCHOR } from '../helpers/classes.js';

/** Gesperrt (F3): Deckkraft 0,45, Zeiger normal, kein Überfahren */
export const DISABLED = 'at-gesperrt';

/** Kern aller Knöpfe: Zeile, mittig, 1 px Rand, kein Umbruch, kein Übergang; Auslöser der Kurzinfo */
export const BUTTON_CORE = `${TIP_ANCHOR} inline-flex shrink-0 items-center justify-center border font-at whitespace-nowrap no-underline cursor-pointer select-none`;

/** Knopfarten in Ruhe, Überfahren und Fokus (Hilfsklassen in styles/base.css) */
export const BUTTON_VARIANTS = {
  // Standard (knopf-w): --at-flaeche, Rand --at-rand-stark, Überfahren --at-hover
  standard: 'at-knopf-standard',
  // Haupt (knopf-w.haupt): Akzentfläche, Schrift --at-auf-akzent 600; höchstens einer je Leiste
  primary: 'at-knopf-haupt',
  // still: ohne Fläche und Rand, Schrift --at-text-2
  quiet: 'at-knopf-still',
  // Gefahr weich: Schrift --at-gefahr auf --at-gefahr-weich, Rand neutral
  danger: 'at-knopf-gefahr',
  // Gefahr voll (G3): --at-gefahr-flaeche, Schrift --at-auf-farbe 600; nur für endgültiges Löschen
  dangerSolid: 'at-knopf-gefahr-voll',
};
/** Standard in klein ist der kleine Knopf be-knopf: --at-flaeche-2, Rand --at-rand */
export const BUTTON_SMALL_STANDARD = 'at-knopf-klein';

/** Gedrückt oder gewählt (.be-knopf.an, .ikon.an): --at-wahl, Schrift 600; Rand bleibt neutral (Abweichung A3) */
export const BUTTON_PRESSED = 'at-knopf-an';
/** Rand des gedrückten Knopfs je Größe: knopf-w --at-rand-stark, be-knopf --at-rand */
export const PRESSED_BORDER = { md: 'border-at-rand-stark', sm: 'border-at-rand' };

/** Höhe, Innenrand, Lücke, Ecke und Schrift je Größe (mit Text) */
export const BUTTON_SIZES = {
  // Knopf knopf-w: 22 px, Innenrand 10 px, Lücke 6 px, Ecke 3 px, Grundschrift 12,5 px
  md: 'h-at-knopf gap-at-l6 rounded-at-r2 px-at-l10 text-at-basis',
  // kleiner Knopf be-knopf: 20 px, Innenrand 8 px, Lücke 5 px, ohne Ecke, 12 px
  sm: 'h-at-klein gap-at-l5 rounded-none px-at-l8 text-at-zahl',
};

/** Symbolknopf (.ikon): durchsichtig, Symbol --at-text-2; klein (be-knopf ikon-nur) mit Fläche und Rand */
export const ICON_VARIANTS = {
  still: 'at-ikon border-transparent',
  klein: 'at-knopf-klein',
  // Schließen am Fenster (G1): Überfahren und Fokus auf --at-gefahr-flaeche
  fensterZu: 'at-ikon-fenster-zu',
};
/** Feste Maße je Ort (A2), nie mit BLOCK */
export const ICON_SIZES = {
  // Dokumentreiter: 18 x 18, Symbol 10 px
  xs: 'size-at-lineal rounded-at-r1 text-at-reiter',
  // Tafelfuß, Dialogkopf: 24 x 22, Symbol 12 px
  md: 'h-at-ikon-h w-at-ikon-b rounded-at-r1 text-at-zahl',
  // Reiterzeile: 22 x 26
  tab: 'h-at-reiterzeile w-at-ikon-h rounded-at-r1 text-at-zahl',
  // Symbolleiste eingeklappter Tafeln: 28 x 26, Symbol 13 px
  bar: 'h-at-reiterzeile w-at-werkzeug-h rounded-at-r1 text-at-zeichen',
  // Korrekturen: 30 x 28, Symbol 13 px
  lg: 'h-at-werkzeug-h w-at-werkzeug-b rounded-at-r1 text-at-zeichen',
  // Fensterknöpfe der Titelleiste (G1): 26 x 20, Symbol 11 px
  fenster: 'h-at-klein w-[calc(1.625rem*var(--at-faktor))] rounded-at-r1 text-at-einheit',
  // kleiner Knopf nur Symbol (be-knopf ikon-nur): 22 x 20, ohne Ecke, 12 px
  klein: 'h-at-klein w-at-klein-symbol rounded-none text-at-zahl',
};

/** Volle Breite, nur für Knöpfe mit Text */
export const BLOCK = 'w-full';

/** Knopfreihe: Knöpfe mit 6 px Lücke, brechen um, wenn das Feld schmal wird */
export const BUTTON_ROW = 'flex flex-wrap items-center gap-at-l6';
/** Knopfgruppe be-gruppe: kleine Knöpfe teilen sich den Rand; bricht mit 2 px Zeilenabstand um */
export const BUTTON_JOINED = 'inline-flex max-w-full flex-wrap gap-y-at-l2 [&>*+*]:border-l-0 [&>*+*>*]:border-l-0';

/** Segment (A3 be-gruppe als Einfachwahl): Teile nebeneinander, Rand geteilt */
export const SEGMENT_TRACK = 'max-w-full flex-wrap gap-y-at-l2 [&>*+*]:border-l-0 [&>*+*>button]:border-l-0';
/** Teil: kleiner Knopf; ungewählt --at-flaeche-2, gewählt --at-wahl mit Schrift 600 */
export const SEGMENT_PART = `${BUTTON_CORE} min-w-max`;
export const SEGMENT_SIZES = {
  // be-knopf: 20 px, Innenrand 8 px, 12 px
  sm: 'h-at-klein gap-at-l5 px-at-l8 text-at-zahl',
  // in Knopfhöhe: 22 px, Innenrand 10 px, Grundschrift
  md: 'h-at-knopf gap-at-l6 px-at-l10 text-at-basis',
};
/** nur Symbol, feste Maße statt Innenrand: 22 x 20 (klein) bzw. 24 x 22 (Ausrichtung, be:68) */
export const SEGMENT_ICON_SIZES = {
  sm: 'h-at-klein w-at-klein-symbol text-at-zahl',
  md: 'h-at-knopf w-at-ikon-b text-at-basis',
};
export const SEGMENT_IDLE = 'at-knopf-klein';
export const SEGMENT_ACTIVE = 'at-knopf-an border-at-rand';

/** Verweis (G5 .at-verweis): Schrift --at-akzent ohne Unterstrich; Überfahren ein neutraler Unterstrich --at-text-3
 *  (kein Strich in Akzentfarbe), Fokus als Fläche --at-hover mit Schrift --at-text; gesperrt reagiert auf nichts */
export const LINK_TONES = {
  akzent: 'text-at-akzent',
  leise: 'text-at-text-2',
  erbt: 'text-inherit',
};
export const LINK_BASE =
  'rounded-at-r1 no-underline decoration-at-text-3 decoration-1 underline-offset-2 [&:hover:not([aria-disabled=true])]:underline focus-visible:bg-at-hover focus-visible:text-at-text focus-visible:no-underline aria-disabled:cursor-default aria-disabled:no-underline';
/** Aktuelle Seite (aria-current): kein Verweis mehr, Schrift --at-text 600 */
export const LINK_CURRENT = 'font-semibold text-at-text';

/** Filter-Chip (C8 .fi-filter): Innenrand 1 px 8 px, --at-flaeche-2, Rand --at-rand, Überfahren --at-hover; gewählt
 *  --at-wahl mit Schrift 600, Rand bleibt neutral (Abweichung C8) */
export const FILTER_CHIP =
  'inline-flex min-h-at-klein shrink-0 items-center gap-at-l4 border border-at-rand px-at-l8 py-px text-at-basis whitespace-nowrap cursor-default select-none';
export const FILTER_CHIP_IDLE = 'at-knopf-klein text-at-text';
export const FILTER_CHIP_ON = 'at-knopf-an';
