// Gemeinsame Klassenlisten der Gruppe feedback (Vorgabe B15, B16, A15, H4 bis H6). Ganze Zeichenketten, damit Tailwind
// sie findet. Bänder stehen auf deckenden weichen Tönen, Schrift in der vollen Farbe (1.7). Keine Breite in den Listen.

/** Hinweisband (B16): Grund, Schrift und Symbolfarbe je Ton */
export const ALERT_TONES = {
  highlight: { box: 'bg-sb-hervor text-sb-text-1 sb-linie-unten', icon: 'text-sb-akzent', symbol: 'crosshairs' },
  info: { box: 'bg-sb-akzent-weich text-sb-text-1', icon: 'text-sb-akzent', symbol: 'circle-info' },
  panel: { box: 'bg-sb-panel-2 text-sb-text-2 sb-erhaben-flach', icon: 'text-sb-gut', symbol: 'wand-magic-sparkles' },
  warn: { box: 'bg-sb-warn-weich text-sb-warn', icon: '', symbol: 'triangle-exclamation' },
  error: { box: 'bg-sb-fehler-weich text-sb-fehler', icon: '', symbol: 'circle-exclamation' },
  good: { box: 'bg-sb-gut-weich text-sb-gut font-semibold', icon: '', symbol: 'circle-check' },
  note: { box: 'bg-transparent text-sb-text-3', icon: '', symbol: 'circle-info' },
};

/** Meldung (B15): Symbol und Rolle je Art */
export const TOAST_TONES = {
  success: { icon: 'circle-check', cls: 'text-sb-gut', role: 'status' },
  info: { icon: 'circle-info', cls: 'text-sb-akzent', role: 'status' },
  error: { icon: 'circle-xmark', cls: 'text-sb-fehler', role: 'alert' },
};

/** Leer- und Fehlerzustand (H4, H5): im Feld als Satz, mittig als Einladung */
export const EMPTY_LAYOUTS = {
  inline: 'p-4 text-sb-klein text-sb-text-3',
  center: 'mx-auto flex w-[min(100%,40rem)] flex-col items-center gap-3 px-4 py-8 text-center',
};
