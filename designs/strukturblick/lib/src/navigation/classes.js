// Gemeinsame Klassenlisten der Gruppe navigation (Vorgabe B2 bis B14, I2, I3, I8, I10).
// Ganze Zeichenketten, damit Tailwind sie findet. Keine Liste enthält eine Breite (Lehre 1);
// feste Maße stehen nur an Teilen, die laut Vorgabe fest sind (Befehlsfeld, Leistenbreiten).
//
// Container (Lehre 8): Kopfleiste, Seitenleiste, Ansichtskopf und Schale sind benannte Container.
// Ihre Teile schalten über diese Namen, nie über die Fensterbreite:
//   kopf     Kopfleiste (B2): Markenname, Verlauf-Text, Befehlsfeld
//   leiste   Seitenleiste (B8): schmal unter 8rem, nur Symbole
//   ansicht  Ansichtskopf (B9): Namen der Ansichten
//   schale   App-Raster (B1): Inspektor als Tafel, schmale Leiste

/** Eintrag der Seitenleiste (.eintrag): Zeilenhöhe, Symbol, Name, rechts Marken */
export const ENTRY =
  'relative flex min-w-0 items-center gap-2 border-0 bg-transparent px-2 text-left whitespace-nowrap no-underline cursor-pointer';
/** Ruhe: Nebentext; Hover nur ohne Sperre */
export const ENTRY_HOVER = 'text-sb-text-2 not-disabled:hover:bg-sb-wechsel not-disabled:hover:text-sb-text-1';
/** Gewählter Eintrag: erhaben bündig auf Panel, Schrift 600 */
export const ENTRY_ACTIVE = 'bg-sb-panel sb-erhaben-flach text-sb-text-1 font-semibold';
/** Höhe und Schrift je Größe: md Leiste, sm Inhaltsverzeichnis */
export const ENTRY_SIZES = {
  md: 'min-h-(--sb-zeile)',
  sm: 'min-h-[calc(var(--sb-zeile)-0.25rem)] text-sb-klein',
};
/** Symbol vorn: 20 px Spalte; gewählt leuchtet es im Akzent */
export const ENTRY_ICON = 'w-5 shrink-0 text-center text-sb-text-3';
export const ENTRY_ICON_ACTIVE = 'w-5 shrink-0 text-center text-sb-akzent sb-schein-symbol';
/** Gesperrt: Deckkraft 0,5 (App button.eintrag:disabled) */
export const ENTRY_DISABLED = 'disabled:cursor-default disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50';

/** Etikett eines Abschnitts der Leiste (.leiste-titel) */
export const SECTION_TITLE = 'flex min-h-0 items-center gap-2 px-2 pt-4 pb-1 sb-etikett';

/** Leiste schmal (Container leiste unter 8rem): Texte nur für Vorleser, Einträge mittig */
export const NARROW_HIDE = '@max-[8rem]/leiste:sb-nur-vorleser';
export const NARROW_GONE = '@max-[8rem]/leiste:hidden';
export const NARROW_CENTER = '@max-[8rem]/leiste:justify-center';

/** Dokumentreiter (B3): bündig in der Kopfleiste, gewählt erhaben in der Panelfarbe */
export const DOC_TAB = 'flex max-w-[16.25rem] shrink-0 items-stretch text-sb-klein whitespace-nowrap';
export const DOC_TAB_IDLE = 'text-sb-text-2 hover:bg-sb-wechsel hover:text-sb-text-1';
export const DOC_TAB_ACTIVE = 'bg-sb-panel sb-erhaben-flach text-sb-text-1 font-semibold';
/** Im Vergleich beteiligt: Strich unten 3 px, Jetzt im Akzent, Vorher in der Zweitfarbe */
export const DOC_TAB_INVOLVED = {
  now: 'shadow-[var(--sb-kante),inset_0_-3px_0_var(--sb-akzent-flaeche)]',
  before: 'shadow-[inset_0_-3px_0_var(--sb-zweit)] text-sb-text-1',
};

/** Pfad (B11): Mono, Teile mit Hover im weichen Akzent, letzter Teil im Akzent */
export const CRUMB = 'border-0 bg-transparent px-1.5 py-0.5 no-underline cursor-pointer hover:bg-sb-akzent-weich hover:text-sb-text-1';
export const CRUMB_PHONE = 'border-0 bg-transparent px-2 py-1.5 no-underline cursor-pointer';
export const CRUMB_IDLE = 'text-sb-text-2';
export const CRUMB_LAST = 'text-sb-akzent font-semibold';
export const CRUMB_SEPARATOR = 'shrink-0 self-center text-sb-marke text-sb-text-3';

/** Leisten der Schale: Kopf (wirft Schatten), Leiste (Linie rechts), Fuß (bündig) */
export const BAR_HEAD = 'relative z-3 bg-sb-leiste sb-erhaben';
export const BAR_SIDE = 'bg-sb-leiste sb-verlauf shadow-[inset_-1px_0_0_var(--sb-rand-1)]';
export const BAR_FOOT = 'bg-sb-leiste sb-erhaben-flach';
export const BAR_INSPECTOR = 'bg-sb-leiste sb-verlauf shadow-[inset_1px_0_0_var(--sb-rand-1)]';

/** Zeile am Telefon (.t-zeile): 58 px, Linie unten, Symbol 24 px, Text gekürzt, rechts leise */
export const PHONE_ROW =
  'relative flex items-center gap-3 border-0 bg-transparent px-3 py-2 text-left text-sb-text-1 no-underline min-h-[3.625rem] sb-linie-unten';
export const PHONE_ROW_ICON = 'w-6 shrink-0 text-center text-[1.1em] text-sb-text-3';
export const PHONE_GROUP = 'px-3 pt-4 pb-1.5 sb-etikett';
