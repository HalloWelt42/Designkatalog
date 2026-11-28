// Gemeinsame Klassenlisten der Gruppe actions (Vorgabe B1, B2, B14, B16, B17, C1, C2, C10, C19, C21).
// Ganze Zeichenketten, damit Tailwind sie findet. Maße kommen aus der Größenleiter (--ki-griff usw.), daher hat
// jede Taste am Telefon, Tablet und Rechner ihre Fassung, ohne eigene Bauteile.
// Lehre 1: keine Liste enthält eine Breite. Volle Breite kommt nur über BLOCK; Tasten mit festen Maßen
// (Symbolknopf, Schließen) nehmen BLOCK nie.
// Fokus ohne Ring: jede Tastenart trägt Hover und Fokus als Fläche in ihrer Hilfsklasse (styles/base.css).
// ki-taste: Druck-Schrumpf am Handy, gesperrt ohne Hover und Druck, Deckkraft 0,45.

/** Kern aller Knöpfe: Zeile, 1 px Rand, Ecke 4; Lücke, Gewicht und Zeilenhöhe kommen mit der Größe (BUTTON_SIZES,
 * BUTTON_STACKED), damit nie zwei Listen dieselbe Eigenschaft setzen */
export const BUTTON_CORE =
  'ki-taste relative inline-flex shrink-0 items-center justify-center rounded-ki-2 border font-ki-text text-center no-underline cursor-pointer select-none';

/** Knopfarten (B1, C1, Ersatz 1.15) */
export const BUTTON_VARIANTS = {
  // Standard: Papier, Rand --ki-feld-rand, Hover --ki-papier-weich (Rechner)
  standard: 'ki-knopf-standard',
  // Haupt (primaer): Tintenfläche, Hover und Fokus --ki-tinte-weich
  primary: 'ki-knopf-tinte',
  // Messing (zweiter Knopf, "Code zuweisen"): Messingfläche ohne Rand
  brass: 'ki-knopf-messing',
  // still (Abbrechen): durchsichtig, Hover --ki-papier-tief
  quiet: 'ki-knopf-still',
  // Gefahr (Löschen): Rand neutral, Ochsenblutfläche getönt, Schrift Ochsenblut 600
  danger: 'ki-knopf-gefahr',
};

/** Gedrückt, gewählt, an (aria-pressed): Tintenfläche 600 */
export const BUTTON_PRESSED = 'ki-knopf-gedrueckt';

/** Höhe, Innenrand und Schrift je Größe: klein (44 / 28), Grund (48 / 34), Haupt (56 / 34, groß 600) */
export const BUTTON_SIZES = {
  sm: 'min-h-ki-griff-klein gap-2 px-ki-knopf-klein-innen py-1 text-ki-klein font-medium leading-(--ki-knopf-zeile)',
  md: 'min-h-ki-griff gap-2 px-ki-knopf-innen py-2 text-ki-knopf font-medium leading-(--ki-knopf-zeile)',
  lg: 'min-h-ki-haupt gap-2 px-ki-knopf-innen py-2 text-ki-gross font-semibold leading-(--ki-knopf-zeile)',
};
/** gestapelt (B18 .h-mengenknopf): am Telefon Symbol über dem Wort, 64 hoch, Schrift klein 600, die ganze Fläche ist
 * die Tippfläche; am Tablet und Rechner wie der kleine Knopf in einer Zeile (Größenleiter --ki-stapel-*) */
export const BUTTON_STACKED =
  'min-h-(--ki-stapel-hoehe) gap-(--ki-stapel-luecke) px-(--ki-stapel-innen-x) py-2 text-ki-klein font-semibold leading-[1.15] whitespace-nowrap [flex-direction:var(--ki-stapel-richtung)]';
/** auf einer Tintenfläche (Meldung, Auswahlleiste): ohne Rand und Fläche, Schrift Messing auf Tinte 600; Hover leicht
 * aufgehellte Tinte, Fokus weichere Tintenfläche mit Papierschrift (1.13, 1.15) */
export const BUTTON_ON_INK =
  'border-transparent bg-transparent text-ki-messing-auf-tinte hover:not-disabled:bg-ki-auf-tinte-flaeche focus-visible:bg-ki-tinte-weich focus-visible:text-ki-auf-tinte';
