// Einstellungsebenen als Bildwirkung: eine Wahrheit für Arbeitsfläche, Navigator, Histogramm, Info und Ausgabe.
// Jede Korrektur liefert ihre Tonwertkurve je Kanal (für SVG-Filter und Rechnung) oder einen CSS-Filter mit der
// gleichen Rechnung in JS. Deckkraft und Fläche der Einstellungsebene mischen die Wirkung mit dem Original.
import { kurvenWert } from '@designkatalog/atelier';
import { KORREKTUREN } from '../data.js';

/** @typedef {{ id: string, kind?: string, art?: string, visible?: boolean, opacity?: number, fill?: number, [k: string]: any }} Ebene */

/** Art einer Einstellungsebene; neue aus dem Ebenenfuß ohne Art sind Licht */
export const artVon = (/** @type {Ebene} */ e) => /** @type {keyof typeof KORREKTUREN} */ (e.art ?? 'licht');

/** Ebene mit den Vorgaben ihrer Art ergänzen (neue Ebenen aus dem Ebenenfuß) @param {Ebene} e */
export function ergaenze(e) {
  if (e.kind !== 'einstellung') return e;
  const art = artVon(e);
  const vorgabe = structuredClone(KORREKTUREN[art].werte);
  for (const [k, v] of Object.entries(vorgabe)) if (e[k] === undefined) e[k] = v;
  if (!e.art) e.art = art;
  if (!e.icon) e.icon = KORREKTUREN[art].icon;
  return e;
}

const staerke = (/** @type {Ebene} */ e) => ((e.opacity ?? 100) / 100) * ((e.fill ?? 100) / 100);
const klemme = (/** @type {number} */ v) => Math.min(255, Math.max(0, v));

/** Tonwertfunktion je Kanal oder null (dann wirkt ein CSS-Filter) @param {Ebene} e @returns {null | ((x: number, kanal: 0 | 1 | 2) => number)} */
function kanalFunktion(e) {
  const art = artVon(e);
  if (art === 'kurve') {
    const p = e.punkte;
    const kanaele = [p.rot, p.gruen, p.blau];
    return (x, k) => kurvenWert(p.rgb, kurvenWert(kanaele[k], x));
  }
  if (art === 'tonwerte') {
    const t = e.tonwerte;
    return (x) => {
      const n = Math.min(1, Math.max(0, (x - t.schwarz) / Math.max(1, t.weiss - t.schwarz)));
      return t.ausSchwarz + (t.ausWeiss - t.ausSchwarz) * Math.pow(n, 1 / t.gamma);
    };
  }
  return null;
}

/** Ist die Ebene ohne Wirkung (Vorgabewerte oder Deckkraft 0)? @param {Ebene} e */
export function wirkungslos(e) {
  if (e.visible === false || staerke(e) === 0) return true;
  const art = artVon(e);
  if (art === 'licht') return !e.belichtung && !e.kontrast;
  if (art === 'farbe') return !e.saettigung && !e.farbton;
  if (art === 'schaerfe') return !e.staerke;
  return false;
}

/** Stützwerte einer SVG-Tabelle (0 bis 1) je Kanal, mit dem Original gemischt @param {Ebene} e */
export function tabellen(e) {
  const f = kanalFunktion(e);
  if (!f) return null;
  const s = staerke(e);
  const n = 48;
  return /** @type {const} */ ([0, 1, 2]).map((k) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const x = (i / n) * 255;
      return ((x + (f(x, k) - x) * s) / 255).toFixed(4);
    }).join(' '),
  );
}

/** Faltungskern der Schärfe (3 x 3, Summe 1) @param {Ebene} e */
export function schaerfeKern(e) {
  const a = ((e.staerke ?? 0) / 100) * staerke(e) * 0.9;
  return `0 ${-a} 0 ${-a} ${1 + 4 * a} ${-a} 0 ${-a} 0`;
}

/** CSS-Filter einer Einstellungsebene; SVG-Filter über ihre Kennung @param {Ebene} e @param {string} praefix */
export function cssFilter(e, praefix) {
  if (wirkungslos(e)) return '';
  const art = artVon(e);
  const s = staerke(e);
  if (art === 'kurve' || art === 'tonwerte' || art === 'schaerfe') return `url(#${praefix}-${e.id})`;
  if (art === 'licht') return `brightness(${(1 + ((e.belichtung ?? 0) / 100) * 0.7 * s).toFixed(3)}) contrast(${(1 + ((e.kontrast ?? 0) / 100) * s).toFixed(3)})`;
  if (art === 'farbe') return `saturate(${(1 + ((e.saettigung ?? 0) / 100) * s).toFixed(3)}) hue-rotate(${((e.farbton ?? 0) * s).toFixed(1)}deg)`;
  return '';
}

