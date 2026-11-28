// Gemeinsame Klassenlisten der Gruppe actions (Vorgabe A1, A6). Ganze Zeichenketten, damit Tailwind sie findet.
// Lehre 1: keine Liste enthält eine Breite. Volle Breite kommt nur über BLOCK; Bauteile mit festen Maßen
// (Symbolknopf, Schließen) nehmen BLOCK nie.
// Fokus ohne Ring: jede Knopfart trägt Hover und Fokus als Flächenwechsel in ihrer Hilfsklasse (styles/base.css).
// Gesperrt reagiert nicht auf Hover (die Hilfsklassen prüfen :disabled und aria-disabled).

import { TOUCH_TARGET, TOUCH_TARGET_WIDE } from '../helpers/classes.js';

/** Gesperrt (A1): Deckkraft 0,5, Zeiger normal; Verweise sperren über aria-disabled ohne Zeiger */
export const DISABLED =
  'disabled:cursor-default disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:cursor-default aria-disabled:opacity-50';

/** Kern aller Knöpfe ohne Ausrichtung und Gewicht: Zeile, Lücke 8 px, 1 px Rand, Ecke 4 px, kein Umbruch, kein Übergang */
export const BUTTON_CORE =
  'relative inline-flex shrink-0 items-center gap-2 rounded-dr-r2 border font-dr whitespace-nowrap no-underline cursor-pointer select-none';
/** Gemeinsamer Aufbau der Knöpfe: Kern, mittig, Schrift 600 (Symbolknopf, Schließen, Umschalter) */
export const BUTTON_BASE = `${BUTTON_CORE} justify-center font-semibold`;
/** Ausrichtung und Gewicht je Knopfart: Kopfknöpfe linksbündig mit 500 (Vorgabe B2), alle anderen mittig mit 600 */
export const BUTTON_LAYOUT = {
  standard: 'justify-center font-semibold',
  primary: 'justify-center font-semibold',
  quiet: 'justify-center font-semibold',
  danger: 'justify-center font-semibold',
  dangerSolid: 'justify-center font-semibold',
  header: 'justify-start font-medium',
  status: 'justify-start font-medium',
};

/** Knopfarten in Ruhe, Hover und Fokus (Hilfsklassen in styles/base.css) */
export const BUTTON_VARIANTS = {
  // Standard: --dr-flaeche-2, Rand --dr-rand, Hover --dr-karte-3
  standard: 'dr-knopf-standard',
  // Primär: Akzentfläche, Hover heller (brightness 1,08); Festlegung 7.2: bleibt Petrol
  primary: 'dr-knopf-primaer',
  // Still: durchsichtig, Schrift --dr-text-2, Hover --dr-flaeche-2
  quiet: 'dr-knopf-still',
  // Gefahr (Festlegung 7.3, 7.5): Schrift --dr-gefahr auf --dr-gefahr-weich, Rand neutral, behält beim Überfahren die Farbe
  danger: 'dr-knopf-gefahr',
  // Gefahr voll (Endgültig löschen): Grund --dr-gefahr, Schrift hell (--dr-flaeche), Hover heller, Fokus eine Stufe
  // zur Schrift hin; nur für die letzte, nicht umkehrbare Bestätigung
  dangerSolid:
    'border-transparent bg-dr-gefahr text-dr-flaeche hover:not-disabled:not-aria-disabled:brightness-[1.08] focus-visible:not-disabled:bg-[color-mix(in_srgb,var(--dr-gefahr)_78%,var(--dr-text)_22%)]',
  // Kopfknopf (Kopfleiste B2): randlos, durchsichtig, Schrift --dr-text; Hover --dr-flaeche-2, Fokus weicher Akzent
  header:
    'border-transparent bg-transparent text-dr-text hover:not-disabled:not-aria-disabled:bg-dr-flaeche-2 focus-visible:not-disabled:bg-dr-akzent-weich focus-visible:not-disabled:text-dr-akzent',
  // Zustandsknopf im Kopf (Leitstelle): wie der Kopfknopf, mit neutralem Rand --dr-rand (kein Akzentrahmen)
  status:
    'border-dr-rand bg-transparent text-dr-text hover:not-disabled:not-aria-disabled:bg-dr-flaeche-2 focus-visible:not-disabled:bg-dr-akzent-weich focus-visible:not-disabled:text-dr-akzent',
};

/** Gedrückt (aria-pressed): --dr-akzent-weich, Schrift Akzent, kein Rand; Hover bleibt im Akzentgrund (Festlegung 7.10) */
export const BUTTON_PRESSED = 'dr-knopf-gedrueckt';

