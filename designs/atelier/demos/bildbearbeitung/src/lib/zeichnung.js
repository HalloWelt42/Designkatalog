// Was vom Ebenenstapel zu sehen ist: wirksame Sichtbarkeit und Deckkraft (Gruppen geben beides an ihre Ebenen
// weiter), Kasten jeder Bildebene und ihre Filterkette aus den Einstellungsebenen darüber. Eine Wahrheit für die
// Zeichnung auf der Leinwand, im Navigator und in der Ausgabe als Datei.
import { filterKette, farbKette } from './korrektur.js';
import { kastenVon } from './geometrie.js';

/** @typedef {{ e: any, i: number, sichtbar: boolean, deck: number, kasten: import('./geometrie.js').Kasten | null }} Gezeichnet */

/** @param {any} dok @returns {Gezeichnet[]} oben zuerst, wie die Ebenenliste */
export function stapel(dok) {
  /** @type {{ tiefe: number, sichtbar: boolean, deck: number }[]} */
  const gruppen = [];
  return dok.ebenen.map((/** @type {any} */ e, /** @type {number} */ i) => {
    const tiefe = e.depth ?? 0;
    while (gruppen.length && /** @type {any} */ (gruppen.at(-1)).tiefe >= tiefe) gruppen.pop();
    const oben = gruppen.at(-1) ?? { sichtbar: true, deck: 1 };
    const sichtbar = oben.sichtbar && e.visible !== false;
    const deck = oben.deck * ((e.opacity ?? 100) / 100) * ((e.fill ?? 100) / 100);
    if (e.kind === 'gruppe') gruppen.push({ tiefe, sichtbar, deck });
    return { e, i, sichtbar, deck, kasten: e.kind === 'einstellung' || e.kind === 'gruppe' ? null : kastenVon(e, dok) };
  });
}

/** Einstellungsebenen mit ihrer wirksamen Sichtbarkeit und Deckkraft @param {Gezeichnet[]} s */
const wirksam = (s) => s.map((x) => (x.e.kind === 'einstellung' ? { ...x.e, visible: x.sichtbar, opacity: x.deck * 100, fill: 100 } : x.e));

/** CSS-Filter der Bildebene an Stelle index @param {Gezeichnet[]} s @param {number} index @param {string} praefix */
export const filterFuer = (s, index, praefix) => filterKette(wirksam(s), index, praefix);

/** Farbrechnung der Korrekturen über einer Bildebene (Histogramm, Info, Pipette) @param {Gezeichnet[]} s @param {number} index */
export const farbeFuer = (s, index) => farbKette(wirksam(s), index);
