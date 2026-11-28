// Gemeinsame Klassenlisten der Gruppe display (Vorgabe A7, A8, A9, B9). Ganze Zeichenketten, damit Tailwind sie findet.
// Regel 1.5: Schildchen stehen auf der weichen, deckenden Farbe, Schrift und Symbol in der vollen Farbe.
// Kein Zustand nur über Farbe: Symbol oder Form kommt immer dazu.

import { TONE_SOFT } from '../foundations/classes.js';
import { ART_TEXT, ART_TINT } from '../foundations/arten.js';

/** Schildchen (A8): 24 px hoch, Innenrand 8 px, Lücke 6 px, Ecke 3 px, 13 px 600, kein Umbruch */
export const BADGE_BASE =
  'inline-flex h-6 shrink-0 items-center gap-1.5 rounded-dr-r1 px-2 text-dr-marke font-semibold whitespace-nowrap';
/** Töne der Schildchen: neutral, akzent, gut, warn, gefahr, info, ring (nur Innenlinie, leise) */
export const BADGE_TONES = TONE_SOFT;
/** Schildchen auf getöntem Grund (surface): Grund --dr-flaeche statt der Tönung, Schrift und Symbol im Ton,
    etwa auf der weichen Akzentfläche der empfohlenen Preistafel */
export const BADGE_SURFACE_TONES = {
  neutral: 'bg-dr-flaeche text-dr-text-2',
  akzent: 'bg-dr-flaeche text-dr-akzent',
  gut: 'bg-dr-flaeche text-dr-gut',
  warn: 'bg-dr-flaeche text-dr-warn',
  gefahr: 'bg-dr-flaeche text-dr-gefahr',
  info: 'bg-dr-flaeche text-dr-info',
  ring: 'bg-dr-flaeche shadow-[inset_0_0_0_1px_var(--dr-rand)] text-dr-text-3',
};

/** Schildchen der Dateiart (A9): Mindestbreite 68 px, Lücke 5 px, Grund 13 % Artfarbe auf der Fläche */
export const ART_BADGE = `inline-flex h-6 min-w-[4.25rem] shrink-0 items-center gap-[5px] rounded-dr-r1 px-2 text-dr-marke font-semibold whitespace-nowrap ${ART_TINT} ${ART_TEXT}`;
/** Symbol im Art-Schildchen: 0,9rem breit, mittig */
export const ART_BADGE_ICON = 'w-[0.9rem] text-center';

/** Leuchte (A7): Form spricht mit. Kreis 9 px gut und info, Dreieck 11 x 10 Warnung, Raute 11 x 11 Fehler, leerer Ring aus */
export const LED = {
  gut: 'inline-block size-[9px] flex-none rounded-full bg-dr-gut',
  info: 'inline-block size-[9px] flex-none rounded-full bg-dr-info',
  warn: 'inline-block h-[10px] w-[11px] flex-none bg-dr-warn [clip-path:polygon(50%_0,100%_100%,0_100%)]',
  fehler: 'inline-block size-[11px] flex-none bg-dr-gefahr [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]',
  aus: 'inline-block size-[9px] flex-none rounded-full bg-transparent shadow-[inset_0_0_0_1.5px_var(--dr-rand-stark)]',
};
/** Leuchte mit Wort (.mit-led): Lücke 6 px */
export const LED_ROW = 'inline-flex items-center gap-1.5';

/** Zähler (.zahl): Chakra Petch mit festen Ziffernbreiten; Ton erbt, leise, stark oder Akzent */
export const COUNTER_BASE = 'dr-zahl whitespace-nowrap';
export const COUNTER_TONES = {
  inherit: '',
  leise: 'text-dr-text-3',
  stark: 'font-semibold text-dr-text',
  akzent: 'font-semibold text-dr-akzent',
};

/** Chip: Schildchen mit Schließen, rechts nur 2 px Innenrand */
export const CHIP_BASE = 'inline-flex h-6 shrink-0 items-center gap-1.5 rounded-dr-r1 pl-2 text-dr-marke font-semibold whitespace-nowrap';

/** Kennzahl (B9): Wort klein oben, Ziffer groß darunter; darf schrumpfen (Raster, Telefon), die Ziffer bricht nie um.
    Breite und Umbruch in einer Reihe bestimmt die Reihe (STAT_ROW), nicht die Kennzahl. */
export const STAT_BASE = 'grid min-w-0 gap-0 px-2 py-0.5';
export const STAT_LABEL = 'text-dr-marke whitespace-nowrap text-dr-text-2';
export const STAT_VALUE = 'dr-zahl text-dr-titel leading-[1.15] font-semibold whitespace-nowrap';
export const STAT_TONES = {
  normal: '',
  akzent: 'text-dr-akzent',
  gut: 'text-dr-gut',
  warn: 'text-dr-warn',
  gefahr: 'text-dr-gefahr',
  leise: 'text-dr-text-3',
};
/** Reihe der Kennzahlen (.kennzahlen): umbrechend, Lücke 8 px; die Kennzahlen darin gleich breit (flex: 1 0 0)
    und nie schmaler als ihr Inhalt, so brechen sie als Ganzes um */
export const STAT_ROW = 'flex min-w-0 flex-[1_1_auto] flex-wrap gap-2 *:min-w-max *:flex-[1_0_0]';
/** Kennzahlen am Telefon (5.3): Raster in ganzen Teilen (vier, zwei, eins), Ziffer 16 px, Wort bricht um statt zu kürzen */
export const STAT_GRID = 'dr-raster dr-raster-vier gap-1';
export const STAT_IN_GRID = 'px-1 [&>b]:text-dr-gross [&>span]:whitespace-normal [&>span]:hyphens-auto [&>span]:dr-umbruch';

