// Gemeinsame Klassenlisten der Gruppe data (Vorgabe G6, C5, B8). Ganze Zeichenketten, damit Tailwind sie findet.
// Wahl nur über Fläche und Schrift (0.4): gewählt --at-wahl, weitere gewählte heller, aktiv tiefer und 600, nie ein Rand.

/** Rollleisten (G6): schmal 10 px, Spur --at-grund, Griff --at-flaeche-2 mit 2 px Rand in Grundfarbe, kein Pfeil;
 *  im Tastaturfokus des Bereichs wird der Griff dunkler (Fokus als Fläche) */
export const SCROLLBARS =
  '[&::-webkit-scrollbar]:size-[calc(0.625rem*var(--at-faktor))] [&::-webkit-scrollbar-track]:bg-at-grund [&::-webkit-scrollbar-corner]:bg-at-grund [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-at-grund [&::-webkit-scrollbar-thumb]:bg-at-flaeche-2 [&::-webkit-scrollbar-thumb:hover]:bg-at-hover focus-visible:[&::-webkit-scrollbar-thumb]:bg-at-text-3';
/** Rollleisten ausgeblendet (Werkzeugspalte): rollt weiter mit Rad und Tasten */
export const SCROLLBARS_HIDDEN = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden';

/** Gewählt (G6 aria-selected): Fläche --at-wahl */
export const ROW_SELECTED = 'bg-at-wahl text-at-text';
/** weitere gewählte Zeilen einer Mehrfachwahl (Abweichung C5 .mit): 55 % Wahl auf der Fläche */
export const ROW_SELECTED_MORE = 'bg-[color-mix(in_srgb,var(--at-wahl)_55%,var(--at-flaeche))] text-at-text';
/** aktive Zelle (G6 .zelle.aktiv): tiefere Wahlfläche und 600, kein Rahmen */
export const CELL_ACTIVE = 'bg-[color-mix(in_srgb,var(--at-wahl)_60%,var(--at-feld))] font-semibold text-at-text';
/** Wahl über einer eigenen Füllung der Zelle (Datenraster, cellClass): gleiche Flächen, gehen der Füllung vor */
export const CELL_SELECTED_OVER = 'bg-at-wahl! text-at-text';
export const CELL_ACTIVE_OVER = 'bg-[color-mix(in_srgb,var(--at-wahl)_60%,var(--at-feld))]! font-semibold text-at-text';
/** Zelle in Bearbeitung: Feldfläche mit Schreibmarke, kein Rahmen */
export const CELL_EDITING = 'bg-at-flaeche-2! text-at-text';
/** Überfahren einer Zeile */
export const ROW_HOVER = 'hover:bg-at-hover';

/** Einfügelinie beim Ziehen (C5, gebaut): 3 px --at-akzent mit Punkt am Anfang; Ablagezeichen zwischen Zeilen, kein Rand */
export const DROP_LINE =
  "pointer-events-none absolute right-0 z-2 h-[3px] -translate-y-1/2 bg-at-akzent before:absolute before:top-1/2 before:-left-[3px] before:size-[7px] before:-translate-y-1/2 before:rounded-full before:bg-at-akzent before:content-['']";

/** Vorschau unter dem Zeiger beim Ziehen (gebaut .wb-ebenenzug) */
export const DRAG_GHOST = 'pointer-events-none fixed z-90 border border-at-rand bg-at-flaeche px-at-l6 py-at-l2 text-at-status text-at-text shadow-at-menue';

/** Auswahlrahmen beim Aufziehen (Lasso) über Bedienflächen: getönte Fläche, Linie neutral */
export const LASSO = 'pointer-events-none absolute z-3 bg-[color-mix(in_srgb,var(--at-akzent)_16%,transparent)] shadow-[inset_0_0_0_1px_var(--at-rand-stark)]';
