// Gemeinsame Klassenlisten der Gruppe window (Vorgabe B2, B6, B12, G1, G2, G3). Ganze Zeichenketten, damit Tailwind
// sie findet. Linien als 1 px Schatten, Wahl nur über Fläche und Schrift, Fokus als Flächenwechsel.

/** Zeichen der App (B2 .logo i): 18 x 18, Ecke 4 px, Verlauf --at-koralle zu --at-violett, Symbol weiß */
export const APP_SIGN =
  'grid size-at-lineal flex-none place-items-center rounded-at-r3 bg-linear-135 from-at-koralle to-at-violett text-at-reiter text-at-auf-farbe';

/** Fensterrahmen (G1 .at-fenster): Titelleiste 28 px über dem Inhalt, Rand --at-rand, Ecke oben 4 px */
export const WINDOW_FRAME = 'grid min-h-0 grid-rows-[auto_minmax(0,1fr)] overflow-hidden border border-at-rand bg-at-grund text-at-basis leading-[1.3] text-at-text';
export const WINDOW_TITLEBAR =
  'grid min-h-[calc(1.75rem*var(--at-faktor))] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-at-l8 bg-at-leiste px-at-l8 text-at-zahl shadow-[0_1px_0_var(--at-rand)] select-none';

/** Menüleiste (B2 .wb-menue): 30 px --at-leiste, Linie unten, über der Optionsleiste (z 30); bricht bei großer Schrift um */
export const MENUBAR =
  'relative z-30 flex min-h-at-menue min-w-0 flex-wrap items-center gap-x-at-l2 gap-y-at-l2 bg-at-leiste px-at-l8 py-at-l3 text-at-basis leading-[1.3] text-at-text shadow-[0_1px_0_var(--at-rand)]';
/** Menüpunkt 24 px, Innenrand 8 px, Ecke 3 px; Überfahren, Fokus und offen --at-hover */
export const MENUBAR_ITEM =
  'at-fokus inline-flex h-at-zeile cursor-pointer items-center rounded-at-r2 border-0 bg-transparent px-at-l8 whitespace-nowrap hover:bg-at-hover aria-expanded:bg-at-hover';
/** Zeichen und Name der App als Verweis ohne Unterstreichung (B2 .logo) */
export const MENUBAR_LOGO =
  'at-fokus mr-at-l8 inline-flex items-center gap-at-l6 rounded-at-r2 px-at-l2 font-at-zahl text-at-zeichen font-semibold whitespace-nowrap text-at-text no-underline';

/** Dokumentreiter (B6 .dok-reiter): Zeile 26 px --at-leiste, Reiter 24 px; Überlauf rollt waagrecht */
export const DOC_ROW = {
  top: 'flex min-h-at-reiterzeile min-w-0 items-end gap-px overflow-x-auto overflow-y-hidden bg-at-leiste pl-at-l4 shadow-[inset_0_-1px_0_var(--at-rand)] [scrollbar-width:thin]',
  bottom: 'flex min-h-at-reiterzeile min-w-0 items-start gap-px overflow-x-auto overflow-y-hidden bg-at-leiste pl-at-l4 shadow-[inset_0_1px_0_var(--at-rand)] [scrollbar-width:thin]',
};
export const DOC_TAB = {
  top: 'group/reiter relative inline-flex h-at-reiter max-w-[calc(32.5rem*var(--at-faktor))] min-w-0 flex-none items-center gap-at-l8 rounded-t-at-r2 border border-b-0 pr-at-l6 pl-at-l10 whitespace-nowrap',
  bottom: 'group/reiter relative inline-flex h-at-reiter max-w-[calc(32.5rem*var(--at-faktor))] min-w-0 flex-none items-center gap-at-l8 rounded-b-at-r2 border border-t-0 pr-at-l6 pl-at-l10 whitespace-nowrap',
};
/** aktiver Reiter: Fläche der Arbeitsfläche, neutrale Linie --at-rand (zulässig, B6); hintere durchsichtig in --at-text-3 */
export const DOC_TAB_ACTIVE = 'border-at-rand bg-at-grund text-at-text';
export const DOC_TAB_IDLE =
  'border-transparent bg-transparent text-at-text-3 hover:bg-[color-mix(in_srgb,var(--at-grund)_50%,transparent)] hover:text-at-text-2';
/** Name im Reiter: Knopf ohne eigene Gestalt, Fokus als Fläche am ganzen Reiter */
export const DOC_TAB_LABEL = 'inline-flex min-w-0 cursor-pointer items-center gap-at-l4 border-0 bg-transparent p-0 text-inherit outline-none';
/** geändert: Punkt in --at-akzent statt Schließen (Code-Editor) */
export const DOC_MODIFIED = 'size-at-punkt flex-none rounded-full bg-at-akzent';

