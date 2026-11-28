// Farben des Farbwählers (D4): Farbton, Sättigung, Helligkeit (F S H, wie die Werkbank) und R G B, Hex-Text.
// Eine Wahrheit: der Wähler hält F S H, alles andere wird daraus gerechnet.

/** @typedef {{ f: number, s: number, h: number }} Fsh  f 0 bis 360, s und h 0 bis 100 */
/** @typedef {{ r: number, g: number, b: number }} Rgb  je 0 bis 255 */

/** @param {Fsh} c @returns {Rgb} */
export function fshZuRgb({ f, s, h }) {
  const v = h / 100;
  const sat = s / 100;
  const k = (/** @type {number} */ n) => (n + f / 60) % 6;
  const ch = (/** @type {number} */ n) => Math.round(255 * (v - v * sat * Math.max(0, Math.min(k(n), 4 - k(n), 1))));
  return { r: ch(5), g: ch(3), b: ch(1) };
}

/** @param {Rgb} c @returns {Fsh} */
export function rgbZuFsh({ r, g, b }) {
  const [rr, gg, bb] = [r / 255, g / 255, b / 255];
  const max = Math.max(rr, gg, bb);
  const min = Math.min(rr, gg, bb);
  const d = max - min;
  let f = 0;
  if (d) {
    if (max === rr) f = ((gg - bb) / d) % 6;
    else if (max === gg) f = (bb - rr) / d + 2;
    else f = (rr - gg) / d + 4;
    f = Math.round(f * 60);
    if (f < 0) f += 360;
  }
  return { f, s: max ? Math.round((d / max) * 100) : 0, h: Math.round(max * 100) };
}

/** @param {Rgb} c */
export const rgbZuHex = ({ r, g, b }) => [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();

/** Hex lesen (3 oder 6 Stellen, mit oder ohne #); ungültig gibt null @param {string} text @returns {Rgb | null} */
export function hexZuRgb(text) {
  let t = String(text).trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(t)) t = [...t].map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(t)) return null;
  return { r: parseInt(t.slice(0, 2), 16), g: parseInt(t.slice(2, 4), 16), b: parseInt(t.slice(4, 6), 16) };
}

/** Hex zu F S H; ungültig gibt null @param {string} text */
export const hexZuFsh = (text) => {
  const rgb = hexZuRgb(text);
  return rgb ? rgbZuFsh(rgb) : null;
};

/** F S H zu CSS-Hex "#RRGGBB" @param {Fsh} c */
export const fshZuCss = (c) => `#${rgbZuHex(fshZuRgb(c))}`;
