// Gemeinsame Klassenlisten der Gruppe feedback (Vorgabe B12, B13 .d-hinweis, C10, G8). Ganze Zeichenketten.
// Zustand nie nur über Farbe: Symbol und Wort kommen immer dazu. Ränder bleiben neutral (--at-rand), getönt wird die Fläche.

/** Bedeutungen mit Symbol, Symbolfarbe und getöntem Grund */
export const FEEDBACK_TONES = {
  hinweis: { icon: 'circle-info', iconCls: 'text-at-text-2', soft: 'bg-at-feld', fill: 'bg-at-text-2', name: 'Hinweis' },
  info: { icon: 'circle-info', iconCls: 'text-at-info', soft: 'bg-at-info-weich', fill: 'bg-at-info', name: 'Information' },
  gut: { icon: 'circle-check', iconCls: 'text-at-gut', soft: 'bg-[color-mix(in_srgb,var(--at-gut)_12%,var(--at-flaeche))]', fill: 'bg-at-gut', name: 'Erledigt' },
  warn: { icon: 'triangle-exclamation', iconCls: 'text-at-warn', soft: 'bg-[color-mix(in_srgb,var(--at-warn)_12%,var(--at-flaeche))]', fill: 'bg-at-warn', name: 'Warnung' },
  gefahr: { icon: 'circle-exclamation', iconCls: 'text-at-gefahr', soft: 'bg-[color-mix(in_srgb,var(--at-gefahr)_12%,var(--at-flaeche))]', fill: 'bg-at-gefahr', name: 'Fehler' },
  flieder: { icon: 'server', iconCls: 'text-at-flieder', soft: 'bg-[color-mix(in_srgb,var(--at-flieder)_10%,var(--at-flaeche))]', fill: 'bg-at-flieder', name: 'Leitstelle' },
};

/** Balken (C10 .ki-lauf .balken, B12 .lauf .balken): Spur 4 px auf --at-feld mit feiner Linie */
export const BAR_TRACK = 'relative block h-[calc(0.25rem*var(--at-faktor))] min-w-0 overflow-hidden bg-at-feld shadow-[inset_0_0_0_1px_var(--at-rand)]';
/** Füllung je Ton */
export const BAR_FILL = {
  flieder: 'bg-at-flieder',
  akzent: 'bg-at-akzent',
  gut: 'bg-at-gut',
  warn: 'bg-at-warn',
  gefahr: 'bg-at-gefahr',
  neutral: 'bg-at-text-2',
};

/** Platzhalter (G8): ruhiger Verlauf --at-flaeche-2, --at-hover, --at-flaeche-2, ohne Glanzlauf */
export const SKELETON = 'block bg-linear-to-r from-at-flaeche-2 via-at-hover to-at-flaeche-2';
