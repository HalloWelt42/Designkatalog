// Gemeinsame Klassenlisten der Gruppe navigation (Vorgabe B10, B13, E1, E4, G5, Abschnitt 4 toc). Ganze Zeichenketten,
// damit Tailwind sie findet. Wahl nur über Fläche und Schrift, Fokus als Flächenwechsel, nie Ring oder Unterstrich.

/** Reiterzeile je Art: Tafel (B10 .p-reiterzeile, 26 px --at-leiste, Linie unten) und Dialog (B13 .reiterwahl);
    die Reiter brechen in ihrer Liste um, die Knöpfe rechts bleiben in der ersten Zeile */
export const TAB_ROW = {
  tafel: 'flex min-h-at-reiterzeile min-w-0 items-stretch bg-at-leiste shadow-[inset_0_-1px_0_var(--at-rand)]',
  dialog: 'flex min-w-0 items-stretch border-b border-at-rand-stark',
};
/** Reiter je Art: brechen als Ganzes um, statt zu kürzen (1.9) */
export const TAB = {
  tafel:
    'at-fokus inline-flex h-at-reiterzeile min-w-max cursor-pointer items-center gap-at-l5 border-r border-at-rand px-at-l8 text-at-basis whitespace-nowrap',
  dialog: 'at-fokus inline-flex min-w-max cursor-pointer items-center gap-at-l5 px-at-l12 py-at-l4 text-at-basis whitespace-nowrap',
};
/** Reiter in Ruhe: --at-text-3 auf der Zeile; Überfahren --at-text-2 auf --at-hover (gesperrt ausgenommen) */
export const TAB_IDLE = 'bg-transparent text-at-text-3 hover:not-aria-disabled:bg-at-hover hover:not-aria-disabled:text-at-text-2';
/** Aktiver Reiter: Tafel auf --at-flaeche, Dialog auf --at-wahl; Schrift --at-text 600 */
export const TAB_ACTIVE = {
  tafel: 'bg-at-flaeche font-semibold text-at-text',
  dialog: 'bg-at-wahl font-semibold text-at-text',
};

/** Brotkrumen (G5): Glied 20 px, Innenrand 6 px, Ecke 2 px, durchsichtig in --at-text-2 */
export const CRUMB =
  'at-fokus inline-flex h-at-klein max-w-[calc(12rem*var(--at-faktor))] min-w-0 cursor-pointer items-center gap-at-l4 rounded-at-r1 px-at-l6 whitespace-nowrap text-inherit no-underline hover:bg-at-hover hover:text-at-text';
export const CRUMB_CURRENT = 'inline-flex min-w-0 items-center gap-at-l4 px-at-l6 font-semibold whitespace-nowrap text-at-text';
export const CRUMB_SEPARATOR = 'text-[calc(0.5625rem*var(--at-faktor))] text-at-text-3';

/** Eintrag der Seitenleiste (E1 .nav-eintrag im Werkbankmaß, G3 Liste der Bereiche): 24 px, Symbol, Name, Zahl */
export const NAV_ITEM =
  'flex h-at-zeile w-full min-w-0 cursor-pointer items-center gap-at-l6 px-at-l8 text-left text-at-basis whitespace-nowrap no-underline';
/** eingeklappt: nur das Symbol, 28 x 26 wie die Symbolleiste eingeklappter Tafeln */
export const NAV_ITEM_ICON = 'flex h-at-reiterzeile w-full cursor-pointer items-center justify-center text-at-zeichen no-underline';
export const NAV_IDLE = 'at-fokus text-at-text hover:not-aria-disabled:bg-at-hover';
export const NAV_ACTIVE = 'at-fokus-gewaehlt bg-at-wahl font-semibold text-at-text';
export const NAV_ICON = 'w-[calc(1rem*var(--at-faktor))] flex-none text-center text-at-text-2';

/** Inhaltsverzeichnis (Vorgabe 4 toc nach blaettern.html .liste): Kopf je Gruppe in --at-akzent, Großbuchstaben */
export const TOC_HEAD = 'px-at-l8 pt-at-l8 pb-at-l2 text-at-basis font-semibold tracking-[0.04em] text-at-akzent uppercase';
/** Eintrag 22 px: Nummer in Chakra Petch, Name bricht sauber um */
export const TOC_ITEM =
  'grid min-h-at-feld cursor-pointer grid-cols-[calc(1.5rem*var(--at-faktor))_minmax(0,1fr)] items-center gap-x-at-l6 py-at-l2 pr-at-l8 text-at-basis text-at-text-2 no-underline hover:bg-at-hover hover:text-at-text';
export const TOC_LEVEL = { 1: 'pl-at-l8', 2: 'pl-[calc(1.25rem*var(--at-faktor))]', 3: 'pl-[calc(2rem*var(--at-faktor))]' };
export const TOC_NUMBER = 'font-at-zahl text-at-einheit tabular-nums text-at-text-3';

/** Schrittfolge (E4 .schritt-titel .nr im Werkbankmaß): Nummer 18 px rund in Chakra Petch */
export const STEP_NUMBER = 'grid size-at-lineal flex-none place-items-center rounded-full font-at-zahl text-at-einheit leading-none';
export const STEP_TONES = {
  aktiv: 'bg-at-akzent-flaeche font-semibold text-at-auf-akzent',
  fertig: 'bg-[color-mix(in_srgb,var(--at-akzent)_14%,var(--at-flaeche))] text-at-akzent',
  offen: 'bg-at-flaeche-2 text-at-text-3 shadow-[inset_0_0_0_1px_var(--at-rand-stark)]',
  fehler: 'bg-[color-mix(in_srgb,var(--at-gefahr)_14%,var(--at-flaeche))] text-at-gefahr',
};
export const STEP_LABEL = {
  aktiv: 'font-semibold text-at-text',
  fertig: 'text-at-text-2',
  offen: 'text-at-text-3',
  fehler: 'text-at-gefahr',
};
/** Verbindung zwischen zwei Schritten: 1 px --at-rand-stark */
export const STEP_LINE = {
  waagrecht: 'h-px w-[calc(1.5rem*var(--at-faktor))] flex-none bg-at-rand-stark',
  senkrecht: 'ml-[calc(0.5625rem*var(--at-faktor))] h-[calc(0.75rem*var(--at-faktor))] w-px bg-at-rand-stark',
};
