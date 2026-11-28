// Gemeinsame Klassenlisten der Gruppe actions (Vorgabe A2, A4). Ganze Zeichenketten, damit Tailwind sie findet.
// Lehre 1: keine Liste enthält eine Breite. Volle Breite kommt nur über BLOCK; Bauteile mit festen Maßen
// (Symbolknopf, Schließen) nehmen BLOCK nie.
// Gesperrt reagiert nicht auf Hover und Drücken (Festlegung des Nutzers): Hover steht hinter not-disabled,
// Drücken in sb-druck, Verweise sperren über aria-disabled ohne Zeiger.

import { FOCUS_RING, FOCUS_RING_INSET } from '../helpers/classes.js';

export { FOCUS_RING, FOCUS_RING_INSET };

/** Gesperrt: Deckkraft 0,45, Zeiger normal */
export const DISABLED =
  'disabled:cursor-default disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:cursor-default aria-disabled:opacity-45';

/** Gemeinsamer Aufbau aller Knöpfe: Zeile, Ecke 3 px, Schrift 500 */
export const BUTTON_BASE =
  'relative inline-flex shrink-0 items-center gap-2 rounded-sb-knopf border-0 font-sb font-medium whitespace-nowrap no-underline cursor-pointer select-none sb-uebergang';

/** Flächen der Knopfarten in Ruhe, Hover und Drücken */
export const BUTTON_VARIANTS = {
  // Standard: Zweitfläche erhaben, Hover Panel, Drücken eingelassen
  standard: 'bg-sb-panel-2 sb-verlauf sb-knopf-schatten text-sb-text-1 not-disabled:hover:bg-sb-panel sb-druck',
  // Primär: Akzentfläche mit Lichthof, Drücken nur 1 px tiefer (Vorgabe A2, Abschnitt 7.5)
  primary: 'bg-sb-akzent-flaeche sb-verlauf sb-knopf-primaer-schatten text-sb-auf-akzent sb-druck-flach',
  // Gefahr: Fehlerfläche erhaben ohne Lichthof, Hover heller, Drücken eingelassen (Ergänzung, endgültige Aktionen)
  danger: 'bg-sb-fehler-flaeche sb-verlauf sb-knopf-schatten text-sb-auf-akzent not-disabled:hover:brightness-110 sb-druck',
  // Still: ohne Fläche, Hover weicher Akzent
  quiet: 'bg-transparent text-sb-text-1 not-disabled:hover:bg-sb-akzent-weich sb-druck-flach',
};

/** Gedrückt bleibend (Umschaltknopf, Symbolknopf mit pressed): eingelassen, Schrift im Akzent */
export const BUTTON_PRESSED = 'bg-sb-panel-2 sb-gedrueckt sb-druck-flach';

/** Höhe, Innenrand und Schrift je Größe (mit Text) */
export const BUTTON_SIZES = {
  // knapp, in Tabellen- und Baumzeilen: Zeile minus 6 px
  sm: 'min-h-[calc(var(--sb-zeile)-0.375rem)] px-2 text-sb-klein',
  // Standard: --sb-knopf-hoehe (34/38/42 px je Schriftstufe)
  md: 'min-h-(--sb-knopf-hoehe) px-3 text-sb-klein',
  // Telefon: 48 px, Grundschrift
  lg: 'min-h-12 px-4 text-sb-gross',
};

/** Feste quadratische Maße für Symbolknöpfe und Schließen (nie mit BLOCK) */
export const ICON_BUTTON_SIZES = {
  // im Feld oder Spaltenkopf: Knopfhöhe minus 12 px
  xs: 'size-[calc(var(--sb-knopf-hoehe)-0.75rem)] text-sb-marke',
  // knapp: Zeile minus 6 px
  sm: 'size-[calc(var(--sb-zeile)-0.375rem)] text-sb-klein',
  // Standard: Knopfhöhe
  md: 'size-(--sb-knopf-hoehe) text-sb-klein',
  // Telefon: 44 px Tippfläche
  lg: 'size-11 text-sb-gross',
};

/** Kleiner Symbolknopf in Bändern (Hinweis, Ankündigung): auf Tippgeräten groß wie lg, 44 px */
export const ICON_BUTTON_TOUCH = 'pointer-coarse:size-11 pointer-coarse:text-sb-gross';

/** Symbolknopf: Inhalt mittig, kein Innenrand */
export const ICON_BUTTON_BASE = 'justify-center p-0';

/** Schließen im Reiter oder Chip: füllt die Höhe des Trägers, ohne eigene Fläche */
export const CLOSE_INLINE =
  'inline-flex shrink-0 items-center justify-center self-stretch border-0 bg-transparent px-2 text-sb-text-2 cursor-pointer not-disabled:hover:bg-sb-wechsel not-disabled:hover:text-sb-text-1';

/** Volle Breite, nur für Knöpfe mit Text */
export const BLOCK = 'w-full justify-center';

/** Knopfreihe (.knopf-reihe): umbrechend mit 8 px Abstand */
export const BUTTON_ROW = 'flex flex-wrap items-center gap-2';

/** Segmentwahl (A4): eingelassene Schiene, gewählter Teil erhaben mit Akzentschrift und Schein */
export const SEGMENT_TRACK = 'inline-flex max-w-full gap-0.5 rounded-sb-knopf bg-sb-mulde p-[3px] sb-mulde';
export const SEGMENT_PART =
  'inline-flex items-center justify-center gap-2 rounded-sb-teil border-0 px-3 font-sb font-medium whitespace-nowrap cursor-pointer select-none';
export const SEGMENT_SIZES = {
  // Standard: Knopfhöhe minus 6 px
  // auf Tippgeräten reicht die Trefferfläche unsichtbar auf 44 px, die Teile bleiben gleich hoch
  md: "relative min-h-[calc(var(--sb-knopf-hoehe)-0.375rem)] text-sb-klein after:absolute after:inset-x-0 after:inset-y-0 after:content-[''] pointer-coarse:after:-inset-y-1.5",
  // Telefon: 40 px sichtbar, Teile teilen sich die Breite; die Trefferfläche reicht unsichtbar auf 44 px
  lg: "relative min-h-10 flex-1 text-sb-klein after:absolute after:inset-x-0 after:-inset-y-0.5 after:content-['']",
};
export const SEGMENT_IDLE = 'bg-transparent text-sb-text-2 not-disabled:hover:text-sb-text-1';
export const SEGMENT_ACTIVE = 'bg-sb-panel sb-segment-aktiv text-sb-akzent sb-schein-text';
