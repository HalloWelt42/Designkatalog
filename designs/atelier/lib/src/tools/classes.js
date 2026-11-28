// Gemeinsame Klassenlisten der Gruppe tools (Vorgabe A4). Ganze Zeichenketten, damit Tailwind sie findet.

import { FOCUS_FIELD_WITHIN } from '../helpers/classes.js';

/** Zahlfeld .be-wert: 20 px, --at-feld, Rand 1 px --at-rand, ohne Ecke; mit Schreibmarke --at-flaeche-2 (Abweichung A4) */
export const VALUE_FIELD = `inline-flex h-at-klein min-w-0 shrink-0 items-center border border-at-rand bg-at-feld ${FOCUS_FIELD_WITHIN}`;
/** Fehler (G7 .be-wert.fehler): getönter Grund statt farbigem Rand */
export const VALUE_FIELD_ERROR = 'bg-at-feld-fehler focus-within:bg-at-feld-fehler';
/** Zahl im Feld: rechtsbündig, Chakra Petch 12 px, Innenrand 3 px */
export const VALUE_INPUT = 'w-full text-right font-at-zahl text-at-zahl tabular-nums px-at-l3';
/** Einheit: 11 px leise, rechts 4 px */
export const VALUE_UNIT = 'pr-at-l4 text-at-einheit text-at-text-3 whitespace-nowrap';
/** Beschriftung zum Ziehen (.be-zieh): Zeiger ew-resize, --at-text-2, beim Überfahren und Ziehen --at-text */
export const DRAG_LABEL = 'min-w-0 cursor-ew-resize truncate whitespace-nowrap text-at-text-2 select-none hover:text-at-text data-zieht:text-at-text';

/** Breiten der Zahlfelder je Ort (A4, Vorschlag .b46 bis .b70), mal --at-faktor */
export const VALUE_WIDTHS = {
  b46: 'w-[calc(2.875rem*var(--at-faktor))]', // Optionsleiste
  b48: 'w-[calc(3rem*var(--at-faktor))]', // Reglerzeile
  b50: 'w-[calc(3.125rem*var(--at-faktor))]', // Winkel
  b52: 'w-[calc(3.25rem*var(--at-faktor))]', // Farbwähler
  b54: 'w-[calc(3.375rem*var(--at-faktor))]', // Texturregler
  b62: 'w-[calc(3.875rem*var(--at-faktor))]', // Maße
  b70: 'w-[calc(4.375rem*var(--at-faktor))]', // Zahl allein
  voll: 'w-full',
};

// ---------- Leisten, Werkzeuge, Tafeln (B4, B5, B9, B10, C4) ----------

/** Werkzeugleiste je Ort: leiste (Optionsleiste, 36 px, --at-leiste, Linie unten), fuss (Tafelfuß, --at-flaeche, Linie
 *  oben, rechtsbündig, Lücke 1 px), frei (ohne Fläche). Alle brechen um, statt abzuschneiden. */
export const TOOLBAR = {
  leiste: 'flex min-h-at-optionen min-w-0 flex-wrap items-center gap-x-at-l10 gap-y-at-l4 bg-at-leiste px-at-l8 py-at-l3 shadow-[0_1px_0_var(--at-rand)]',
  fuss: 'flex min-w-0 flex-wrap items-center justify-end gap-at-l1 bg-at-flaeche px-at-l4 py-at-l2 shadow-[inset_0_1px_0_var(--at-rand)]',
  frei: 'flex min-w-0 flex-wrap items-center gap-at-l2',
};
/** Option der Optionsleiste (.opt): Beschriftung --at-text-2, Lücke 6 px, nie geteilt */
export const OPTION = 'inline-flex flex-none items-center gap-at-l6 [&>.at-beschriftung]:text-at-text-2';
/** Werkzeugname (.werkzeugname): Symbol 24 x 24 auf --at-flaeche mit Rand --at-rand-stark, Wort 600 */
export const TOOL_NAME = 'inline-flex flex-none items-center gap-at-l6 pr-at-l4 font-semibold whitespace-nowrap';
export const TOOL_NAME_ICON =
  'grid size-at-reiter place-items-center rounded-at-r2 border border-at-rand-stark bg-at-flaeche text-at-zahl text-at-text';

/** Werkzeugspalte (B5 .wb-werkzeuge): 36 px, --at-leiste, Linie rechts; Werkzeug 30 x 28, Lücke 1 px */
export const TOOL_PALETTE = 'flex w-at-spalte min-h-0 flex-col items-center bg-at-leiste py-at-l4 shadow-[1px_0_0_var(--at-rand)]';
export const TOOL_PALETTE_GRIP =
  'mb-at-l4 grid h-at-l10 w-at-reiter shrink-0 place-items-center border-b border-at-rand-stark text-at-winzig text-at-text-3 cursor-grab';
/** Werkzeug (.wz): durchsichtig, Symbol --at-text-2 13 px, Überfahren und Fokus --at-hover; gewählt --at-wahl ohne Ring */
export const TOOL =
  'relative grid h-at-werkzeug-h w-at-werkzeug-b shrink-0 place-items-center rounded-at-r2 text-at-zeichen cursor-pointer select-none';
export const TOOL_IDLE = 'at-ikon';
export const TOOL_ON = 'at-knopf-an font-normal';
/** Dreieck unten rechts: weitere Werkzeuge in der Gruppe (.wz.mehr) */
export const TOOL_MORE =
  "after:absolute after:right-at-l2 after:bottom-at-l2 after:size-at-l5 after:bg-at-text-3 after:[clip-path:polygon(100%_0,100%_100%,0_100%)] after:content-['']";

