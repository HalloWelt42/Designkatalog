// Gemeinsame Klassenlisten der Gruppe forms (Vorgabe A4 bis A12, G7). Ganze Zeichenketten, damit Tailwind sie findet.
// Lehre 1: keine Fläche enthält eine Breite; Breite kommt nur über FIELD_WIDTHS.
// Fokus ohne Ring (0.4, 1.14): Felder mit Schreibmarke wechseln die Fläche auf --at-flaeche-2, der Rand bleibt --at-rand.
// Fehler tönen den Grund (--at-feld-fehler) und nennen die Meldung darunter, nie ein farbiger Rand (G7).

import { FOCUS_FIELD, FOCUS_FIELD_WITHIN, TIP_ANCHOR } from '../helpers/classes.js';

/** Eingabefeld: --at-feld, Rand 1 px --at-rand, Grundschrift, Platzhalter leise; mit Schreibmarke --at-flaeche-2 */
export const INPUT_BASE = `min-w-0 border border-at-rand bg-at-feld text-at-basis text-at-text placeholder:text-at-text-3 shadow-none ${FOCUS_FIELD}`;
/** Größen: md wie select/input der Optionsleiste (22 px, Ecke 2 px, Innenrand 4 px), sm wie be-wert (20 px, ohne Ecke) */
export const INPUT_SIZES = {
  md: 'h-at-feld rounded-at-r1 px-at-l4 py-0',
  sm: 'h-at-klein rounded-none px-at-l5 py-0',
};
/** Fehler (G7): getönter Grund auch mit Schreibmarke */
export const INPUT_ERROR = 'bg-at-feld-fehler focus:bg-at-feld-fehler focus-visible:bg-at-feld-fehler';
/** Rahmen um Eingabe und Zusätze (Eingabegruppe, Suche, Datum): wie das Feld, Fokus über die Fläche des Rahmens */
export const FRAME_BASE = `inline-flex min-w-0 items-center border border-at-rand bg-at-feld text-at-text ${FOCUS_FIELD_WITHIN}`;
export const FRAME_SIZES = {
  md: 'h-at-feld rounded-at-r1',
  sm: 'h-at-klein rounded-none',
  lg: 'h-[calc(1.75rem*var(--at-faktor))] rounded-at-r1',
};
export const FRAME_ERROR = 'bg-at-feld-fehler focus-within:bg-at-feld-fehler';
/** Zusatz im Rahmen: Wort oder Symbol leise, kein Umbruch */
export const ADDON = 'inline-flex shrink-0 items-center whitespace-nowrap text-at-text-3';

/** Breiten der Felder je Ort (Lehre 1: eigene Liste), mal --at-faktor */
export const FIELD_WIDTHS = {
  voll: 'w-full',
  frei: '',
  b80: 'w-[calc(5rem*var(--at-faktor))]', // schmal: Kürzel, kurze Kennung
  b100: 'w-[calc(6.25rem*var(--at-faktor))]', // Namenfeld (Ebene, Spur, Blatt)
  b120: 'w-[calc(7.5rem*var(--at-faktor))]',
  b150: 'w-[calc(9.375rem*var(--at-faktor))]', // Schriftwahl (bejs:35)
  b200: 'w-[calc(12.5rem*var(--at-faktor))]',
  b240: 'w-[calc(15rem*var(--at-faktor))]',
  b320: 'w-[calc(20rem*var(--at-faktor))]', // Anweisung in der Optionsleiste (A12)
};

/** Gesperrt: das Feld nimmt die Deckkraft, die Kurzinfo daneben nicht */
export const FIELD_DISABLED = 'opacity-45 cursor-default';
/** Hülle eines Felds mit Kurzinfo zum Grund */
export const FIELD_ANCHOR = `${TIP_ANCHOR} inline-flex min-w-0`;

/** Textbereich (A12): 12,5 px, Innenrand 4 px, mindestens 50 px, senkrecht ziehbar; ki wie .be-ki (ohne Ecke, 54 px) */
export const TEXTAREA_VARIANTS = {
  standard: 'block min-h-[calc(3.125rem*var(--at-faktor))] rounded-at-r1 p-at-l4 leading-[1.3] resize-y',
  ki: 'block min-h-[calc(3.375rem*var(--at-faktor))] rounded-none px-at-l5 py-at-l4 leading-[1.35] resize-y',
};

