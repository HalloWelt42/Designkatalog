// Gemeinsame Klassenlisten der Gruppe forms (Vorgabe A2 bis A5, C1, C3, D2, D3 und Abschnitt 4).
// Ganze Zeichenketten, damit Tailwind sie findet; nie aus Teilen zusammengesetzt.
// Lehre 1: keine Liste enthält eine Breite. Volle Breite kommt nur über FIELD_BLOCK; Teile mit festen Maßen
// (Einmalcode-Kästchen, Haken, Schalter, Kalendertage) nehmen sie nie.
// Fokus ohne Ring (Festlegung des Nutzers): Felder zeigen den Fokus über einen kräftigeren Grund und den Rand
// --dr-rand-stark (FOCUS_FIELD), Haken und Schalter über die Fläche ihrer Beschriftung.

import { FOCUS_FIELD } from '../helpers/classes.js';
import { ART_TINT_STRONG, ART_TEXT } from '../foundations/arten.js';

/**
 * Feld (A2): 1 px Rand --dr-rand-feld, Ecke 4 px, Füllung --dr-feld, Grundschrift; Höhe und Innenrand je Größe (FIELD_SIZES).
 * Bei grobem Zeiger mindestens 16 px Schrift, damit das Telefon beim Fokus nicht vergrößert (5.2).
 * Fehler (aria-invalid) und Warnung (data-warn): Rand bleibt neutral, das Feld bekommt den weichen Gefahr- bzw.
 * Warngrund, auch im Fokus; die Meldung mit Symbol steht darunter (harte Regel: keine farbigen Rahmen).
 * Gesperrt: Rand --dr-rand, Grund --dr-feld-aus, Schrift --dr-text-3.
 */
export const FIELD_BASE = `min-w-0 rounded-dr-r2 border border-dr-rand-feld bg-dr-feld font-dr text-dr-gross leading-[1.35] text-dr-text placeholder:text-dr-text-3 pointer-coarse:text-[max(16px,var(--dr-gross))] ${FOCUS_FIELD} aria-invalid:bg-dr-gefahr-weich aria-invalid:focus:bg-dr-gefahr-weich data-warn:bg-dr-warn-weich data-warn:focus:bg-dr-warn-weich disabled:cursor-default disabled:border-dr-rand disabled:bg-dr-feld-aus disabled:text-dr-text-3 [&[readonly]]:bg-dr-feld-aus`;

/** Volle Breite des Felds (A2: width 100 %), eigene Liste */
export const FIELD_BLOCK = 'w-full';

/** Höhe und Innenrand der einzeiligen Felder: Höhenleiter 28, 36, 44 px; seitlich 8 bzw. 12 px, oben und unten 0 */
export const FIELD_SIZES = {
  sm: 'h-dr-h1 py-0 px-2',
  md: 'h-dr-h2 py-0 px-3',
  lg: 'h-dr-h3 py-0 px-3',
};

/** Zahlen im Feld (Zahlenfeld, Datum, Einmalcode): Chakra Petch, Zahlenfeld ohne Pfeilchen */
export const FIELD_NUMERIC =
  'dr-zahl [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-inner-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0';
/** Pfade und Muster im Feld: Systemschrift für Code */
export const FIELD_CODE = 'font-dr-code';

/** Textbereich (A2): Innenrand 8 px 12 px, Zeilenhöhe 1,4, nur senkrecht ziehbar */
export const TEXTAREA = 'block px-3 py-2 leading-[1.4] resize-y';

/**
 * Auswahl (A2): eigener flacher Pfeil aus zwei Verläufen (Winkel nach unten, 0,3rem), kein Systempfeil,
 * rechts 2rem frei, lange Werte mit Auslassung; gesperrt Pfeil in --dr-text-3.
 */
