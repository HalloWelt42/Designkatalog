// Gemeinsame Klassenlisten der Gruppe forms (Vorgabe B3 bis B8, B16, B23, B25, C3 bis C10, 1.13).
// Ganze Zeichenketten, damit Tailwind sie findet. Maße aus der Größenleiter (forms.css, theme.css): jedes Feld hat
// am Telefon, Tablet und Rechner seine Fassung, ohne eigene Bauteile.
// Lehre 1: keine Liste enthält eine Breite; volle Breite kommt über FIELD_BLOCK, schmal über FIELD_NARROW.
// Fokus ohne Ring: jedes Feld trägt ki-fokus-feld (Feldgrund --ki-messing-flaeche, Rand bleibt --ki-feld-rand),
// damit die Grundschicht des Formular-Plugins keinen blauen Schein legt. Fehler: Feldgrund --ki-ochsenblut-flaeche.

/** Feldkern ohne Fläche, Größe und Innenrand (die kommen aus je einer Liste, damit nie zwei Klassen dieselbe
 * Eigenschaft setzen): Rand 1 px, Ecke 4, Platzhalter leise und deckend, gesperrt Papier tief */
export const FIELD_BASE =
  'ki-fokus-feld block min-w-0 rounded-ki-2 border font-ki-text text-ki-tinte shadow-none placeholder:text-ki-tinte-leise placeholder:opacity-100 disabled:cursor-default disabled:bg-ki-papier-tief disabled:text-ki-tinte-leise';
/** Größe: Grund (Telefon 48 mit 16 px, Rechner 34 mit 15 px), groß für den Namen eines Eintrags (56 / 44, Titel 2) */
export const FIELD_SIZE = {
  md: 'min-h-ki-griff text-ki-feld',
  lg: 'min-h-ki-feld-gross ki-titelschrift text-ki-titel-2',
};
/** Fläche und Rand: normal Papier mit Rand --ki-feld-rand; Fehler Ochsenblut getönt bei neutralem Rand (1.13);
 * nur lesen Papier weich mit leiser Linie; Klartext ohne Rahmen */
export const FIELD_SURFACE = {
  normal: 'border-ki-feld-rand bg-ki-papier',
  invalid: 'border-ki-feld-rand bg-ki-ochsenblut-flaeche',
  readonly: 'border-ki-papier-linie bg-ki-papier-weich',
  plain: 'border-transparent bg-transparent',
};
/** waagrechter Innenrand (Telefon 16, Rechner 12), Klartext ohne */
export const FIELD_INSET = { normal: 'px-ki-feld-innen-x', plain: 'px-0' };
/** senkrechter Innenrand einer Eingabe (Telefon 12, Rechner 0 bei fester Höhe 34) */
export const FIELD_PAD = 'py-ki-feld-innen-y leading-[1.3]';
/** Textbereich: Feldschrift, mindestens 96 / 84 hoch, am Rechner senkrecht ziehbar */
export const FIELD_AREA = 'min-h-ki-textbereich py-ki-textbereich-innen-y text-ki-feld leading-[1.45] ki-textbereich';
/** volle Breite (die Regel) und schmal (112, Einheit, kurze Zahlen) */
export const FIELD_BLOCK = 'w-full';
export const FIELD_NARROW = 'w-ki-feld-schmal';
/** Zahl: rechtsbündig mit Tabellenziffern */
export const FIELD_NUMBER = 'text-right ki-zahl';
/** Code und Muster in gleichbreiter Schrift */
export const FIELD_MONO = 'font-ki-code tracking-normal';
/** Fläche eines Feldes aus seinem Zustand */
export const fieldSurface = ({ invalid = false, readonly = false, plain = false } = {}) =>
  FIELD_SURFACE[plain ? 'plain' : invalid ? 'invalid' : readonly ? 'readonly' : 'normal'];