/** Tafelgruppe (B10 .pgruppe) */
export const PANEL = 'flex min-h-0 min-w-0 flex-col bg-at-flaeche';
export const PANEL_FLOATING = 'shadow-at-tafel';
/** Reiterzeile (.p-reiterzeile): mindestens 26 px, --at-leiste, Linie unten; bricht bei großer Schrift um */
export const PANEL_TABS = 'flex min-h-at-reiterzeile min-w-0 flex-wrap items-stretch bg-at-leiste shadow-[inset_0_-1px_0_var(--at-rand)]';
/** Reiter (.p-reiter): Innenrand 8 px, --at-text-3, Trennlinie rechts als Schatten; aktiv mit der Fläche der Tafel, 600 */
export const PANEL_TAB =
  'flex min-h-at-reiterzeile items-center px-at-l8 whitespace-nowrap shadow-[inset_-1px_0_0_var(--at-rand)] cursor-pointer select-none';
export const PANEL_TAB_IDLE = 'text-at-text-3 hover:text-at-text-2 at-fokus';
export const PANEL_TAB_ON = 'bg-at-flaeche font-semibold text-at-text focus-visible:bg-at-hover';
/** Ablageziel beim Ziehen einer Tafel (Abweichung B10: Fläche statt gestrichelter Outline) */
export const PANEL_TAB_TARGET = 'bg-[color-mix(in_srgb,var(--at-hilfslinie)_25%,var(--at-leiste))]';
/** Inhalt (.p-inhalt): Innenrand 6 px 8 px, Lücke 4 px, rollt in sich */
export const PANEL_BODY = 'flex min-h-0 flex-col gap-at-l4 overflow-y-auto px-at-l8 py-at-l6 [&>*]:shrink-0';

/** Andockbereich (B9): Symbolleiste 34 px, Tafelspalte 280 px mal Faktor, Gruppen durch 1 px Lücke auf --at-rand */
export const DOCK = 'relative flex min-h-0 shadow-[-1px_0_0_var(--at-rand)]';
export const DOCK_SYMBOLS = 'flex w-at-symbolleiste shrink-0 flex-col items-center gap-at-l2 bg-at-leiste py-at-l4 shadow-[-1px_0_0_var(--at-rand)]';
export const DOCK_COLUMN = 'flex w-at-tafel min-h-0 shrink-0 flex-col gap-px overflow-hidden bg-at-rand';
export const DOCK_HEAD = 'flex h-at-l12 shrink-0 justify-end bg-at-leiste';
export const DOCK_HEAD_BUTTON =
  'grid h-at-l12 w-at-ikon-h place-items-center text-at-winzig text-at-text-3 cursor-pointer at-ikon';

/** Raster der Korrektur-Symbole (C4 .korrekturen) und der Farbfelder (C9): feste Zellen, Lücke 2 px */
export const ICON_GRID = 'grid grid-cols-[repeat(auto-fill,var(--at-b-werkzeug))] gap-at-l2';
export const SWATCH_GRID = 'grid grid-cols-[repeat(auto-fill,calc(1.625rem*var(--at-faktor)))] gap-at-l2';

/** Farbfeld (A9 .be-farbfeld): Rand --at-rand und helle Lichtkante innen (Farbprobe, kein Ring); Maße je Ort */
export const SWATCH = 'relative inline-block shrink-0 border border-at-rand bg-clip-padding shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)] cursor-default p-0';
export const SWATCH_SIZES = {
  feld: 'size-at-farbfeld', // 18 x 18 Optionsleiste
  tafel: 'h-at-feld w-[calc(1.625rem*var(--at-faktor))]', // 26 x 22 Tafel Farbfelder
  zuletzt: 'size-[calc(0.875rem*var(--at-faktor))]', // 14 x 14 zuletzt genutzt
};
/** leeres Farbfeld: durchsichtig mit rotem Schrägstrich (A9 .leer) */
export const SWATCH_EMPTY =
  'bg-[linear-gradient(to_top_right,transparent_46%,var(--at-sichtrahmen)_46%_54%,transparent_54%),var(--at-feld)]';
/** Zeichen im Farbfeld: Punkt am gewählten (1.12 "Punkt im Farbfeld"), Quadrat beim Tastaturfokus; Anfasserfarben */
export const SWATCH_MARK =
  'pointer-events-none absolute top-1/2 left-1/2 size-at-l5 -translate-1/2 rounded-full bg-at-anfasser shadow-[0_0_0_1px_var(--at-anfasser-rand)]';

/** Lineal (B7): --at-lineal-grund, Zahlen Chakra Petch 9,5 px in --at-text-3, Striche --at-text-3, Zeiger Akzent */
export const RULER = 'relative block overflow-hidden bg-at-lineal-grund font-at-zahl text-at-skala text-at-text-3 select-none';
export const RULER_TOP = 'h-at-lineal w-full shadow-[inset_0_-1px_0_var(--at-rand)] cursor-s-resize';
export const RULER_LEFT = 'h-full w-at-lineal shadow-[inset_-1px_0_0_var(--at-rand)] cursor-e-resize';
export const RULER_CORNER = 'block size-at-lineal bg-at-lineal-grund shadow-[inset_-1px_-1px_0_var(--at-rand)]';