/** Auswahlfeld (A7 .be-auswahl): natives select, eigener Pfeil 7 x 4 in --at-text-2; Überfahren --at-flaeche-2 (Abweichung) */
export const SELECT_WRAP =
  "relative inline-flex min-w-0 after:pointer-events-none after:absolute after:top-1/2 after:right-at-l6 after:h-at-l4 after:w-[calc(0.4375rem*var(--at-faktor))] after:-translate-y-1/2 after:bg-at-text-2 after:[clip-path:polygon(0_0,100%_0,50%_100%)] after:content-['']";
export const SELECT_BASE = `w-full min-w-0 appearance-none truncate leading-[1.3] border border-at-rand bg-at-feld bg-none py-0 pr-[calc(1.125rem*var(--at-faktor))] pl-at-l5 text-at-basis text-at-text shadow-none cursor-default hover:bg-at-flaeche-2 ${FOCUS_FIELD}`;
export const SELECT_SIZES = {
  sm: 'h-at-klein rounded-none',
  md: 'h-at-feld rounded-at-r1',
};

/** Haken, Optionsfeld, Schalter: Wort --at-text-2, Lücke 5 px; Fokus als Fläche um Kasten und Wort */
// Die Fokusfläche reicht 3 px über Kasten und Wort hinaus (Schatten in derselben Flächenfarbe), ohne Rand und ohne
// negativen Außenabstand, der die Breite verfälschen und das Wort umbrechen würde.
export const CHOICE_ROW =
  'inline-flex min-w-0 items-center gap-at-l5 rounded-at-r1 p-0 text-at-basis text-at-text-2 text-left cursor-default select-none at-fokus focus-visible:shadow-[0_0_0_var(--at-l3)_var(--at-hover)]';
/** Haken-Kasten (A8): 11 x 11, Rand --at-rand-stark, --at-feld; an: Akzentfläche mit Schrift auf Akzent */
export const CHECK_BOX = 'grid size-at-haken shrink-0 place-items-center border border-at-rand-stark bg-at-feld text-at-winzig text-at-text';
export const CHECK_BOX_ON = 'grid size-at-haken shrink-0 place-items-center border border-at-akzent-flaeche bg-at-akzent-flaeche text-at-winzig text-at-auf-akzent';
/** Optionsfeld (G7 .at-option): Kreis 11 px; an: Akzentfläche mit Punkt 3 px */
export const RADIO_DOT = 'grid size-at-haken shrink-0 place-items-center rounded-full border border-at-rand-stark bg-at-feld';
export const RADIO_DOT_ON = 'grid size-at-haken shrink-0 place-items-center rounded-full border border-at-akzent-flaeche bg-at-akzent-flaeche';
export const RADIO_CORE = 'block size-at-l3 rounded-full bg-at-auf-akzent';
/** Schalter (G7 .at-schalter-w): kantige Wippe 26 x 14, Griff 8 x 8; an: Akzentfläche, Griff rechts in Schrift auf Akzent */
export const SWITCH_TRACK = 'relative block h-[calc(0.875rem*var(--at-faktor))] w-[calc(1.625rem*var(--at-faktor))] shrink-0 border border-at-rand-stark bg-at-feld';
export const SWITCH_TRACK_ON = 'relative block h-[calc(0.875rem*var(--at-faktor))] w-[calc(1.625rem*var(--at-faktor))] shrink-0 border border-at-akzent-flaeche bg-at-akzent-flaeche';
export const SWITCH_KNOB = 'absolute top-at-l2 left-at-l2 block size-at-l8 bg-at-griff';
export const SWITCH_KNOB_ON = 'absolute top-at-l2 left-[calc(0.875rem*var(--at-faktor))] block size-at-l8 bg-at-auf-akzent';

