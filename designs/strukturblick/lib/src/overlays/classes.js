// Gemeinsame Klassenlisten der Gruppe overlays (Vorgabe H1 bis H3, C4, D4, I4, Abschnitt 4 drawer/popover).
// Ganze Zeichenketten, damit Tailwind sie findet. Keine Liste enthält eine Breite (Lehre 1); Fensterbreiten
// stehen am jeweiligen Bauteil, weil die Vorgabe sie je Art fest nennt.
//
// Lage: fixed über dem Fenster oder, mit preview, absolute im nächsten positionierten Vorfahren
// (Musterflächen, Telefonbildschirm). Prozentmaße gelten in beiden Fällen, darum calc(100% - ...) statt 100vw.

/** Ebenen (1.20): Abdunkeln 24, Fenster 25, Telefon 5 und 6, Menü und Kurzinfo 60 */
export const LAYER = {
  backdrop: 'z-24',
  window: 'z-25',
  phoneBackdrop: 'z-5',
  phoneSheet: 'z-6',
  floating: 'z-60',
};

/** Abdunkeln: Seitenfarbe 72 % (Blatt, Dialog, Schublade), Filter (Palette), Schwarz 42 % (Telefon) */
export const BACKDROP = {
  page: 'bg-(--sb-abdunkeln)',
  filter: 'backdrop-brightness-55 backdrop-saturate-70',
  phone: 'bg-black/42',
};

/** Fenster: erhaben schwebend in der Panelfarbe */
export const WINDOW = 'flex flex-col bg-sb-panel sb-schwebend';
/** Kopf und Fuß eines Fensters: Zweitfläche mit Verlauf, Haarlinie zum Inhalt */
export const WINDOW_HEAD = 'flex flex-none flex-wrap items-center gap-x-3 gap-y-2 bg-sb-panel-2 px-4 py-3 sb-verlauf sb-linie-unten';
export const WINDOW_FOOT = 'flex flex-none flex-wrap items-center gap-x-3 gap-y-2 bg-sb-panel-2 px-4 py-3 sb-verlauf sb-linie-oben';
/** Inhalt rollt, die Seite nie */
export const WINDOW_BODY = 'min-h-0 flex-1 overflow-auto px-4 pt-3 pb-4';
export const WINDOW_TITLE = 'm-0 text-sb-titel font-semibold';
export const WINDOW_SUBTITLE = 'm-0 text-sb-klein text-sb-text-2';

/** Schublade: Fläche wie der Inspektor (B12), schwebend über dem Inhalt */
export const DRAWER_PANEL = 'flex flex-col bg-sb-leiste sb-schwebend';

/** Menü (H2, .km-menue): schwebende Karte mit 4 px Innenrand */
export const MENU_FLOATING = 'flex flex-col bg-sb-panel p-1 sb-schwebend min-w-60 max-w-[min(22.5rem,calc(100vw-1rem))]';
/** Aufklappliste am Knopf (App SpaltenMenue): Zweitfläche, ruhiger Schatten, rollt ab 320 px */
export const MENU_LIST = 'flex flex-col overflow-y-auto bg-sb-panel-2 p-1 sb-erhaben min-w-[13.75rem] max-h-80';

/** Menüpunkt: Zeilenhöhe, Akzentsymbol; Hover, Fokus und offenes Untermenü im weichen Akzent */
export const MENU_ENTRY =
  'flex min-h-(--sb-zeile) items-center gap-2 border-0 bg-transparent px-2 text-left text-sb-text-1 no-underline cursor-pointer outline-0 focus-visible:bg-sb-akzent-weich aria-disabled:cursor-default aria-disabled:text-sb-text-3';
export const MENU_ENTRY_HOVER = {
  floating: 'not-aria-disabled:hover:bg-sb-akzent-weich',
  list: 'not-aria-disabled:hover:bg-sb-wechsel',
};
export const MENU_ENTRY_OPEN = 'bg-sb-akzent-weich';
export const MENU_ENTRY_DANGER = 'not-aria-disabled:text-sb-fehler';
export const MENU_ICON = 'w-[1.6em] shrink-0 text-center';
export const MENU_TITLE = 'm-0 truncate px-2 pt-1 pb-2 sb-etikett';
export const MENU_SEPARATOR = 'mx-2 my-1 h-px shrink-0 bg-sb-rand-1';

/** Kurzinfo (H3, .tb-tipp): erhaben schwebend, 4 px 8 px, Etikettgröße */
export const TOOLTIP = 'bg-sb-panel px-2 py-1 text-sb-marke text-sb-text-2 sb-schwebend whitespace-nowrap';
