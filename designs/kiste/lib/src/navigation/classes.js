// Gemeinsame Klassenlisten der Gruppe navigation (Vorgabe 3.1, 3.2, 5.3, B21, B25, C11, C26, C29 und Abschnitt 4).
// Ganze Zeichenketten, damit Tailwind sie findet. Maße aus der Größenleiter (--ki-griff usw.), daher hat jedes Teil
// am Telefon, Tablet und Rechner seine Fassung ohne eigenes Bauteil. Keine Liste enthält eine Breite (Lehre 1).
// Wahl ist eine Tintenfläche, Fokus eine Messingfläche (auf Tinte --ki-tinte-weich), Hover eine Papierstufe tiefer;
// nie Ring, Outline oder farbiger Rand.

/** Eintrag der Navigation (.r-nav-eintrag): Symbolspalte 20, Name gekürzt, Zahl rechts; 34 / 44 / 48 hoch */
export const NAV_ITEM =
  'ki-taste group/eintrag relative grid min-h-ki-griff flex-none items-center gap-3 rounded-ki-2 px-3 text-left font-medium no-underline select-none cursor-pointer';
/** Spalten: mit Symbol (20, Name, Zahl) oder nur Text (Inhaltsverzeichnis) */
export const NAV_ITEM_COLS = { icon: 'grid-cols-[1.25rem_minmax(0,1fr)_auto]', text: 'grid-cols-[minmax(0,1fr)_auto]' };
/** Ruhe: Schrift --ki-tinte-weich, Hover --ki-papier-tief mit Tinte, Fokus Messingfläche */
export const NAV_ITEM_IDLE =
  'text-ki-tinte-weich hover:not-aria-disabled:bg-ki-papier-tief hover:not-aria-disabled:text-ki-tinte focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';
/** aktiv (aria-current): Tintenfläche 600, Fokus --ki-tinte-weich */
export const NAV_ITEM_ACTIVE =
  'bg-ki-tinte text-ki-auf-tinte font-semibold focus-visible:bg-ki-tinte-weich focus-visible:text-ki-auf-tinte';
/** Symbol im Eintrag: leise, auf Tinte und im Fokus in der Schrift der Fläche */
export const NAV_ITEM_ICON = 'text-center text-ki-icon';
export const NAV_ITEM_ICON_IDLE = 'text-ki-tinte-leise group-focus-visible/eintrag:text-ki-auf-messing';
/** Zahl am Eintrag (.r-nav-zahl): Mono klein, leise; auf Tinte und im Fokus in der Schrift der Fläche */
export const NAV_COUNT = 'font-ki-code text-ki-klein';
export const NAV_COUNT_IDLE = 'text-ki-tinte-leise group-focus-visible/eintrag:text-ki-auf-messing';
/** eingeklappt: nur das Symbol, mittig */
export const NAV_ITEM_COLLAPSED = 'grid-cols-[minmax(0,1fr)] justify-items-center px-0';
/** Zahl als kleine Marke oben rechts am Symbol (eingeklappt, Tablet 5.3): Tintenfläche, Mono 11 */
export const NAV_BADGE =
  'absolute top-1 right-1 grid h-4 min-w-4 place-items-center rounded-ki-voll bg-ki-tinte px-1 font-ki-code text-[0.6875rem] leading-none text-ki-auf-tinte';
/** dasselbe auf einem aktiven Eintrag: Papierfläche mit Tintenschrift */
export const NAV_BADGE_ON_INK = 'bg-ki-auf-tinte text-ki-tinte';
/** Gruppe der Navigation (.r-nav-gruppe): Mono winzig, gesperrt 0,14em, Großbuchstaben, leise */
export const NAV_GROUP = 'ki-etikett tracking-[0.14em] px-3 pt-4 pb-1';

/** Seitenleiste (.r-seitenleiste): Papier weich, Kopf 64, Navigation rollt, Fuß mit Linie */
export const SIDEBAR = 'grid h-full min-w-0 grid-rows-[auto_minmax(0,1fr)_auto] bg-ki-papier-weich';
export const SIDEBAR_HEAD =
  'flex min-h-16 items-center justify-between gap-2 border-b border-ki-papier-linie py-3 pr-3 pl-4';