/* ---------- Stufe 2: Tafeln, Karten, Listen (Vorgabe B4, B7, B8, B9, C7, E2, F2 und Abschnitt 4) ---------- */

/** Tafel (B8): Innenrand 12 px 16 px, Lücke 12 px, Container tafel; Gefahr für die Löschbestätigung (F3): weicher Gefahrgrund, Rand neutral (keine farbigen Rahmen an Karten) */
export const PANEL = {
  normal: 'bg-dr-flaeche border border-dr-rand rounded-dr-r3 shadow-dr-ruhig',
  gefahr: 'bg-dr-gefahr-weich border border-dr-rand rounded-dr-r3 shadow-dr-ruhig',
};
export const PANEL_PAD = { md: 'px-4 py-3', sm: 'p-2' };
/** Tafelkopf: Etikett links, Steuerung rechts, bricht um */
export const PANEL_HEAD = 'flex flex-wrap items-center justify-between gap-2';

/** Aktionsleiste (B9): Tafelfläche, Innenrand 8 px 12 px, Kennzahlen links, Knöpfe rechts (Primärknopf zuletzt) */
export const ACTION_BAR = 'flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2';
export const ACTION_BAR_BUTTONS = 'ml-auto flex flex-[0_1_auto] flex-wrap justify-end gap-2';
/** Knöpfe der Aktionsleiste am Telefon: volle Zeile, der letzte (Primärknopf) füllt den Rest; bricht bei großer Schrift um */
export const ACTION_BAR_PHONE_BUTTONS = 'flex flex-wrap items-center gap-2 [&>*:last-child]:flex-[1_1_auto]';

/** Titelzeile (B7): Titel 20 px 700 und Satz 14 px auf gemeinsamer Grundlinie, bricht um */
export const TITLE_ROW = 'flex flex-wrap items-baseline gap-x-3 gap-y-1';

/** Liste mit Tabellenkopf (C7 .liste, .tabkopf) */
export const LIST_PANEL = 'grid min-w-0 grid-rows-[auto_minmax(0,1fr)] overflow-hidden';
export const LIST_HEAD = 'flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-dr-rand bg-dr-bereich px-3 py-2';
export const LIST_TITLE = 'min-w-24 flex-[1_1_6rem] truncate text-dr-klein font-semibold text-dr-text-2';

/** Listengruppe (E2 .liste-eintraege): Einträge 44 px, Lücke 2 px, gewählt weicher Akzent */
export const LIST_GROUP = 'grid gap-0.5';
export const LIST_GROUP_ITEM =
  'grid w-full min-h-dr-h3 cursor-pointer content-center justify-items-start gap-px rounded-dr-r2 border-0 px-3 py-1 text-left font-medium leading-[1.25] text-dr-text disabled:cursor-default disabled:opacity-50';
export const LIST_GROUP_IDLE = 'bg-transparent hover:enabled:bg-dr-flaeche-2 dr-fokus';
export const LIST_GROUP_SELECTED = 'bg-dr-akzent-weich dr-fokus-gewaehlt';
export const LIST_GROUP_STATIC = 'grid min-h-dr-h3 content-center gap-px px-3 py-1 leading-[1.25] [&+&]:border-t [&+&]:border-dr-rand';
/** Rahmen der Listengruppe (E2 .verlaufsliste): 1 px Rand, Ecke 4 px, Tafelfläche */
export const LIST_GROUP_FRAME = 'rounded-dr-r2 border border-dr-rand bg-dr-flaeche';

/** Avatar (Abschnitt 4): Quadrat mit festen Maßen 28, 36 oder 44 px, Ecke 4 px; nie volle Breite */
export const AVATAR_SIZES = {
  sm: 'size-dr-h1 text-dr-marke',
  md: 'size-dr-h2 text-dr-klein',
  lg: 'size-dr-h3 text-dr-gross',
};
export const AVATAR_TONES = {
  akzent: 'bg-dr-akzent-weich text-dr-akzent',
  neutral: 'bg-dr-flaeche-2 text-dr-text-2',
  ordner: 'bg-dr-flaeche-2 text-dr-ordner',
  info: 'bg-dr-info-weich text-dr-info',
};

/** Kopf eines Akkordeons oder Aufklappers (wie .eintrag): Zeile 36 px, Pfeil rechts, Hover --dr-flaeche-2 */
export const DISCLOSURE_HEAD =
  'dr-fokus grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-dr-r2 border-0 bg-transparent px-3 text-left text-dr-text hover:bg-dr-flaeche-2';
export const DISCLOSURE_SIZES = { md: 'min-h-dr-h2 py-1 text-dr-klein font-medium', gross: 'min-h-dr-h3 py-2 text-dr-gross font-semibold' };

/** Dateizeile der Kartenform (5.3): Haken-Tippfläche, Name mit Größe, Zeit und Grund, Art-Schildchen rechts */
export const FILE_ROW = 'grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-x-2 py-2 pr-3 [&+&]:border-t [&+&]:border-dr-rand';
export const FILE_ROW_IDLE = 'hover:bg-dr-bereich';
export const FILE_ROW_SELECTED = 'bg-dr-akzent-weich';