/** Statuszeile (B12 .wb-status): 24 px --at-leiste, Linie oben, 11,5 px --at-text-2, Teile mit Linie rechts;
    passt es auch ohne Nebensachen nicht (große Schrift), bricht sie um (data-umbruch), statt abzuschneiden */
export const STATUSBAR =
  'flex h-at-status min-w-0 items-stretch overflow-hidden data-umbruch:h-auto data-umbruch:flex-wrap bg-at-leiste text-at-status whitespace-nowrap text-at-text-2 shadow-[0_-1px_0_var(--at-rand)]';
export const STATUS_ITEM = 'inline-flex h-full min-h-at-status flex-none items-center gap-at-l6 border-r border-at-rand px-at-l10';
/** rechte Gruppe (Verbindungen): Linie links; an den rechten Rand schiebt sie der Meldungsbereich davor */
export const STATUS_END = 'flex flex-none items-stretch border-l border-at-rand [&>*:last-child]:border-r-0';
/** Zahl in der Statuszeile: Chakra Petch 11,5 px in --at-text */
export const STATUS_VALUE = 'font-at-zahl text-at-status tabular-nums text-at-text';
export const STATUS_TONES = {
  normal: '',
  hinweis: 'text-at-info',
  lauf: 'text-at-flieder',
  warn: 'text-at-warn',
  gefahr: 'text-at-gefahr',
};
/** Symbol der Meldung je Ton: normal ohne Symbol, Hinweis Kreis mit i, Warnung Dreieck, Fehler Kreis mit Ausrufezeichen */
export const STATUS_MESSAGE_ICONS = {
  normal: '',
  hinweis: 'circle-info',
  warn: 'triangle-exclamation',
  gefahr: 'circle-exclamation',
};

/** Teiler (G2 .at-teiler): 5 px Griff, Linie 1 px --at-rand in der Mitte, Überfahren und Ziehen --at-rand-stark */
export const SPLITTER = {
  vertical:
    "relative z-2 -mx-[2px] w-[5px] flex-none cursor-col-resize self-stretch outline-none before:absolute before:inset-y-0 before:left-[2px] before:w-px before:bg-at-rand before:content-[''] hover:before:bg-at-rand-stark data-zieht:before:bg-at-rand-stark focus-visible:bg-at-hover focus-visible:before:bg-at-rand-stark",
  horizontal:
    "relative z-2 -my-[2px] h-[5px] flex-none cursor-row-resize outline-none before:absolute before:inset-x-0 before:top-[2px] before:h-px before:bg-at-rand before:content-[''] hover:before:bg-at-rand-stark data-zieht:before:bg-at-rand-stark focus-visible:bg-at-hover focus-visible:before:bg-at-rand-stark",
};

/** Rückfrage am Fenster (G3): oben an der Fläche hängender Kasten 420 px, Fläche, Linie, Schatten der Menüs */
export const SHEET =
  'absolute top-0 left-1/2 flex w-[min(calc(26.25rem*var(--at-faktor)),100%)] -translate-x-1/2 flex-col rounded-b-at-r2 border border-t-0 border-at-rand bg-at-flaeche text-at-basis leading-[1.3] text-at-text shadow-at-menue';

/** Befehlssuche (G3): Kasten 560 px oben mittig (64 px), Suchfeld 28 px, Treffer wie Menüzeilen */
export const PALETTE =
  'absolute top-[calc(4rem*var(--at-faktor))] left-1/2 flex max-h-[calc(100%-5rem)] w-[min(calc(35rem*var(--at-faktor)),calc(100%-1rem))] -translate-x-1/2 flex-col overflow-hidden rounded-at-r2 border border-at-rand bg-at-flaeche text-at-basis leading-[1.3] text-at-text shadow-at-menue';
export const PALETTE_ROW =
  'grid cursor-default grid-cols-[calc(1.125rem*var(--at-faktor))_minmax(0,1fr)_auto] items-center gap-x-at-l8 px-at-l12 py-at-l4 whitespace-nowrap select-none';

/** Spalte der Bereiche und Orte in Einstellungsfenster und Dateidialog (G3): 180 px, Grund --at-feld, Linie rechts */
export const WINDOW_SIDE = 'flex min-h-0 min-w-0 flex-col overflow-y-auto bg-at-feld shadow-[1px_0_0_var(--at-rand)]';
export const WINDOW_SPLIT = 'grid min-h-0 grid-cols-[calc(11.25rem*var(--at-faktor))_minmax(0,1fr)]';