/** auf Tinte mit Fläche (Auswahlleiste, Abspielleiste: C27, 1.15): Fläche --ki-auf-tinte-flaeche ohne Rand */
export const BUTTON_ON_INK_FILL = 'ki-knopf-auf-tinte';
/** gedrückt auf Tinte: Papierfläche mit Tintenschrift 600 */
export const BUTTON_PRESSED_ON_INK = 'ki-knopf-gedrueckt-tinte';
/** Art des Knopfs aus pressed und onInk (true: still auf Tinte, 'flaeche': mit Fläche), eine Wahrheit für alle Tasten */
export function inkLook(/** @type {boolean | undefined} */ pressed, /** @type {boolean | 'flaeche'} */ onInk, /** @type {string} */ rest, still = BUTTON_ON_INK) {
  if (onInk) return pressed ? BUTTON_PRESSED_ON_INK : onInk === 'flaeche' ? BUTTON_ON_INK_FILL : still;
  return pressed ? BUTTON_PRESSED : rest;
}
/** Symbol im Knopf: am Rechner 14 px, am Handy wie die Schrift */
export const BUTTON_ICON = 'text-ki-knopf-icon';

/** Volle Breite, nur für Knöpfe mit Text (am Handy .breit, .haupt) */
export const BLOCK = 'w-full';

/** Symbolknopf (B2, C2): quadratisch, feste Maße 48 / 34, klein 44 / 28; Symbol --ki-icon */
export const ICON_BUTTON_CORE = 'ki-taste relative inline-grid shrink-0 place-items-center rounded-ki-2 border text-ki-icon cursor-pointer select-none';
export const ICON_BUTTON_SIZES = {
  sm: 'size-ki-griff-klein',
  md: 'size-ki-griff',
};
export const ICON_BUTTON_VARIANTS = {
  // Papier weich mit Rand --ki-papier-linie, Hover --ki-papier-tief
  standard: 'ki-symbol-standard',
  // nackt: ohne Fläche und Rand (Kopf, Blatt- und Fensterkopf)
  bare: 'ki-symbol-nackt',
};
/** Symbolknopf still auf Tinte (Abspielleiste): ohne Fläche, Symbol in --ki-auf-tinte, Hover getönt, Fokus weichere Tinte */
export const ICON_BUTTON_ON_INK =
  'border-transparent bg-transparent text-ki-auf-tinte hover:not-disabled:bg-ki-auf-tinte-flaeche focus-visible:bg-ki-tinte-weich focus-visible:text-ki-auf-tinte';
/** an (aktiv): Tintenfläche; Gehirn-Schalter an: Messingfläche */
export const ICON_BUTTON_ON = { ink: 'ki-knopf-gedrueckt', brass: 'ki-symbol-messing' };
/** Hilfe: Symbol in --ki-hilfe (nur in Ruhe; Hover und Fokus nehmen ihre Schrift) */
export const ICON_BUTTON_HELP = 'not-focus-visible:text-ki-hilfe';

/** Schließen klein (Pille): Kreis 16 px, Hover --ki-papier-tief; Tippfläche 44 x 44 unsichtbar bei grobem Zeiger und am Telefon */
export const CLOSE_XS =
  "ki-taste relative inline-grid size-4 shrink-0 place-items-center rounded-full text-ki-icon-klein text-ki-tinte-leise cursor-pointer hover:not-disabled:bg-ki-papier-tief hover:not-disabled:text-ki-tinte focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-11 pointer-coarse:after:-translate-1/2 pointer-coarse:after:content-[''] max-[37.4375rem]:after:absolute max-[37.4375rem]:after:top-1/2 max-[37.4375rem]:after:left-1/2 max-[37.4375rem]:after:size-11 max-[37.4375rem]:after:-translate-1/2 max-[37.4375rem]:after:content-['']";

/** Knopfreihe: umbrechend mit 8 px Abstand */
export const BUTTON_ROW = 'flex flex-wrap items-center gap-2';
/** Fuß zweigeteilt (h-fuss.zweigeteilt): zwei gleich breite Spalten, links Nebenknopf, rechts Hauptknopf */
export const BUTTON_SPLIT = 'grid grid-cols-2 gap-2 [&>*]:w-full';
/** senkrechte Reihe (Mengenknöpfe untereinander) */
export const BUTTON_COLUMN = 'flex flex-col items-stretch gap-2';

/** Wahlreihe (B16, C10): Schiene Papier weich mit Rand, gleich breite Teile */
export const SEGMENT_TRACK =
  'grid auto-cols-[minmax(0,1fr)] grid-flow-col gap-(--ki-wahlreihe-innen) rounded-ki-wahlreihe border border-ki-papier-linie bg-ki-papier-weich p-ki-wahlreihe-innen';
/** zwei je Reihe in schmalen Spalten (.r-wahlreihe.zwei) */
export const SEGMENT_TRACK_TWO =
  'grid grid-cols-2 gap-(--ki-wahlreihe-innen) rounded-ki-wahlreihe border border-ki-papier-linie bg-ki-papier-weich p-ki-wahlreihe-innen';
