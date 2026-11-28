// Gemeinsame Klassenlisten der Gruppe overlays (Vorgabe 3.1, 3.2, 1.10, B25, B29, B30, C4, C9, C31, Abschnitt 4).
// Ganze Zeichenketten, damit Tailwind sie findet. Keine Liste enthält eine Breite außer den festen Fensterbreiten.
// Ebenen nach 1.10: Scanner und Betrachter am Telefon 15, Schleier 20, Blatt, Fenster, Schublade 21, Betrachter am
// Rechner 22, Hilfefenster 25. Fokus als Fläche, nie als Ring; Schließen ist immer CloseButton.

export const LAYER = {
  night: 'z-[15]',
  backdrop: 'z-20',
  window: 'z-[21]',
  viewer: 'z-[22]',
  help: 'z-[25]',
};

/** Schleier hinter Blatt und Fenster: Hell Tinte 45 %, Dunkel Schwarz 60 % */
export const BACKDROP = 'inset-0 bg-(--ki-schleier)';

/** Fenster am Rechner (.r-fenster): Papier, Rand, Ecke 8, Schatten tief, Kopf, rollender Rumpf, Fuß Papier weich */
export const WINDOW =
  'grid max-h-[calc(100%-3rem)] grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] rounded-ki-3 border border-ki-papier-linie bg-ki-papier text-ki-tinte shadow-ki-tief outline-none';
/** Breiten 460 / 640 / 920 (Tablet 5.3: höchstens 100 % - 2rem) */
export const WINDOW_WIDTHS = {
  schmal: 'w-[min(28.75rem,calc(100%-2rem))]',
  mittel: 'w-[min(40rem,calc(100%-2rem))]',
  breit: 'w-[min(57.5rem,calc(100%-2rem))]',
};
export const WINDOW_HEAD = 'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 border-b border-ki-papier-linie py-4 pr-4 pl-5';
export const WINDOW_TITLE = 'min-w-0 truncate text-ki-titel-2';
export const WINDOW_SUB = 'col-span-2 text-ki-klein text-ki-tinte-leise';
export const WINDOW_BODY = '@container flex min-h-0 flex-col gap-4 overflow-x-clip overflow-y-auto p-5 [&>*]:min-w-0 [&>*]:flex-none';
export const WINDOW_FOOT = 'flex flex-wrap items-center justify-end gap-2 rounded-b-ki-3 border-t border-ki-papier-linie bg-ki-papier-weich px-5 py-3';

/** Blatt von unten am Telefon (.h-blatt): obere Ecken 24, Griff 40 x 4, höchstens bis 24 unter den oberen Rand */
export const SHEET =
  'inset-x-0 bottom-0 grid max-h-[calc(100%-1.5rem)] grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] rounded-t-ki-blatt bg-ki-papier text-ki-tinte shadow-ki-tief outline-none';
/** Vollblatt (.h-blatt.voll): ganze Höhe, ohne Griff und Ecken (Anlegen, Bearbeiten, Hilfe) */
export const SHEET_FULL =
  'inset-0 grid grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] bg-ki-papier pt-[env(safe-area-inset-top,0px)] text-ki-tinte outline-none';
export const SHEET_HEAD = 'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-b border-ki-papier-linie pt-3 pr-2 pb-2 pl-4';
export const SHEET_GRIP = 'col-span-2 mb-1 h-1 w-10 justify-self-center rounded-ki-voll bg-ki-tinte-blass';
export const SHEET_BODY = '@container flex min-h-0 flex-col gap-4 overflow-x-clip overflow-y-auto overscroll-contain p-4 [&>*]:min-w-0 [&>*]:flex-none';
export const SHEET_FOOT = 'grid gap-2 border-t border-ki-papier-linie bg-ki-papier px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))]';

/** Schublade (.r-schublade): rechts 440 über die ganze Höhe, Linie links, Papier, Schatten tief; links 20rem (Baum) */
export const DRAWER =
  'inset-y-0 grid grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] bg-ki-papier text-ki-tinte shadow-ki-tief outline-none';
export const DRAWER_SIDES = {
  right: 'right-0 border-l border-ki-papier-linie',
  left: 'left-0 border-r border-ki-papier-linie',
};
export const DRAWER_WIDTHS = {
  grund: 'w-[min(27.5rem,100%)]',
  baum: 'w-[min(20rem,calc(100%-3rem))]',
};
/** Nacht (Scanner in der Schublade, Bildbetrachter): in beiden Themen dunkel; Bauteile darin nehmen das dunkle Thema */
export const NIGHT = 'ki-dunkel bg-ki-nacht text-ki-auf-nacht';

/** Auswahlliste und Menü (.r-auswahlliste, .r-option): Papier, Rand, Ecke 4, Schatten Karte, höchstens 280 hoch */
export const MENU_PANEL =
  'grid min-w-48 rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-1 text-ki-tinte shadow-ki-karte';
/** schwebend höchstens 280 hoch und rollend; in der Musterfläche ganz zu sehen */
export const MENU_LIMIT = 'max-h-[17.5rem] overflow-y-auto';
export const MENU_OPTION =
  'ki-taste group/option grid min-h-ki-griff grid-cols-[1.25rem_minmax(0,1fr)_auto] items-center gap-2 rounded-ki-1 px-2 text-left text-ki-grund outline-none cursor-pointer select-none hover:not-aria-disabled:bg-ki-papier-tief focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';
export const MENU_ICON = 'text-center text-ki-icon text-ki-tinte-leise group-focus-visible/option:text-ki-auf-messing';
export const MENU_DANGER = 'text-ki-ochsenblut font-semibold';
export const MENU_SHORTCUT = 'font-ki-code text-ki-klein whitespace-nowrap text-ki-tinte-leise group-focus-visible/option:text-ki-auf-messing';
export const MENU_HEADING = 'ki-etikett px-2 pt-2 pb-1 tracking-[0.12em]';
export const MENU_SEPARATOR = 'mx-2 my-1 h-px bg-ki-papier-linie';

/** Aktion im Aktions-Blatt (.h-aktion): 56 hoch, Symbol 28 breit, Linie unten; Gefahr in Ochsenblut */
export const ACTION_ROW =
  'ki-taste group/aktion grid min-h-ki-haupt grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-ki-papier-linie px-2 text-left font-medium outline-none cursor-pointer last:border-b-0 hover:not-aria-disabled:bg-ki-papier-tief focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';

/** Schwebehinweis (.r-schwebehinweis): Tintenfläche, höchstens 280 breit, Schrift klein, Zeilenhöhe 1,4 */
export const TOOLTIP =
  'pointer-events-none m-0 max-w-[17.5rem] rounded-ki-2 border-0 bg-ki-tinte px-3 py-2 text-ki-klein leading-[1.4] text-ki-auf-tinte shadow-ki-karte';

/** kleines Infofenster: Fläche Papier weich, Schatten Karte, Ecke 4, Titel und Satz */
export const POPOVER =
  'm-0 grid w-[min(20rem,calc(100vw-1rem))] gap-2 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-4 text-ki-tinte shadow-ki-karte';
