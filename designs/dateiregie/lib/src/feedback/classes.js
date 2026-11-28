// Gemeinsame Klassenlisten der Gruppe feedback (Vorgabe A10, A11, B10, C8, G2, H2). Ganze Zeichenketten.
// Regel 1.5: Bänder stehen auf der weichen, deckenden Farbe, Symbol in der vollen Farbe; kein Zustand nur über Farbe.

/** Hinweis (A10): drei Spalten Symbol, Text, Knopf; Innenrand 8 px 12 px, Ecke 4 px, 14 px, kein Rand */
export const ALERT_BASE =
  'grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 rounded-dr-r2 px-3 py-2 text-dr-klein text-dr-text';
/** Töne des Hinweises: Grund weich, Symbol voll */
export const ALERT_TONES = {
  info: { surface: 'bg-dr-info-weich', icon: 'text-dr-info', glyph: 'circle-info' },
  fehler: { surface: 'bg-dr-gefahr-weich', icon: 'text-dr-gefahr', glyph: 'triangle-exclamation' },
  warn: { surface: 'bg-dr-warn-weich', icon: 'text-dr-warn', glyph: 'triangle-exclamation' },
  gut: { surface: 'bg-dr-gut-weich', icon: 'text-dr-gut', glyph: 'circle-check' },
};

/** Verstanden-Zeile (A11): Grundlinie, Lücke 8 px, 14 px Nebentext, Symbol in voller Farbe */
export const UNDERSTOOD = 'flex items-baseline gap-2 text-dr-klein text-dr-text-2';

/** Meldung (G2): Tafelfläche mit schwebendem Schatten, Ecke 6 px; nur das Symbol trägt die Farbe */
export const TOAST =
  'grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-dr-r3 border border-dr-rand bg-dr-flaeche py-2 pr-2 pl-3 text-dr-klein text-dr-text shadow-dr-schwebend';
export const TOAST_ICON = { info: 'text-dr-info', fehler: 'text-dr-gefahr', gut: 'text-dr-gut', warn: 'text-dr-warn' };
export const TOAST_GLYPH = { info: 'circle-info', fehler: 'triangle-exclamation', gut: 'circle-check', warn: 'triangle-exclamation' };
/** Stapel der Meldungen: fest im Fenster, höchstens 448 px breit, am Telefon (unter 37,5rem) 16 px vom Rand.
    Lage je position; der Abstand zum Rand steht in --dr-meldung-abstand (ToastStack offset), ohne ihn gilt die Vorgabe:
    unten 56 px über der Statuszeile, am Telefon 72 px über der unteren Leiste; oben 16 px, am Telefon unter dem Kopf. */
export const TOAST_STACK_FIXED = 'fixed z-20 grid w-[min(28rem,calc(100%-2rem))] gap-2 max-[37.5rem]:w-[calc(100%-2rem)]';
export const TOAST_STACK_POSITIONS = {
  'bottom-right':
    'right-4 bottom-[var(--dr-meldung-abstand,3.5rem)] max-[37.5rem]:bottom-[var(--dr-meldung-abstand,calc(4.5rem+env(safe-area-inset-bottom)))]',
  'bottom-center':
    'left-1/2 -translate-x-1/2 bottom-[var(--dr-meldung-abstand,3.5rem)] max-[37.5rem]:bottom-[var(--dr-meldung-abstand,calc(4.5rem+env(safe-area-inset-bottom)))]',
  'top-right': 'right-4 top-[var(--dr-meldung-abstand,1rem)] max-[37.5rem]:top-[var(--dr-meldung-abstand,3.75rem)]',
};
export const TOAST_STACK_INLINE = 'grid w-full max-w-[28rem] gap-2';

/** Balken (B10, .balken): 6 px, Grund --dr-flaeche-2, Füllung Akzent, Ecke 3 px */
export const BAR_TRACK = 'relative h-1.5 overflow-hidden rounded-dr-r1 bg-dr-flaeche-2';
export const BAR_FILL = 'absolute inset-y-0 left-0 rounded-dr-r1';
export const BAR_TONES = { akzent: 'bg-dr-akzent', gut: 'bg-dr-gut', warn: 'bg-dr-warn', gefahr: 'bg-dr-gefahr', info: 'bg-dr-info' };
/** unbestimmt: 30 % breit, läuft; bei reduzierter Bewegung steht er still (styles/base.css) */
export const BAR_RUNNING = 'animate-dr-laufen w-[30%]';
/** Breiten des Balkens: volle Feldbreite oder 144 px in der Statuszeile */
export const BAR_WIDTHS = { full: 'w-full', status: 'w-36' };

/** Statuszeile (B10): umrandete Zeile 36 px, Ecke 4 px, Leistenfläche, 13 px Nebentext */
export const STATUS_BAR =
  'flex min-h-dr-h2 min-w-0 items-center gap-3 rounded-dr-r2 border border-dr-rand bg-dr-leiste px-3 py-1 text-dr-marke text-dr-text-2';

/** Platzhalter: Balken in Zeilenhöhe auf --dr-flaeche-2, Ecke 3 px, ohne Pulsieren */
export const PLACEHOLDER_LINE = 'block rounded-dr-r1 bg-dr-flaeche-2';
export const PLACEHOLDER_HEIGHTS = { marke: 'h-[0.8125rem]', klein: 'h-[0.875rem]', gross: 'h-4', titel: 'h-5', feld: 'h-dr-h2' };
export const PLACEHOLDER_WIDTHS = {
  40: 'w-[40%]',
  50: 'w-1/2',
  60: 'w-[60%]',
  70: 'w-[70%]',
  80: 'w-[80%]',
  90: 'w-[90%]',
  100: 'w-full',
};

/** Leerzustand (C8) und Willkommen (H2) */
export const EMPTY = {
  liste: { root: 'grid justify-items-center gap-2 px-4 py-10 text-center text-dr-klein text-dr-text-2', icon: 'text-[2.25rem]', title: 'text-dr-gross font-bold text-dr-text' },
  start: { root: 'mx-auto grid max-w-[34rem] justify-items-center gap-3 p-6 text-center text-dr-gross text-dr-text-2', icon: 'text-[3rem]', title: 'text-dr-titel font-bold text-dr-text' },
};
export const EMPTY_TONES = { ordner: 'text-dr-ordner', leise: 'text-dr-text-3', fehler: 'text-dr-gefahr', akzent: 'text-dr-akzent' };
