// Gemeinsame Klassenlisten der Gruppe overlays (Vorgabe B3, B11, B13, G3, G4, 1.16). Ganze Zeichenketten, damit
// Tailwind sie findet. Menüs überfahren einheitlich --at-wahl mit normaler Schrift (Festlegung), Fokus nur als Fläche.
// Lehre 1: Flächen ohne Breite; Breiten stehen in eigenen Listen.

/** Ebenen (1.16): Aufklappmenü 60, Schleier und Dialog 70, Meldung 85, Kontextmenü und Aufklappfeld 90, Kurzinfo 95 */
export const LAYER = {
  tafel: 'z-40',
  menue: 'z-60',
  dialog: 'z-70',
  kontext: 'z-90',
  kurzinfo: 'z-95',
};

/** Menütafel je Art: Aufklappmenü der Menüleiste (B3) und Kontextmenü (B11); ohne Lage, die setzt der Aufrufer.
    Nie höher als das Fenster: sonst rollt die Tafel in sich (Untermenüs stehen in der obersten Ebene, rollen nicht mit) */
export const MENU_PANEL = {
  // B3: --at-flaeche, Rand --at-rand, Ecke 3 px, Schatten der Menüs, mindestens 250 px, oben und unten 4 px
  menue: 'w-max min-w-at-menue-b max-w-[min(calc(30rem*var(--at-faktor)),calc(100vw-1rem))] max-h-[calc(100dvh-1rem)] overflow-y-auto [scrollbar-width:thin] rounded-at-r2 border border-at-rand bg-at-flaeche py-at-l4 text-at-basis leading-[1.3] text-at-text shadow-at-menue',
  // B11: ohne Ecke, mindestens 230 px, oben und unten 3 px
  kontext: 'w-max min-w-at-kontext-b max-w-[min(calc(30rem*var(--at-faktor)),calc(100vw-1rem))] max-h-[calc(100dvh-1rem)] overflow-y-auto [scrollbar-width:thin] rounded-none border border-at-rand bg-at-flaeche py-at-l3 text-at-basis leading-[1.3] text-at-text shadow-at-menue',
};

/** Menüzeile: Spalten Symbol oder Haken, Name, Kürzel; Überfahren und Fokus --at-wahl mit normaler Schrift */
export const MENU_ROW = {
  menue:
    'grid grid-cols-[calc(1.125rem*var(--at-faktor))_minmax(0,1fr)_auto] items-center gap-x-at-l8 px-at-l12 py-at-l4 whitespace-nowrap cursor-default select-none outline-none',
  kontext:
    'grid grid-cols-[calc(1rem*var(--at-faktor))_minmax(0,1fr)_auto] items-center gap-x-at-l8 py-at-l3 pr-at-l12 pl-at-l8 whitespace-nowrap cursor-default select-none outline-none',
};
/** Überfahren und Tastaturfokus der Menüzeile, offenes Untermenü; gesperrte Zeilen reagieren nicht */
export const MENU_ROW_ACTIVE =
  'hover:not-aria-disabled:bg-at-wahl focus-visible:bg-at-wahl focus:bg-at-wahl data-[offen]:bg-at-wahl';
/** Symbol in der Zeile: --at-text-2, mittig; im Kontextmenü 11 px */
export const MENU_ICON = {
  menue: 'text-center text-at-text-2',
  kontext: 'text-center text-at-einheit text-at-text-2',
};
/** Trennlinie und Kopfzeile je Art */
export const MENU_SEPARATOR = {
  menue: 'my-at-l4 h-px bg-at-rand-stark',
  kontext: 'my-at-l3 h-px bg-at-rand-stark',
};
export const MENU_HEADER = {
  menue: 'at-kopfzeile px-at-l12 pt-at-l4 pb-at-l2 whitespace-nowrap',
  kontext: 'px-at-l12 py-at-l3 text-at-einheit whitespace-nowrap text-at-text-3',
};
/** Dreieck für ein Untermenü (B11 .zeile.unter) in --at-text-2 */
export const MENU_SUBMENU_MARK =
  'inline-block h-[calc(0.5rem*var(--at-faktor))] w-[calc(0.3125rem*var(--at-faktor))] bg-at-text-2 [clip-path:polygon(0_0,100%_50%,0_100%)]';
/** Grund einer gesperrten Zeile als zweite Zeile (F3): 11 px, bricht um */
export const MENU_REASON = 'col-span-2 col-start-2 block max-w-[calc(18rem*var(--at-faktor))] text-at-einheit whitespace-normal text-at-text-2';

/** Schleier hinter Dialog und Schublade (1.7): hell weicher, dunkel 50 % */
export const BACKDROP = 'inset-0 bg-at-schleier';