/** Filterkette für eine Bildebene: alle sichtbaren Einstellungsebenen darüber, die nächste zuerst
 * @param {Ebene[]} ebenen (oben zuerst) @param {number} index @param {string} praefix */
export function filterKette(ebenen, index, praefix) {
  const teile = [];
  for (let i = index - 1; i >= 0; i--) {
    const e = ebenen[i];
    if (e.kind === 'einstellung') teile.push(cssFilter(e, praefix));
  }
  return teile.filter(Boolean).join(' ');
}

// ---------- dieselbe Rechnung in JS (Histogramm, Info, Pipette) ----------

/** Farbmatrix der Sättigung (wie CSS saturate) @param {number} s */
const saettigungsMatrix = (s) => [
  0.213 + 0.787 * s, 0.715 - 0.715 * s, 0.072 - 0.072 * s,
  0.213 - 0.213 * s, 0.715 + 0.285 * s, 0.072 - 0.072 * s,
  0.213 - 0.213 * s, 0.715 - 0.715 * s, 0.072 + 0.928 * s,
];
/** Farbmatrix der Farbtondrehung (wie CSS hue-rotate) @param {number} grad */
function drehMatrix(grad) {
  const a = (grad * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [
    0.213 + c * 0.787 - s * 0.213, 0.715 - c * 0.715 - s * 0.715, 0.072 - c * 0.072 + s * 0.928,
    0.213 - c * 0.213 + s * 0.143, 0.715 + c * 0.285 + s * 0.14, 0.072 - c * 0.072 - s * 0.283,
    0.213 - c * 0.213 - s * 0.787, 0.715 - c * 0.715 + s * 0.715, 0.072 + c * 0.928 + s * 0.072,
  ];
}
/** @param {number[]} m @param {number[]} rgb */
const mal = (m, [r, g, b]) => [m[0] * r + m[1] * g + m[2] * b, m[3] * r + m[4] * g + m[5] * b, m[6] * r + m[7] * g + m[8] * b];

/** Schritt einer Einstellungsebene als Funktion auf [r, g, b] (0 bis 255) @param {Ebene} e */
function schritt(e) {
  if (wirkungslos(e)) return null;
  const art = artVon(e);
  const s = staerke(e);
  const f = kanalFunktion(e);
  if (f) {
    // Tabelle wie im SVG-Filter, damit Bild und Zahl übereinstimmen
    const tab = /** @type {const} */ ([0, 1, 2]).map((k) => Array.from({ length: 256 }, (_, x) => x + (f(x, k) - x) * s));
    return (/** @type {number[]} */ c) => c.map((v, k) => tab[k][Math.round(klemme(v))]);
  }
  if (art === 'licht') {
    const hell = 1 + ((e.belichtung ?? 0) / 100) * 0.7 * s;
    const kon = 1 + ((e.kontrast ?? 0) / 100) * s;
    return (/** @type {number[]} */ c) => c.map((v) => klemme((klemme(v * hell) / 255 - 0.5) * kon * 255 + 127.5));
  }
  if (art === 'farbe') {
    const sat = saettigungsMatrix(1 + ((e.saettigung ?? 0) / 100) * s);
    const dreh = drehMatrix((e.farbton ?? 0) * s);
    return (/** @type {number[]} */ c) => mal(dreh, mal(sat, c).map(klemme)).map(klemme);
  }
  return null;
}

/** Alle Schritte über einer Bildebene als eine Funktion @param {Ebene[]} ebenen @param {number} index */
export function farbKette(ebenen, index) {
  const schritte = [];
  for (let i = index - 1; i >= 0; i--) {
    if (ebenen[i].kind !== 'einstellung') continue;
    const f = schritt(ebenen[i]);
    if (f) schritte.push(f);
  }
  return (/** @type {number[]} */ rgb) => schritte.reduce((c, f) => f(c), rgb).map((v) => Math.round(klemme(v)));
}
