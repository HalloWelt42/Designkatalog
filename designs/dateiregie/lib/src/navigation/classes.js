// Gemeinsame Klassenlisten der Gruppe navigation (Vorgabe B2 bis B6, 5.3). Ganze Zeichenketten, damit Tailwind sie findet.
// Fokus ohne Ring: Einträge und Schritte zeigen den Tastaturfokus als Fläche (FOCUS aus helpers).
// Gewählt und aktuell nur über Fläche und Schrift (weicher Akzent, Akzent 600), nie über Rahmen oder Unterstrich.

/** Kopfleiste (B2): 44 px, --dr-leiste, Linie unten; Containerabfrage kopf schaltet die Wörter aus */
export const NAVBAR =
  '@container/kopf flex min-h-dr-h3 min-w-0 items-center gap-2 border-b border-dr-rand bg-dr-leiste px-3';
/** Marke im Kopf: Zeichen 36 x 36 und Name 700, schiebt den Rest nach rechts */
export const NAVBAR_BRAND = 'mr-auto flex min-w-0 items-center gap-2 text-dr-gross font-bold';
/** Vorgabe-Zeichen, wenn kein eigenes Bild kommt: Akzentquadrat mit Ordnersymbol, feste Maße */
export const NAVBAR_MARK = 'grid size-dr-h2 flex-none place-items-center rounded-dr-r2 bg-dr-akzent text-dr-auf-akzent';
/** Werkzeugknöpfe: gleich breite Spalten mit mindestens 120 px, unter 44rem Kopfbreite 36 x 36 nur mit Symbol */
export const NAVBAR_TOOLS =
  'grid grid-flow-col auto-cols-[minmax(7.5rem,auto)] gap-1 @max-[44rem]/kopf:auto-cols-[var(--dr-h2)]';

/** Eintrag (.eintrag, B5): Symbol 1,5rem, Name, rechts ein Zusatz; 36 px, Einrückung je Ebene 0,85rem */
export const NAV_ITEM =
  'relative grid w-full items-center gap-2 rounded-dr-r2 border-0 pr-2 pl-[calc(var(--dr-a2)+var(--dr-ebene,0)*0.85rem)] text-left text-dr-text no-underline cursor-pointer select-none';
/** Spalten mit und ohne Symbol */
export const NAV_ITEM_COLS = {
  icon: 'grid-cols-[1.5rem_minmax(0,1fr)_auto]',
  plain: 'grid-cols-[minmax(0,1fr)_auto]',
};
/** Höhe: 36 px (Seitenleiste), 44 px (Telefon, Fensterliste); wrap lässt lange Einträge umbrechen */
export const NAV_ITEM_SIZES = {
  md: 'h-dr-h2',
  lg: 'h-dr-h3',
  wrap: 'min-h-dr-h2 py-1.5',
};
/** Ruhe: durchsichtig, 500, Hover --dr-flaeche-2, Fokus weicher Akzent */
export const NAV_ITEM_IDLE = 'bg-transparent font-medium not-disabled:hover:bg-dr-flaeche-2 dr-fokus';
/** aktuell (aria-current): weicher Akzent, Schrift Akzent 600, bleibt auch gesperrt voll deckend */
export const NAV_ITEM_CURRENT = 'bg-dr-akzent-weich font-semibold text-dr-akzent dr-fokus-gewaehlt';
/** gesperrt: Deckkraft 0,5, kein Hover */
export const NAV_ITEM_DISABLED = 'cursor-default opacity-50 aria-disabled:pointer-events-none';

/** Ablaufschritt (.schritt, B6): Nummer 32 x 32, zwei Zeilen Text, 44 px (im Band 36 px) */
export const STEP =
  'grid w-full grid-cols-[2rem_minmax(0,1fr)] items-center gap-2 rounded-dr-r2 border-0 px-2 text-left text-dr-text cursor-pointer select-none disabled:cursor-default';
/** gesperrt: Deckkraft 0,5; der aktuelle Schritt bleibt voll deckend */
export const STEP_DISABLED = 'opacity-50';
export const STEP_SIZES = {
  md: 'h-dr-h3 group-data-band/seite:h-dr-h2',
  sm: 'h-dr-h2',
};
export const STEP_IDLE = 'bg-transparent not-disabled:hover:bg-dr-flaeche-2 dr-fokus';
export const STEP_CURRENT = 'bg-dr-akzent-weich dr-fokus-gewaehlt';
/** Schrittnummer in Chakra Petch */
export const STEP_NUMBER =
  'dr-zahl grid size-8 place-items-center rounded-dr-r2 border text-dr-klein';