export const SIDEBAR_HEAD_COLLAPSED = 'flex-col justify-center px-2';
export const SIDEBAR_NAV = 'flex min-h-0 flex-col gap-0.5 overflow-x-clip overflow-y-auto px-2 py-3';
export const SIDEBAR_FOOT = 'grid gap-0.5 border-t border-ki-papier-linie p-2';
/** Nutzer (.r-nutzer) und Fassung (.r-fassung) im Fuß */
export const SIDEBAR_USER = 'grid items-center py-2';
export const SIDEBAR_USER_OPEN = 'grid-cols-[auto_minmax(0,1fr)_auto] gap-3 pr-2 pl-3';
export const SIDEBAR_VERSION = 'flex items-center py-1 font-ki-code text-ki-klein text-ki-tinte-leise';
export const SIDEBAR_VERSION_OPEN = 'gap-2 pr-2 pl-3';
/** eingeklappt: Teile untereinander und mittig */
export const SIDEBAR_CENTER = 'grid-cols-[auto] justify-items-center justify-center gap-1';
export const SIDEBAR_VERSION_CENTER = 'flex-col justify-center gap-1';

/** Markenzeichen (A5): Titelschrift 500, Symbol fa-table-cells-large davor */
export const BRAND =
  'ki-titelschrift inline-flex min-w-0 items-center gap-2 rounded-ki-2 font-medium leading-none text-ki-tinte no-underline';

/** Anfasser (.r-anfasser): Spalte 7, Linie 1 px --ki-papier-linie in der Mitte; Hover, Fokus, Ziehen 3 px Messing */
export const HANDLE = 'group/anfasser relative w-(--ki-anfasser) shrink-0 cursor-col-resize touch-none select-none outline-none';
export const HANDLE_LINE =
  'pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ki-papier-linie transition-[width,background-color] duration-(--ki-dauer)';
export const HANDLE_LINE_ACTIVE = 'group-hover/anfasser:w-[3px] group-hover/anfasser:bg-ki-messing group-focus-visible/anfasser:w-[3px] group-focus-visible/anfasser:bg-ki-messing';
export const HANDLE_LINE_DRAGGING = 'w-[3px] bg-ki-messing';

/** Baum (C11): Zeile 32 / 44, Griff 20, Ziel mit Symbol 18 und Name, Zahl Mono klein */
export const TREE_ROW =
  'group/zeile relative grid min-h-[max(2rem,var(--ki-griff-klein))] grid-cols-[1.25rem_minmax(0,1fr)_auto] items-center gap-1 rounded-ki-2 pr-2 pl-1';
export const TREE_ROW_IDLE = 'hover:bg-ki-papier-weich has-[a:focus-visible]:bg-ki-messing has-[a:focus-visible]:text-ki-auf-messing';
export const TREE_ROW_ACTIVE = 'bg-ki-tinte text-ki-auf-tinte has-[a:focus-visible]:bg-ki-tinte-weich';
/** Ziehziel (Ersatz 1.15): Messingfläche, Name Messingschrift 600, Symbol fa-arrow-right-to-bracket vorn */
export const TREE_ROW_TARGET = 'bg-ki-messing-flaeche text-ki-messing-schrift font-semibold';
export const TREE_ROW_DRAGGED = 'opacity-45';
export const TREE_TOGGLE =
  'ki-taste grid h-6 w-5 place-items-center rounded-ki-1 text-ki-icon-klein cursor-pointer hover:bg-ki-papier-tief focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';
export const TREE_LINK =
  'flex min-h-[1.875rem] min-w-0 items-center gap-2 rounded-ki-1 text-inherit no-underline outline-none focus-visible:bg-transparent focus-visible:text-inherit';