/** Feldzeile (A6 .be-zeile) und Formtabelle: Spalten je Ort, alle mit minmax(0, 1fr) */
export const ROW_COLS = {
  // Reglerzeile der Tafel: 78 px Beschriftung, Regler, 48 px Zahl
  regler: 'grid-cols-[var(--at-form-bez,var(--at-b-bez))_minmax(0,1fr)_var(--at-b-wert)]',
  // Feldzeile zwei: Beschriftung und Feld
  zwei: 'grid-cols-[var(--at-form-bez,var(--at-b-bez))_minmax(0,1fr)]',
  // Farbe-Tafel (wbjs:152): 14 px Kürzel, Spur, 40 px Zahl
  farbe: 'grid-cols-[calc(0.875rem*var(--at-faktor))_minmax(0,1fr)_calc(2.5rem*var(--at-faktor))]',
  // Pinselform (be:104): 56 px, Spur, 44 px
  pinsel: 'grid-cols-[calc(3.5rem*var(--at-faktor))_minmax(0,1fr)_calc(2.75rem*var(--at-faktor))]',
  // Dialog (wb:288): 96 px, Spur, 48 px
  dialog: 'grid-cols-[calc(6rem*var(--at-faktor))_minmax(0,1fr)_var(--at-b-wert)]',
  // Texturregler (wb:377): 98 px, Spur, 54 px
  textur: 'grid-cols-[calc(6.125rem*var(--at-faktor))_minmax(0,1fr)_calc(3.375rem*var(--at-faktor))]',
};
/** Zeile: Lücke 8 px, mindestens 22 px, Zellen mittig; im schmalen Feld (Containerabfrage) Beschriftung über dem Feld */
export const ROW_BASE = 'grid min-h-at-feld items-center gap-x-at-l8 gap-y-at-l2';
export const ROW_NARROW = {
  regler: '@max-[13rem]:grid-cols-[minmax(0,1fr)_var(--at-b-wert)] @max-[13rem]:[&>:first-child]:col-span-2',
  zwei: '@max-[13rem]:grid-cols-1',
  farbe: '',
  pinsel: '',
  dialog: '@max-[16rem]:grid-cols-[minmax(0,1fr)_var(--at-b-wert)] @max-[16rem]:[&>:first-child]:col-span-2',
  textur: '@max-[16rem]:grid-cols-[minmax(0,1fr)_calc(3.375rem*var(--at-faktor))] @max-[16rem]:[&>:first-child]:col-span-2',
};
/** Beschriftung einer Zeile: --at-text-2, bricht als Ganzes um (nie abgeschnitten), Trennung deutsch */
export const ROW_LABEL = 'min-w-0 text-at-basis leading-[1.2] text-at-text-2 hyphens-auto break-words';

/** Formtabelle: Breite der Beschriftung je Ort, gilt für alle Zeilen darin */
export const TABLE_LABEL_WIDTH = {
  regler: '[--at-form-bez:var(--at-b-bez)]',
  dialog: '[--at-form-bez:calc(6rem*var(--at-faktor))]',
  breit: '[--at-form-bez:calc(8.75rem*var(--at-faktor))]',
};

/** Feld mit Beschriftung darüber: Lücke 3 px */
export const FIELD_STACK = 'grid min-w-0 content-start gap-at-l3';
/** Hilfe unter dem Feld: 11 px leise */
export const FIELD_HELP = 'text-at-einheit leading-[1.3] text-at-text-3';

/** Meldung am Feld (G7 .at-fehlerzeile): 11 px mit Symbol, Farbe nach Bedeutung */
export const MESSAGE_BASE = 'flex min-w-0 items-start gap-at-l4 text-at-einheit leading-[1.3]';
export const MESSAGE_TONES = {
  fehler: 'text-at-gefahr',
  warn: 'text-at-warn',
  hinweis: 'text-at-text-3',
  gut: 'text-at-gut',
};
export const MESSAGE_ICONS = {
  fehler: 'triangle-exclamation',
  warn: 'circle-exclamation',
  hinweis: 'circle-info',
  gut: 'check',
};

/** Liste in einem Aufklappfeld (Auswahl mit Suche, G7): Zeilen wie das Menü B3, Überfahren und aktiv --at-wahl */
export const LIST_POPUP = 'fixed inset-auto m-0 z-90 grid min-w-0 max-h-[calc(100dvh-1rem)] content-start overflow-hidden text-at-text border border-at-rand rounded-at-r2 bg-at-flaeche py-at-l4 shadow-at-menue';
export const LIST_OPTION =
  'grid min-h-at-zeile grid-cols-[calc(1.125rem*var(--at-faktor))_minmax(0,1fr)_auto] items-center gap-x-at-l8 px-at-l12 py-at-l3 text-at-basis text-at-text cursor-default select-none';
export const LIST_OPTION_ACTIVE = 'bg-at-wahl';
