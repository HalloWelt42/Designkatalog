// Gemeinsame Klassenlisten der Gruppe overlays (Vorgabe G1, G3, F3, 5.4 und Abschnitt 4). Ganze Zeichenketten.
// Alles flach und ohne Einblenden (1.13); Fokus nie als Ring, sondern als Fläche (FOCUS aus helpers).

import { SURFACE } from '../foundations/classes.js';

/** Ebenen (1.16): Telefonleisten 3, Meldungen 20, Schublade 29/30, Fenster 40/41, schwebende Teile 50 */
export const LAYER = {
  sheetBackdrop: 'z-[29]',
  sheet: 'z-30',
  backdrop: 'z-40',
  window: 'z-[41]',
  floating: 'z-50',
};

/** Abdunkeln (1.8, Festlegung 7.4): Hell rgba(31, 28, 24, 0.45), Dunkel Schwarz 60 % */
export const BACKDROP = 'bg-dr-abdunkeln';

/** Fenster (G1): schwebende Fläche, Spalte aus Kopf und rollendem Inhalt, höchstens 94 % breit und 90 % hoch */
export const WINDOW = `${SURFACE.schwebend} flex max-h-[90%] flex-col overflow-hidden text-dr-text`;
/** Breiten: breit 60rem (Verlauf, Vorlagen), schmal 38rem (Einstellungen), klein 28rem (Rückfrage) */
export const WINDOW_WIDTHS = {
  wide: 'w-[min(60rem,94%)]',
  narrow: 'w-[min(38rem,94%)]',
  small: 'w-[min(28rem,94%)]',
};
/** Fensterkopf: 44 px auf --dr-leiste, Linie unten, Titel 16 px 700, rechts Schließen als Standardknopf mit Wort */
export const WINDOW_HEAD =
  'sticky top-0 z-[2] grid min-h-dr-h3 flex-none grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-b border-dr-rand bg-dr-leiste pr-2 pl-4';
export const WINDOW_TITLE = 'min-w-0 text-dr-gross font-bold dr-umbruch';
/** Fensterinhalt: Seitengrund mit Tafeln darauf, 16 px Innenrand und Lücke, rollt */
export const WINDOW_BODY = 'relative grid min-h-0 flex-[1_1_auto] content-start gap-4 overflow-auto bg-dr-hg p-4';

/** Schublade (5.4): von unten (Telefon, Tafel mit Griff) oder von links (Tablet, Seitenleiste) */
export const DRAWER = {
  bottom:
    'inset-x-0 bottom-0 flex max-h-[92%] flex-col rounded-t-dr-r3 border-t border-dr-rand bg-dr-flaeche pb-[env(safe-area-inset-bottom)] shadow-dr-schwebend',
  left: 'inset-y-0 left-0 flex w-[16.5rem] max-w-[calc(100%-3rem)] flex-col border-r border-dr-rand bg-dr-bereich shadow-dr-schwebend',
};
/** Griff der Tafel von unten: 36 x 4 px, --dr-rand-stark, mittig, 6 px Abstand */
export const DRAWER_GRIP = 'mx-auto my-1.5 h-1 w-9 flex-none rounded-[2px] bg-dr-rand-stark';
/** Kopf der Schublade: Titel und Schließen; unten 52 px wie der Telefonkopf, links 44 px */
export const DRAWER_HEAD = {
  bottom: 'grid min-h-[3.25rem] flex-none grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-b border-dr-rand pr-2 pl-4',
  left: 'grid min-h-dr-h3 flex-none grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-b border-dr-rand pr-2 pl-3',
};
export const DRAWER_BODY = 'relative grid min-h-0 flex-[1_1_auto] content-start gap-3 overflow-auto p-3';

/** Menü (Abschnitt 4: nav-dropdown, menu): schwebende Tafel mit 4 px Innenrand */
export const MENU_PANEL = `${SURFACE.schwebend} grid w-max min-w-[14rem] max-w-[min(20rem,calc(100vw-1rem))] gap-0.5 p-1`;
/** Schwebende Lage des Menüs: fest zum Fenster in der obersten Ebene (popover), Lage setzt keepInViewport;
    hebt die Vorgaben des Browsers für popover auf (Rand, Mitte, Farbe); höchstens fensterhoch, rollt dann */
export const MENU_PANEL_FLOATING = 'fixed inset-auto m-0 max-h-[calc(100dvh-1rem)] overflow-y-auto text-dr-text';
/** Menüeintrag: Symbol 1,5rem, Wort, Kürzel rechts; Hover --dr-flaeche-2, Fokus weicher Akzent */
export const MENU_ENTRY =
  'grid w-full grid-cols-[1.5rem_minmax(0,1fr)_auto] items-center gap-2 rounded-dr-r2 border-0 bg-transparent px-2 text-left font-medium cursor-pointer select-none aria-disabled:cursor-default aria-disabled:opacity-50';
/** Höhe und Schrift der Einträge je Größe des Menüs: 36 px, groß (Telefon) 44 px mit Grundschrift */
export const MENU_ENTRY_SIZES = {
  sm: 'min-h-dr-h2 text-dr-klein',
  md: 'min-h-dr-h2 text-dr-klein',
  lg: 'min-h-dr-h3 text-dr-gross',
};
export const MENU_ENTRY_TONES = {
  normal: 'text-dr-text not-aria-disabled:hover:bg-dr-flaeche-2 dr-fokus',
  // gefährlicher Eintrag in --dr-gefahr, Fokus auf weichem Rot
  danger: 'text-dr-gefahr not-aria-disabled:hover:bg-dr-gefahr-weich focus-visible:bg-dr-gefahr-fokus',
};
/** Kürzel rechts in Chakra Petch, --dr-text-3 */
export const MENU_SHORTCUT = 'dr-zahl text-dr-marke whitespace-nowrap text-dr-text-3';
/** Trenner: 1 px --dr-rand */
export const MENU_SEPARATOR = 'mx-1 my-1 h-px border-0 bg-dr-rand';
/** Überschrift einer Gruppe im Menü */
export const MENU_HEADING = 'dr-etikett px-2 pt-1.5 pb-0.5';

/** Kurzinfo (Abschnitt 4, tooltip): Grund --dr-text, Schrift --dr-hg, 13 px, 4 px 8 px, Ecke 4 px, höchstens 20rem */
export const TOOLTIP =
  'w-max max-w-[min(20rem,calc(100vw-1rem))] rounded-dr-r2 bg-dr-text px-2 py-1 text-dr-marke font-medium text-dr-hg';

/** Infofenster (popover): schwebende Tafel, 20rem breit, Titel als Etikett, Inhalt klein */
export const POPOVER = `${SURFACE.schwebend} grid w-[20rem] max-w-[calc(100vw-1rem)] gap-2 p-3`;

/** Löschbestätigung (F3): Tafel mit neutralem Rand auf weichem Gefahrgrund (kein farbiger Rahmen) */
export const DANGER_PANEL = 'grid gap-3 rounded-dr-r3 border border-dr-rand bg-dr-gefahr-weich p-4 text-dr-text';
/** Liste der betroffenen Objekte mit Pfad: Aufzählung, rollt ab 144 px */
export const DANGER_LIST = 'relative m-0 grid max-h-36 list-disc content-start gap-1 overflow-auto pl-5 text-dr-klein';