/** Beschriftung über oder links vom Feld: Großbuchstaben winzig 600, leise; im Fokus Messing 700, bei Fehler Ochsenblut 700 */
export const LABEL_ROW = 'flex min-w-0 items-center gap-2';
export const LABEL_TEXT = 'ki-beschriftung';
export const LABEL_FOCUS = 'group-focus-within/feld:text-ki-messing-schrift group-focus-within/feld:font-bold';
export const LABEL_ERROR = 'text-ki-ochsenblut font-bold';

/** Zeile unter dem Feld: klein; Hinweis leise, Deutung Moos 500 mit Haken, Fehler Ochsenblut 500 mit Ausrufezeichen */
export const MESSAGE_BASE = 'flex min-w-0 items-start gap-2 text-ki-klein';
export const MESSAGE_TONES = {
  hint: 'text-ki-tinte-leise',
  meaning: 'font-medium text-ki-moos',
  error: 'font-medium text-ki-ochsenblut',
  count: 'text-ki-tinte-leise ki-zahl',
};
export const MESSAGE_ICONS = { hint: '', meaning: 'check', error: 'circle-exclamation', count: '' };

/** Auswahl (B5, C4): sieht aus wie ein Feld, Wert einzeilig gekürzt, rechts Chevron oder Kalender */
export const PICKER =
  'ki-fokus-feld relative flex min-h-ki-griff min-w-0 items-center justify-between gap-3 rounded-ki-2 border border-ki-feld-rand py-1 pr-3 pl-ki-feld-innen-x text-left font-ki-text text-ki-feld text-ki-tinte cursor-pointer disabled:cursor-default disabled:bg-ki-papier-tief disabled:text-ki-tinte-leise';
/** Fläche der Auswahl: Feld (Papier), Einheit im Mengenfeld (Telefon Papier weich 500, Rechner wie ein Feld),
 * offen Messing getönt (statt Messingrand und Schein, 1.15), Fehler Ochsenblut getönt */
export const PICKER_SURFACE = {
  field: 'bg-ki-papier',
  unit: '[background-color:color-mix(in_srgb,var(--ki-papier-weich)_var(--ki-einheit-weich),var(--ki-papier))] [font-weight:var(--ki-einheit-gewicht)]',
  open: 'bg-ki-messing-flaeche',
  invalid: 'bg-ki-ochsenblut-flaeche',
};
export const PICKER_ICON = 'shrink-0 text-ki-icon-klein text-ki-tinte-leise';

/** Liste der Auswahl (C4 .r-auswahlliste): Papier, Rand, Schatten Karte, höchstens 280 hoch, rollt */
export const LIST_PANEL =
  'z-30 m-0 grid max-h-ki-liste min-w-48 overflow-y-auto rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-1 text-ki-tinte shadow-ki-karte';
/** Option (C4 .r-option): 34 hoch, Symbol, Name, rechts Nebentext oder Haken; aktiv und Hover --ki-papier-tief */
export const OPTION_COMPACT =
  'grid min-h-ki-griff grid-cols-[1.25rem_minmax(0,1fr)_auto] items-center gap-2 rounded-ki-1 px-2 text-left text-ki-grund cursor-pointer';
/** Wahlzeile im Blatt (B25 .h-wahlzeile): 56 hoch, Symbol 28, Text mit Unterzeile, Haken rechts, Linie unten */
export const OPTION_ROW =
  'grid min-h-ki-haupt grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-3 border-b border-ki-papier-linie px-2 py-2 text-left text-ki-grund last:border-b-0 cursor-pointer';
export const OPTION_IDLE = 'hover:bg-ki-papier-tief';
/** aktive Option (Tastatur): Messingfläche wie jeder Fokus (1.13) */
export const OPTION_ACTIVE = 'bg-ki-messing text-ki-auf-messing';
export const OPTION_SELECTED = 'font-semibold';
export const OPTION_DISABLED = 'cursor-default opacity-45';

