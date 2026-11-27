// Farbrollen der Zustände im Leitstand (eine Quelle für Kacheln, Raster, Protokoll und Verlauf).
// Nominal smaragd, Warnung bernstein, kritisch rot, bereit himmelblau, Hinweis grau. Feste Klassenlisten.

/** Pille mit Text */
export const PILL = {
  ok: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
  warn: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
  crit: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  standby: 'bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300',
  info: 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-300',
};

/** Punkt */
export const DOT = {
  ok: 'bg-emerald-500',
  warn: 'bg-amber-500 dark:bg-amber-400',
  crit: 'bg-red-500',
  standby: 'bg-sky-400',
  info: 'bg-gray-400 dark:bg-gray-500',
};

/** Füllung eines Balkens */
export const BAR = {
  ok: 'bg-gradient-to-r from-emerald-500 to-emerald-400',
  warn: 'bg-gradient-to-r from-amber-500 to-amber-300',
  crit: 'bg-gradient-to-r from-red-600 to-red-400',
};

/** Ring und Schein einer Kachel im Zustand */
export const TILE = {
  ok: 'ring-black/5 dark:ring-white/10',
  warn: 'ring-amber-400/60 shadow-lg shadow-amber-500/10 dark:ring-amber-400/40 dark:shadow-amber-500/10',
  crit: 'ring-red-500/60 shadow-lg shadow-red-500/15 dark:ring-red-500/50',
};

/** Schriftfarbe des Werts */
export const VALUE = {
  ok: 'text-gray-900 dark:text-white',
  warn: 'text-amber-700 dark:text-amber-300',
  crit: 'text-red-600 dark:text-red-400',
};

/** Linienfarbe in SVG (stroke) */
export const STROKE = {
  ok: 'stroke-emerald-500 dark:stroke-emerald-400',
  warn: 'stroke-amber-500 dark:stroke-amber-400',
  crit: 'stroke-red-500 dark:stroke-red-400',
};

/** Symbol je Protokoll-Stufe */
export const LOG_ICON = { info: 'circle-info', warn: 'triangle-exclamation', crit: 'circle-exclamation', ok: 'circle-check' };
export const LOG_TEXT = {
  info: 'text-gray-400 dark:text-gray-500',
  warn: 'text-amber-500 dark:text-amber-400',
  crit: 'text-red-500 dark:text-red-400',
  ok: 'text-emerald-500 dark:text-emerald-400',
};