export const TREE_ICON = 'w-[1.125rem] flex-none text-center text-ki-icon';
export const TREE_CHILDREN = 'ml-4 border-l border-dashed border-ki-papier-linie pl-2';
/** Suchtreffer im Namen (Ersatz 1.15): Messingfläche ohne Ring, 600 */
export const TREE_MARK = 'rounded-ki-1 bg-ki-messing-flaeche font-semibold text-inherit';

/** Reiter (C26): 34 / 44 hoch, Schrift klein 500 leise; Hover --ki-papier-weich; aktiv Tintenfläche (Ersatz) */
export const TAB =
  'ki-taste relative inline-flex min-h-ki-griff shrink-0 items-center gap-2 rounded-ki-2 px-3 text-ki-klein font-medium whitespace-nowrap no-underline select-none cursor-pointer';
export const TAB_IDLE =
  'text-ki-tinte-leise hover:not-aria-disabled:bg-ki-papier-weich hover:not-aria-disabled:text-ki-tinte focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';
export const TAB_ACTIVE =
  'bg-ki-tinte text-ki-auf-tinte font-semibold focus-visible:bg-ki-tinte-weich focus-visible:text-ki-auf-tinte';

/** Brotkrumen (.r-brotkrumen) und Pfad (.h-pfad): Schrift klein leise, Trenner fa-chevron-right blass */
export const CRUMBS = 'flex min-w-0 items-center gap-2 overflow-hidden text-ki-klein text-ki-tinte-leise';
export const CRUMB_LINK =
  'min-w-0 truncate rounded-ki-1 text-inherit no-underline hover:text-ki-messing-schrift focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';
export const CRUMB_SEP = 'flex-none text-ki-icon-klein text-ki-tinte-blass';
export const CRUMB_CURRENT = 'min-w-0 font-medium text-ki-tinte-weich';
/** Pfad am Telefon: 44 hoch, als ganzes eine Taste, letztes Glied 600 */
export const PATH_BUTTON =
  'ki-taste flex min-h-ki-griff-klein w-fit max-w-full min-w-0 items-center gap-2 rounded-ki-2 text-ki-klein text-ki-tinte-leise text-left cursor-pointer hover:bg-ki-papier-tief focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';

/** Pfadzeile (B25): ein Vorfahr, eingerückt nach --ki-stufe je 20 px, 56 / 48 / 34 hoch */
export const PATH_ROW =
  'grid min-h-ki-haupt grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-ki-papier-linie pr-2 pl-[calc(0.5rem+var(--ki-stufe,0)*1.25rem)] text-left text-inherit no-underline last:border-b-0 hover:bg-ki-papier-tief focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';

/** Seitenwahl: Zahlentaste quadratisch in Knopfhöhe (Ziffern statt Symbol) */
export const PAGE_NUMBER = 'ki-zahl text-ki-klein font-semibold';

/** Schrittfolge (Abschnitt 4): Kreis 24 mit Zahl Mono 600; erledigt Moos mit Haken, aktuell Tinte, offen Papier tief */
export const STEP_DOT = 'grid size-6 flex-none place-items-center rounded-full font-ki-code text-ki-winzig font-semibold';
export const STEP_DOT_STATES = {
  erledigt: 'bg-ki-moos text-ki-auf-moos',
  aktuell: 'bg-ki-tinte text-ki-auf-tinte',
  offen: 'bg-ki-papier-tief text-ki-tinte-leise',
  fehler: 'bg-ki-ochsenblut text-ki-auf-ochsenblut',
};
export const STEP_LINE = 'bg-ki-papier-linie';

/** Untere Leiste am Telefon (.h-leiste): Eintrag 60 hoch, Symbol im Feld 56 x 30, Wort 12 px 500 */
export const TABBAR_ITEM =
  'ki-taste group/ziel grid min-h-15 min-w-0 content-center justify-items-center gap-0.5 rounded-ki-2 text-ki-winzig font-medium text-ki-tinte-leise no-underline select-none cursor-pointer';
export const TABBAR_ICON =
  'grid h-[1.875rem] w-14 max-w-full place-items-center rounded-ki-voll text-ki-icon group-focus-visible/ziel:bg-ki-messing group-focus-visible/ziel:text-ki-auf-messing';