/** Kästchen (B7, C7): Feld 26 / 18, an als Tintenfläche mit Haken, unbestimmt mit Strich */
export const BOX = 'grid size-ki-kaestchen shrink-0 place-items-center rounded-ki-kaestchen border text-ki-icon-klein';
export const BOX_OFF = 'border-ki-feld-rand bg-ki-papier text-transparent';
export const BOX_ON = 'border-transparent bg-ki-tinte text-ki-auf-tinte';

/** Zeile mit Kästchen, Punkt oder Schalter: ganze Zeile ist die Fläche, Fokus als Messingfläche (forms.css) */
export const CHOICE_ROW =
  'ki-wahl-zeile relative -mx-2 inline-grid w-(--ki-wahlzeile-breite) max-w-[calc(100%+1rem)] min-h-ki-wahlzeile items-center gap-x-3 rounded-ki-2 px-2 py-1.5 text-left align-top cursor-pointer';
/** Text einer Wahlzeile mit Unterzeile */
export const CHOICE_TEXT = 'grid min-w-0 gap-0.5';
export const CHOICE_NOTE = 'text-ki-klein text-ki-tinte-leise';

/** Wahlkarte (B8, C8): Papier weich mit Rand, Innenrand 12 / 16; gewählt Tintenfläche (1.15), Hover --ki-papier-tief */
export const CARD_BASE =
  'grid h-full grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-ki-2 border px-4 py-3 text-left cursor-pointer has-[input:disabled]:cursor-default has-[input:disabled]:opacity-45';
export const CARD_IDLE =
  'border-ki-papier-linie bg-ki-papier-weich hover:bg-ki-papier-tief has-[input:focus-visible]:bg-ki-messing has-[input:focus-visible]:text-ki-auf-messing';
export const CARD_SELECTED =
  'border-transparent bg-ki-tinte text-ki-auf-tinte has-[input:focus-visible]:bg-ki-tinte-weich';

/** Kalender (B23, C5): Tag 44 / 32, heute Messingschrift 700 mit Punkt, gewählt Tintenfläche, fremd blass */
export const DAY =
  'ki-taste relative grid h-ki-tag min-w-0 place-items-center rounded-ki-2 text-ki-klein ki-zahl cursor-pointer';
export const DAY_IDLE = 'text-ki-tinte hover:not-disabled:bg-ki-papier-tief focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';
export const DAY_OUTSIDE = 'text-ki-tinte-blass hover:not-disabled:bg-ki-papier-tief focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';
export const DAY_TODAY = 'ki-tag-heute hover:not-disabled:bg-ki-papier-tief focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';
export const DAY_SELECTED = 'bg-ki-tinte font-semibold text-ki-auf-tinte focus-visible:bg-ki-tinte-weich';
export const WEEKDAY = 'grid h-ki-wochentag place-items-center font-ki-code text-ki-winzig uppercase text-ki-tinte-leise';

/** Ziffernblock (B23 .h-ziffer): 56 hoch, Titel 2 in Tabellenziffern, Papier weich; Nebentasten auf Papier */
export const KEY =
  'ki-taste grid min-h-ki-haupt place-items-center rounded-ki-2 border border-ki-papier-linie ki-zahl cursor-pointer active:bg-ki-papier-tief focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';
export const KEY_MAIN = 'bg-ki-papier-weich text-ki-titel-2 text-ki-tinte';
export const KEY_SIDE = 'bg-ki-papier text-ki-icon text-ki-tinte-weich';

/** Stufen (B16, C10): Minus, Wert, Plus; Rahmen wie ein Feld, Knöpfe in Griffhöhe */
export const STEPPER =
  'inline-grid grid-cols-[var(--ki-griff)_minmax(var(--ki-stufen-wert),auto)_var(--ki-griff)] items-center rounded-ki-2 border border-ki-feld-rand bg-ki-papier';
export const STEPPER_BUTTON = 'ki-taste ki-stufe grid h-ki-griff place-items-center text-ki-icon-klein cursor-pointer first:rounded-l-ki-2 last:rounded-r-ki-2';
export const STEPPER_VALUE = 'px-2 text-center text-ki-stufen font-semibold ki-zahl whitespace-nowrap';