/** Höhe, Innenrand und Schrift je Größe (mit Text); klein hat bei grobem Zeiger eine unsichtbar größere Tippfläche */
export const BUTTON_SIZES = {
  // klein: 28 px (--dr-h1), Innenrand 8 px, Schrift --dr-marke
  sm: `h-dr-h1 px-2 text-dr-marke ${TOUCH_TARGET}`,
  // Standard: 36 px (--dr-h2), Innenrand 12 px, Schrift --dr-klein
  md: 'h-dr-h2 px-3 text-dr-klein',
  // groß: 44 px (--dr-h3), Innenrand 16 px, Grundschrift (Webfassung, Telefon)
  lg: 'h-dr-h3 px-4 text-dr-gross',
};

/** Quadratisch mit festen Maßen (Symbolknopf, Schließen), nie mit BLOCK */
export const SQUARE_SIZES = {
  // im Schildchen (Chip): 20 x 20
  xs: `size-5 text-dr-marke ${TOUCH_TARGET}`,
  // klein: 28 x 28
  sm: `size-dr-h1 text-dr-marke ${TOUCH_TARGET}`,
  // Standard: 36 x 36
  md: 'size-dr-h2 text-dr-klein',
  // groß: 44 x 44
  lg: 'size-dr-h3 text-dr-gross',
};

/** Winziger Quadratknopf 20 x 20 mit Tippfläche 44 x 44 px bei grobem Zeiger und am Telefon (Schließen im Chip) */
export const SQUARE_XS_WIDE = `size-5 text-dr-marke ${TOUCH_TARGET_WIDE}`;

/** Volle Breite, nur für Knöpfe mit Text */
export const BLOCK = 'w-full';

/** Knopfreihe (.knoepfe): umbrechend mit 8 px Abstand */
export const BUTTON_ROW = 'flex flex-wrap items-center gap-2';

/** Segment (A6): Schiene --dr-flaeche-2 mit 1 px Rand, Innenrand und Lücke 2 px; bricht um statt zu kürzen */
export const SEGMENT_TRACK = 'max-w-full flex-wrap gap-0.5 rounded-dr-r2 border border-dr-rand bg-dr-flaeche-2 p-0.5';
/** Teile gleich breit (flex: 1 0 0, min-width: max-content), Ecke 3 px */
export const SEGMENT_PART =
  'relative inline-flex min-w-max flex-[1_0_0] items-center justify-center gap-2 rounded-dr-r1 border-0 px-2 font-dr whitespace-nowrap cursor-pointer select-none';
/** Teilhöhe: Standard 30 px (Außenhöhe 36), klein 22 px (Außenhöhe 28, Höhenleiter), groß 38 px (Außenhöhe 44, Telefon,
    Grundschrift); bei grobem Zeiger mindestens 40 px (5.2) */
export const SEGMENT_SIZES = {
  lg: 'h-[calc(var(--dr-h3)-6px)] px-3 text-dr-gross',
  md: 'h-[calc(var(--dr-h2)-6px)] text-dr-klein pointer-coarse:h-[calc(var(--dr-h2)-4px)]',
  sm: 'h-[calc(var(--dr-h1)-6px)] text-dr-marke',
};
/** ungewählt: durchsichtig, 500; gewählt: Tafelfläche, Schrift Akzent 600, ruhiger neutraler Schatten (ohne Ring) */
export const SEGMENT_IDLE = 'dr-segment-teil';
export const SEGMENT_ACTIVE = 'dr-segment-gewaehlt';

/** Verweis (Abschnitt 4 link): Schrift 600, Ecke 3 px für die Fokusfläche, Fokus als Fläche (dr-fokus), nie als Ring */
export const LINK_BASE = 'rounded-dr-r1 font-semibold cursor-pointer dr-fokus';
/** Unterstrich 1 px mit 2 px Abstand, beim Überfahren 2 px (nur am Wort) */
export const LINK_UNDERLINE = 'underline decoration-1 underline-offset-2 hover:decoration-2';
/** Töne: Akzent, oder leise in Nebenschrift (Hover Haupttext) */
export const LINK_TONES = {
  accent: 'text-dr-akzent',
  quiet: 'text-dr-text-2 hover:text-dr-text',
};
/** Gesperrter Verweis: leise, ohne Unterstrich, ohne Zeiger */
export const LINK_DISABLED = 'text-dr-text-3 no-underline cursor-default pointer-events-none';
/** Verweis mit Symbol: Zeile mit 4 px Lücke, Unterstrich nur am Wort (group für den Hover), kein Umbruch */
export const ICON_LINK = 'group inline-flex items-baseline gap-1 whitespace-nowrap no-underline';