/** Dialog der Werkbank (B13): --at-flaeche, Rand --at-rand, Ecke 4 px, Schatten des Dialogs; Breite aus DIALOG_WIDTHS */
export const DIALOG = 'flex max-h-[calc(100%-2rem)] max-w-full flex-col overflow-hidden rounded-at-r3 border border-at-rand bg-at-flaeche text-at-basis leading-[1.3] text-at-text shadow-at-dialog';
/** Breiten (B13, G3), mal --at-faktor, nie breiter als der Platz */
export const DIALOG_WIDTHS = {
  rueckfrage: 'w-[min(calc(26.25rem*var(--at-faktor)),100%)]',
  raster: 'w-[min(calc(35rem*var(--at-faktor)),100%)]',
  standard: 'w-[min(calc(40rem*var(--at-faktor)),100%)]',
  kuerzel: 'w-[min(calc(45rem*var(--at-faktor)),100%)]',
  einstellungen: 'w-[min(calc(47.5rem*var(--at-faktor)),100%)]',
  datei: 'w-[min(calc(53.75rem*var(--at-faktor)),100%)]',
};
/** Kopf 30 px in --at-leiste, Titel 600, Schließen rechts; beim Ziehen Zeiger move */
export const DIALOG_HEAD = 'flex min-h-at-dialogkopf flex-none items-center gap-at-l8 bg-at-leiste py-at-l2 pr-at-l6 pl-at-l12 select-none';
export const DIALOG_TITLE = 'min-w-0 flex-1 text-at-basis font-semibold';
/** Inhalt 12 px, rollt für sich */
export const DIALOG_BODY = 'min-h-0 flex-1 overflow-y-auto p-at-l12';
/** Inhalt in zwei Spalten (B13 .d-inhalt): 220 px Bild und Rest, unter 36 rem Feldbreite einspaltig */
export const DIALOG_SPLIT = 'grid grid-cols-1 gap-at-l12 @[36rem]:grid-cols-[calc(13.75rem*var(--at-faktor))_minmax(0,1fr)]';
/** Fuß rechtsbündig: Abbrechen, Hauptknopf zuletzt; Linie oben --at-rand */
export const DIALOG_FOOT = 'flex flex-none flex-wrap items-center justify-end gap-at-l6 border-t border-at-rand px-at-l12 py-at-l8';

/** Schublade (Vorgabe 4 drawer): an die Kante gedockte Tafel, Schatten der schwebenden Tafel, 320 px */
export const DRAWER = 'flex max-w-full flex-col bg-at-flaeche text-at-basis leading-[1.3] text-at-text shadow-at-tafel';
export const DRAWER_WIDTH = 'w-[min(calc(20rem*var(--at-faktor)),100%)]';
/** Kopf als Reiterzeile der Tafel (B10): 26 px --at-leiste, Linie unten */
export const DRAWER_HEAD = 'flex min-h-at-reiterzeile flex-none items-center gap-at-l6 bg-at-leiste pl-at-l8 shadow-[inset_0_-1px_0_var(--at-rand)]';
export const DRAWER_BODY = 'flex min-h-0 flex-1 flex-col gap-at-l4 overflow-y-auto px-at-l8 py-at-l6';
export const DRAWER_FOOT = 'flex flex-none flex-wrap items-center justify-end gap-at-l6 px-at-l8 py-at-l6 shadow-[inset_0_1px_0_var(--at-rand)]';

/** Infofenster (gebaut Aufklapp.svelte, C7 .mk-menue-fenster): Fläche des Menüs, feste Lage im Fenster */
export const POPOVER = 'm-0 rounded-at-r2 border border-at-rand bg-at-flaeche p-0 text-at-basis leading-[1.3] text-at-text shadow-at-menue';
export const POPOVER_WIDTHS = {
  schmal: 'w-[min(calc(13.75rem*var(--at-faktor)),calc(100vw-1rem))]',
  mittel: 'w-[min(calc(15.625rem*var(--at-faktor)),calc(100vw-1rem))]',
  breit: 'w-[min(calc(20rem*var(--at-faktor)),calc(100vw-1rem))]',
  // Inhalt bestimmt die Breite (Farbwähler), nie breiter als das Fenster
  auto: 'w-max max-w-[calc(100vw-1rem)]',
};
export const POPOVER_HEAD = 'flex min-h-at-zeile items-center gap-at-l6 py-at-l2 pr-at-l2 pl-at-l8 font-semibold shadow-[inset_0_-1px_0_var(--at-rand)]';

/** Kurzinfo über dem Auslöser (G4: über ihm, wenn unten kein Platz); die Gestalt selbst kommt aus helpers TIP */
export const TIP_PLACE_AT = {
  'unten-start': 'top-full left-0 mt-at-l4',
  'unten-mitte': 'top-full left-1/2 mt-at-l4 -translate-x-1/2',
  'unten-ende': 'top-full right-0 mt-at-l4',
  'oben-start': 'bottom-full left-0 mb-at-l4',
  'oben-mitte': 'bottom-full left-1/2 mb-at-l4 -translate-x-1/2',
  'oben-ende': 'bottom-full right-0 mb-at-l4',
  // neben einer Symbolspalte (eingeklappte Seitenleiste)
  'rechts-mitte': 'top-1/2 left-full ml-at-l4 -translate-y-1/2',
};