export const STEP_NUMBER_IDLE = 'border-dr-rand bg-dr-flaeche text-dr-text';
export const STEP_NUMBER_CURRENT = 'border-transparent bg-dr-akzent text-dr-auf-akzent';
/** Schritttext: Name 14 px 600, darunter Stand mit Leuchte 13 px 500 */
export const STEP_TEXT = 'grid min-w-0 gap-px';
export const STEP_NAME = 'truncate text-dr-klein font-semibold';
export const STEP_STATE = 'min-w-0 truncate text-dr-marke font-medium text-dr-text-2';

/** Seitenleiste (B3): --dr-bereich, Linie rechts, Abschnitte mit 16 px Abstand; als Band oben Abschnitte nebeneinander */
export const SIDEBAR = 'group/seite relative grid min-h-0 content-start overflow-auto bg-dr-bereich';
export const SIDEBAR_LAYOUT = {
  column: 'gap-4 border-r border-dr-rand p-3',
  band: 'grid-cols-[repeat(auto-fit,minmax(min(13rem,100%),1fr))] gap-3 border-b border-dr-rand px-3 py-2',
};
/** Abschnitt der Seitenleiste: Etikett mit 8 px Einzug, darin 4 px Abstand */
export const SIDEBAR_SECTION = 'grid min-w-0 content-start gap-1';
export const SIDEBAR_LABEL = 'dr-etikett px-2 pb-1';

/** Stammordner-Karte (.stamm, B4) */
export const ROOT_CARD =
  'grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-2 gap-y-1 rounded-dr-r3 border border-dr-rand bg-dr-flaeche p-3';

/** Unterordnerliste: 2 px Abstand, rollt ab 15rem, im Band ab 5rem */
export const SUBFOLDERS = 'relative grid max-h-60 gap-0.5 overflow-auto group-data-band/seite:max-h-20';

/** Pfad waagrecht: Teile als kleine stille Knöpfe, dazwischen fa-chevron-right in --dr-text-3 */
export const CRUMB_LIST = 'm-0 flex min-w-0 list-none flex-wrap items-center gap-x-1 gap-y-0.5 p-0';
export const CRUMB_SEPARATOR = 'text-[0.625rem] text-dr-text-3';
export const CRUMB_CURRENT =
  'inline-flex h-dr-h1 max-w-full items-center gap-2 px-2 text-dr-marke font-semibold text-dr-akzent';

/** Telefonkopf (5.3): 52 px, klebt oben */
/** Im Kopf bleibt die große Stufe der Höhenleiter fest 44 px (bei grobem Zeiger und großer Schrift), seine Knöpfe nehmen sie */
export const PHONE_HEADER =
  'sticky top-0 z-[3] flex min-h-[3.25rem] items-center gap-2 border-b border-dr-rand bg-dr-leiste px-3 [--dr-h3:44px]';
/** Untere Leiste (5.3): 64 px plus sichere Zone, vier gleich breite Ziele, Abstand 8 px */
export const PHONE_TABBAR =
  'sticky bottom-0 z-[3] grid min-h-16 grid-flow-col auto-cols-[minmax(0,1fr)] gap-2 border-t border-dr-rand bg-dr-leiste px-2 pt-1 pb-[calc(0.25rem+env(safe-area-inset-bottom))]';
/** Ziel: Symbol über dem Wort; das Wort bricht bei großer Schrift um (mittig, notfalls im Wort), statt gekürzt zu werden */
export const PHONE_TAB =
  'relative grid min-w-0 content-center justify-items-center gap-1 rounded-dr-r2 border-0 px-1 py-1 text-center text-dr-marke leading-tight font-semibold cursor-pointer select-none disabled:cursor-default disabled:opacity-50';
export const PHONE_TAB_LABEL = 'max-w-full hyphens-auto dr-umbruch';
export const PHONE_TAB_IDLE = 'bg-transparent text-dr-text-2 not-disabled:hover:bg-dr-flaeche-2 dr-fokus';
export const PHONE_TAB_CURRENT = 'bg-dr-akzent-weich text-dr-akzent dr-fokus-gewaehlt';
/** Symbol oder Schrittnummer über dem Wort; Nummer wie in B6 */
export const PHONE_TAB_ICON = 'grid size-7 place-items-center text-dr-titel';
export const PHONE_TAB_NUMBER = 'dr-zahl grid size-7 place-items-center rounded-dr-r2 border text-dr-klein';

/** Seitenreiter: Leiste aus eintragartigen Reitern links, Inhalt rechts; schmal untereinander */
export const SIDE_TABS = '@container/reiter';
export const SIDE_TABS_GRID = 'grid gap-3 @min-[34rem]/reiter:grid-cols-[12rem_minmax(0,1fr)]';
