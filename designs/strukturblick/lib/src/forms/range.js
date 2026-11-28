// Rechenhilfen der Regler (strukturblick/range, strukturblick/range-histogram): Wert begrenzen und auf Schritte
// runden, Wert aus der Zeigerlage, Tastenschritte, deutsche Zahlen lesen und schreiben.

/** @param {number} value @param {number} min @param {number} max */
export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/** Auf den nächsten Schritt ab min runden, ohne Gleitkommareste. @param {number} value @param {number} min @param {number} step */
export function snap(value, min, step) {
  const decimals = (String(step).split('.')[1] ?? '').length;
  return Number((Math.round((value - min) / step) * step + min).toFixed(decimals));
}

/** Anteil 0 bis 100 eines Werts. @param {number} value @param {number} min @param {number} max */
export const percent = (value, min, max) => (max === min ? 0 : ((value - min) / (max - min)) * 100);

/**
 * Wert unter dem Zeiger auf einer waagrechten Bahn.
 * @param {PointerEvent} event @param {HTMLElement} track @param {{ min: number, max: number, step: number }} range
 */
export function valueFromPointer(event, track, { min, max, step }) {
  const box = track.getBoundingClientRect();
  const ratio = box.width ? clamp((event.clientX - box.left) / box.width, 0, 1) : 0;
  return clamp(snap(min + ratio * (max - min), min, step), min, max);
}

/**
 * Neuer Wert aus einer Taste: Pfeile ein Schritt, Bild auf und ab zehn Schritte, Pos1 und Ende an die Grenzen.
 * @param {KeyboardEvent} event @param {number} value @param {{ min: number, max: number, step: number }} range
 * @returns {number | null} null, wenn die Taste nicht dazugehört
 */
export function valueFromKey(event, value, { min, max, step }) {
  const steps = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[event.key];
  let next = null;
  if (steps !== undefined) next = value + steps * step;
  else if (event.key === 'Home') next = min;
  else if (event.key === 'End') next = max;
  if (next === null) return null;
  event.preventDefault();
  return clamp(snap(next, min, step), min, max);
}

/** Deutsche Zahl mit festen Nachkommastellen. @param {number} value @param {number} [decimals] */
export const formatNumber = (value, decimals = 0) =>
  value.toLocaleString('de-DE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Deutsche Zahl lesen ("3.000,50"). @param {string} text @returns {number | null} */
export function parseNumber(text) {
  const clean = text.trim().replace(/\s/g, '').replace(/\./g, '').replace(',', '.');
  if (!/^-?\d+(\.\d+)?$/.test(clean)) return null;
  return Number(clean);
}