export const SELECT =
  'appearance-none cursor-pointer truncate pr-8 bg-[linear-gradient(45deg,transparent_50%,var(--dr-text-2)_50%),linear-gradient(135deg,var(--dr-text-2)_50%,transparent_50%)] bg-[position:calc(100%-1rem)_52%,calc(100%-0.7rem)_52%] bg-[size:0.3rem_0.3rem,0.3rem_0.3rem] bg-no-repeat disabled:bg-[linear-gradient(45deg,transparent_50%,var(--dr-text-3)_50%),linear-gradient(135deg,var(--dr-text-3)_50%,transparent_50%)]';

/** Haken (A4): 18 x 18 px, 1,5 px Rand --dr-rand-stark, Ecke 3 px; an: Akzentfläche (Rand durchsichtig, die Fläche
 * reicht darunter) mit Haken als Bild; teilweise: Strich 55 % x 2 px */
export const CHECKBOX =
  'm-0 inline-grid size-[1.125rem] flex-none cursor-pointer appearance-none place-items-center rounded-dr-r1 border-[1.5px] border-dr-rand-stark bg-dr-feld p-0 align-middle text-transparent shadow-none focus:shadow-none focus:outline-none focus:ring-0 focus-visible:bg-dr-akzent-weich checked:border-transparent checked:bg-dr-akzent checked:bg-(image:--dr-haken) checked:bg-center checked:bg-[size:100%_100%] checked:bg-no-repeat checked:focus-visible:bg-dr-akzent-fokus indeterminate:border-transparent indeterminate:bg-dr-akzent indeterminate:bg-[image:linear-gradient(var(--dr-auf-akzent),var(--dr-auf-akzent))] indeterminate:bg-center indeterminate:bg-[size:55%_2px] indeterminate:bg-no-repeat indeterminate:focus-visible:bg-dr-akzent-fokus disabled:cursor-default disabled:opacity-50';

/** Optionsfeld (Abschnitt 4 radio): wie der Haken, rund; gewählt Akzentfläche mit Punkt 6 px in --dr-auf-akzent (kein Ring) */
export const RADIO =
  'm-0 inline-grid size-[1.125rem] flex-none cursor-pointer appearance-none place-items-center rounded-full border-[1.5px] border-dr-rand-stark bg-dr-feld p-0 align-middle text-transparent shadow-none focus:shadow-none focus:outline-none focus:ring-0 focus-visible:bg-dr-akzent-weich checked:border-transparent checked:bg-[image:radial-gradient(var(--dr-auf-akzent)_0_3px,var(--dr-akzent)_3.5px)] checked:bg-dr-akzent checked:focus-visible:bg-[image:radial-gradient(var(--dr-auf-akzent)_0_3px,var(--dr-akzent-fokus)_3.5px)] disabled:cursor-default disabled:opacity-50';

/**
 * Beschriftung um Haken, Optionsfeld oder Schalter (A5 .schalter): Zeile 28 px, Lücke 8 px, 14 px, ganze Fläche klickbar.
 * Fokus des Teils zeigt sich als Fläche und Schrift der ganzen Beschriftung; gesperrt leise Schrift ohne Zeiger, das Teil selbst Deckkraft 0,5.
 */
export const CHOICE_LABEL =
  '-mx-1.5 inline-flex min-h-dr-h1 cursor-pointer items-center gap-2 rounded-dr-r2 px-1.5 text-dr-klein text-dr-text has-[:focus-visible]:bg-dr-akzent-weich has-[:focus-visible]:text-dr-akzent has-[:disabled]:cursor-default has-[:disabled]:text-dr-text-3';

/** Bezeichnung einer Formtabelle (C1 .bez): 14 px 600 Nebentext */
export const FORM_LABEL = 'text-dr-klein font-semibold text-dr-text-2';

/** Sichtbare Hilfe unter dem Feld (Abschnitt 4 field): 13 px Nebentext */
export const HELP = 'text-dr-marke text-dr-text-2';

/** Feldmeldung (.problem.klein): Gefahrfarbe, Symbol davor; Warnung in Bernstein */
export const MESSAGE_TONES = {
  gefahr: 'text-dr-gefahr',
  warn: 'text-dr-warn',
};
export const MESSAGE = 'flex items-baseline gap-2 text-dr-klein';