/** Wahl: 44 / 28 hoch, Schrift klein, Ecke 4 / 2 */
export const SEGMENT_PART =
  'ki-taste relative inline-flex min-h-ki-griff-klein min-w-0 items-center justify-center gap-2 rounded-ki-wahl px-ki-wahl-innen text-ki-klein leading-tight cursor-pointer select-none';
export const SEGMENT_IDLE = 'ki-wahl';
export const SEGMENT_ACTIVE = 'ki-wahl-aktiv';

/** Pillen als Wahl (B14 .h-pille.wahl, C19): umbrechende Reihe, Pille 44 / 28 hoch, voll gerundet */
export const PILL_ROW = 'flex flex-wrap items-center gap-2';
export const PILL_PART =
  'ki-taste relative inline-flex min-h-ki-griff-klein items-center gap-2 rounded-ki-voll border px-4 text-ki-klein font-medium whitespace-nowrap cursor-pointer select-none';
export const PILL_IDLE = 'ki-pille-wahl';
export const PILL_ACTIVE = 'ki-pille-wahl-aktiv';

/** Halten-Knopf (B17, C21): Ochsenblutfläche, Haupthöhe 56 / 34, Schrift groß 600 / klein 600. Nie breiter als sein
 * Behälter: reicht der Platz nicht (Blatt, große Schrift), bricht die Beschriftung zwischen den Wörtern um */
export const HOLD_CORE =
  'ki-taste ki-halten relative inline-flex max-w-full items-center justify-center gap-3 rounded-ki-2 border min-h-ki-haupt px-ki-knopf-innen py-2 text-ki-halten font-semibold leading-tight cursor-pointer';
/** Beschriftung im Halten-Knopf: umbrechend, ausgewogen, lange Wörter brechen notfalls */
export const HOLD_LABEL = 'min-w-0 text-center text-balance [overflow-wrap:break-word]';
export const HOLD_RING = 'ki-halten-ring';

/** Auswahlleiste (C27 .r-auswahlleiste): Tintenband, Ecke 4, Innenrand 8 / 8 / 8 / 16, Schrift klein; eine umbrechende
 * Zeile: die Zahl füllt den Platz und bricht nie um, die Knöpfe stehen rechts; reicht der Platz nicht, rücken sie in
 * die nächste Zeile und füllen sie (schmal, Telefon im Fuß) */
export const SELECTION_BAR =
  'flex flex-wrap items-center gap-x-3 gap-y-2 rounded-ki-2 bg-ki-tinte py-2 pr-2 pl-4 text-ki-klein text-ki-auf-tinte';
export const SELECTION_BAR_COUNT = 'grow font-semibold whitespace-nowrap ki-zahl';
export const SELECTION_BAR_ACTIONS = 'flex flex-wrap items-center gap-2 @max-[30rem]:grow @max-[30rem]:[&>*]:grow';

/** Verweis (B9 .h-link, C9 .r-link): Messingschrift 600, Fokus als Messingfläche, nie Ring */
export const LINK_CORE = 'rounded-ki-1 font-semibold underline-offset-3 cursor-pointer transition-colors duration-(--ki-dauer)';
/** allein stehend ("Alle ansehen", "Menge ändern"): Textknopf, am Telefon 44 hoch in Grundschrift, am Rechner 13 px,
 * Unterstrich nur beim Überfahren (Vorgabe C9, Abschnitt 7 Frage 2) */
export const LINK_STANDALONE = 'inline-flex min-h-ki-verweis items-center gap-2 text-ki-verweis no-underline hover:underline';
/** im Fließtext: erbt die Schriftgröße, immer unterstrichen */
export const LINK_INLINE = 'underline decoration-1';
/** Töne: Messing (Vorgabe), Tinte, leise, auf Tinte (Meldung, Scanner: --ki-messing-auf-tinte) */
export const LINK_TONES = {
  messing: 'text-ki-messing-schrift focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing',
  tinte: 'text-ki-tinte focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing',
  leise: 'text-ki-tinte-leise focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing',
  aufTinte: 'text-ki-messing-auf-tinte focus-visible:bg-ki-tinte-weich focus-visible:text-ki-auf-tinte',
};
/** gesperrter Verweis: kein Ziel, kein Hover, Deckkraft 0,45 */
export const LINK_DISABLED = 'pointer-events-none cursor-default opacity-45 no-underline';

/** Hilfepunkt (B9, C9): das blaue i; Rechner Kreis 18, Hover --ki-hilfe-flaeche; Telefon Tippfläche 44, Platzbedarf
 * in der Zeile nur das Zeichen (negativer Außenrand) */
export const HELP_DOT =
  'ki-taste relative inline-grid size-ki-hilfepunkt m-(--ki-hilfepunkt-rand) shrink-0 place-items-center rounded-full align-middle text-ki-icon text-ki-hilfe cursor-pointer hover:not-disabled:bg-ki-hilfe-flaeche focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';
