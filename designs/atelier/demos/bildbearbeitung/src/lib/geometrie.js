// Lage und Größe der Bildebenen in Bildpixeln: eine Wahrheit für Arbeitsfläche, Transformationsrahmen,
// Optionsleiste, Eigenschaften, Treffer unter dem Zeiger und Ausgabe. Textebenen messen ihre Größe an der Schrift.
import { SCHRIFTEN } from '../data.js';

/** @typedef {{ x: number, y: number, w: number, h: number }} Kasten */

/** Lage des Bezugspunkts im Kasten (0, 0,5 oder 1 je Achse) */
export const BEZUG = {
  'oben-links': [0, 0], oben: [0.5, 0], 'oben-rechts': [1, 0],
  links: [0, 0.5], mitte: [0.5, 0.5], rechts: [1, 0.5],
  'unten-links': [0, 1], unten: [0.5, 1], 'unten-rechts': [1, 1],
};

/** @type {CanvasRenderingContext2D | null} */
let messer = null;

/** CSS-Schrift einer Textebene @param {any} e */
export function schriftVon(e) {
  const s = SCHRIFTEN.find((x) => x.value === e.schrift) ?? SCHRIFTEN[0];
  return { familie: s.css, gewicht: s.gewicht, css: `${s.gewicht} ${e.groesse}px ${s.css}` };
}

/** Größe einer Textebene ohne Skalierung (Breite der Schrift, Höhe 1,2 Zeilen) @param {any} e */
function textMass(e) {
  messer ??= document.createElement('canvas').getContext('2d');
  if (!messer) return { w: e.groesse * e.text.length * 0.6, h: e.groesse * 1.2 };
  messer.font = schriftVon(e).css;
  return { w: Math.ceil(messer.measureText(e.text || ' ').width) + Math.round(e.groesse * 0.2), h: Math.round(e.groesse * 1.2) };
}

/** Grundmaße einer Ebene (vor Skalierung) @param {any} e @param {{ breite: number, hoehe: number }} dok */
export function grundmass(e, dok) {
  if (e.kind === 'text') return textMass(e);
  return { w: e.w ?? dok.breite, h: e.h ?? dok.hoehe };
}

/** Kasten einer Ebene mit Skalierung; x und y gelten für die linke obere Ecke @param {any} e @param {any} dok @returns {Kasten} */
export function kastenVon(e, dok) {
  const m = grundmass(e, dok);
  const w = Math.round((m.w * (e.sx ?? 100)) / 100);
  const h = Math.round((m.h * (e.sy ?? 100)) / 100);
  // Textebenen mit Ausrichtung Mitte stehen mittig im Bild, solange niemand sie waagrecht verschiebt
  const x = e.kind === 'text' && e.x === null ? Math.round((dok.breite - w) / 2) : (e.x ?? 0);
  return { x, y: e.y ?? 0, w, h };
}

/** Wert der Lage am Bezugspunkt @param {Kasten} k @param {string} bezug */
export function lageAm(k, bezug) {
  const [bx, by] = BEZUG[/** @type {keyof typeof BEZUG} */ (bezug)] ?? BEZUG.mitte;
  return { x: Math.round(k.x + k.w * bx), y: Math.round(k.y + k.h * by) };
}

/** Oberste sichtbare Bildebene unter einem Punkt (Automatisch wählen) @param {any[]} ebenen @param {any} dok @param {{ x: number, y: number }} p */
export function trefferBei(ebenen, dok, p) {
  return ebenen.find((e) => {
    if (e.kind === 'einstellung' || e.visible === false || e.kind === 'gruppe') return false;
    const k = kastenVon(e, dok);
    return p.x >= k.x && p.x <= k.x + k.w && p.y >= k.y && p.y <= k.y + k.h;
  });
}

/** Pfad des Pfeils im Feld 100 x 40 (Form der Ebene Pfeil) */
export const PFEIL_PFAD = 'M0 16 H70 V4 L100 20 L70 36 V24 H0 Z';