/** Schwebende Liste (Auswahl mit Suche, Kalender): Tafel mit schwebendem Schatten, Innenrand 4 px */
export const FLOATING = 'absolute top-[calc(100%+6px)] left-0 z-20 rounded-dr-r3 border border-dr-rand bg-dr-flaeche p-1 shadow-dr-schwebend';
/** Eintrag einer Liste (.eintrag): 36 px, Ecke 4 px, 14 px */
export const OPTION = 'flex min-h-dr-h2 cursor-pointer items-center gap-2 rounded-dr-r2 px-2 text-dr-klein select-none';
/** Eintrag unter Tastatur oder Zeiger */
export const OPTION_ACTIVE = 'bg-dr-flaeche-2';
/** geltender Wert: weicher Akzent, Schrift Akzent 600 */
export const OPTION_SELECTED = 'bg-dr-akzent-weich text-dr-akzent font-semibold';

/** Ablegefläche (Abschnitt 4 file-input): Leerzustand mit gestricheltem Rand 1,5 px --dr-rand-stark, Ecke 6 px */
export const DROPZONE =
  'grid justify-items-center gap-2 rounded-dr-r3 border-[1.5px] border-dashed px-4 py-10 text-center';
/** in Ruhe: Tafelfläche, Nebentext */
export const DROPZONE_IDLE = 'bg-dr-flaeche text-dr-text-2';
/** beim Ziehen: Fläche weicher Akzent, Schrift Akzent */
export const DROPZONE_OVER = 'bg-dr-akzent-weich text-dr-akzent';
/** im Fehler: weicher Gefahrgrund, Rand bleibt neutral */
export const DROPZONE_ERROR = 'bg-dr-gefahr-weich text-dr-text-2';

/** Endungskachel (C3): 36 px, Raster Symbol 1rem, Endung, Zahl; Lücke 6 px, Rand der Grundregel, Tafelfläche */
export const TILE =
  'relative grid h-dr-h2 min-w-0 cursor-pointer grid-cols-[1rem_minmax(0,1fr)_auto] items-center gap-1.5 rounded-dr-r2 border border-dr-rand px-2 text-left font-dr text-dr-klein font-semibold select-none disabled:cursor-default disabled:opacity-50';
/** ungewählt: Tafelfläche, Hover --dr-karte-3, Fokus weicher Akzent */
export const TILE_IDLE =
  'bg-dr-flaeche text-dr-text enabled:hover:bg-dr-karte-3 focus-visible:bg-dr-akzent-weich focus-visible:text-dr-akzent';
/**
 * gewählt (ohne Ring): Tönung 14 % der Artfarbe, Schrift in Artfarbe 600, ruhiger neutraler Schatten;
 * Hover und Fokus eine Stufe kräftiger getönt
 */
export const TILE_SELECTED = `${ART_TINT_STRONG} ${ART_TEXT} shadow-dr-ruhig enabled:hover:bg-[color-mix(in_srgb,var(--dr-f)_22%,var(--dr-flaeche))] focus-visible:bg-[color-mix(in_srgb,var(--dr-f)_30%,var(--dr-flaeche))]`;
/** Kachel "mehr": Zweitfläche, Nebentext */
export const TILE_MORE =
  'bg-dr-flaeche-2 text-dr-text-2 enabled:hover:bg-dr-karte-3 focus-visible:bg-dr-akzent-weich focus-visible:text-dr-akzent';
/** Raster der Kacheln: gleich groß, mindestens 100 px, Lücke 6 px */
export const TILE_GRID = 'grid grid-cols-[repeat(auto-fill,minmax(min(6.25rem,100%),1fr))] gap-1.5';

/** Teilfeld (D3): Bezeichnung in fester Spalte 40 px, Feld daneben */
export const PART = 'grid min-w-0 grid-cols-[var(--dr-teil-b)_minmax(0,1fr)] items-center gap-2';
export const PART_LABEL = 'text-dr-marke text-dr-text-2';
