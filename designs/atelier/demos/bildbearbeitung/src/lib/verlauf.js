// Verlauf eines Dokuments (C6): jeder Stand als Abzug von Ebenen, Hilfslinien und Spiegelung. Rückgängig und
// Wiederholen wandern im Verlauf, Klick auf einen Schritt springt dorthin; spätere Schritte bleiben leise stehen,
// bis eine neue Änderung sie ersetzt. Der Name eines Schritts entsteht aus dem Unterschied zweier Stände.

const GRENZE = 40;

/** @typedef {{ id: string, label: string, icon: string, stand: string }} Schritt */
/** @typedef {{ schritte: Schritt[], index: number }} Verlauf */

/** Was zum Verlauf gehört @param {any} dok */
export const standVon = (dok) => JSON.stringify({ ebenen: dok.ebenen, hilfslinien: dok.hilfslinien, spiegeln: dok.spiegeln });

let zaehler = 0;
const kennung = () => `schritt-${Date.now().toString(36)}-${zaehler++}`;

/** @param {any} dok @returns {Verlauf} */
export function neuerVerlauf(dok) {
  return { schritte: [{ id: kennung(), label: 'Öffnen', icon: 'folder-open', stand: standVon(dok) }], index: 0 };
}

/** Neuen Stand anhängen; spätere Schritte fallen weg @param {Verlauf} v @param {string} stand */
export function merke(v, stand) {
  const vorher = JSON.parse(v.schritte[v.index].stand);
  const nachher = JSON.parse(stand);
  const { label, icon } = beschreibe(vorher, nachher);
  v.schritte = [...v.schritte.slice(0, v.index + 1), { id: kennung(), label, icon, stand }].slice(-GRENZE);
  v.index = v.schritte.length - 1;
}

/** Stand eines Schritts in das Dokument zurückschreiben @param {any} dok @param {number} index */
export function springe(dok, index) {
  const v = dok.verlauf;
  if (index < 0 || index >= v.schritte.length) return;
  v.index = index;
  const s = JSON.parse(v.schritte[index].stand);
  dok.ebenen = s.ebenen;
  dok.hilfslinien = s.hilfslinien;
  dok.spiegeln = s.spiegeln;
  dok.auswahl = dok.auswahl.filter((/** @type {string} */ id) => s.ebenen.some((/** @type {any} */ e) => e.id === id));
  if (!dok.auswahl.length && s.ebenen.length) dok.auswahl = [s.ebenen[0].id];
}

const NAMEN = [
  [['visible'], 'Sichtbarkeit', 'eye'],
  [['opacity'], 'Deckkraft', 'droplet'],
  [['fill'], 'Fläche', 'droplet'],
  [['blend'], 'Mischmodus', 'layer-group'],
  [['x', 'y'], 'Verschieben', 'arrows-up-down-left-right'],
  [['sx', 'sy'], 'Skalieren', 'up-right-and-down-left-from-center'],
  [['rot'], 'Drehen', 'rotate-right'],
  [['text', 'schrift', 'groesse', 'farbe', 'ausrichtung'], 'Text bearbeiten', 'font'],
  [['punkte'], 'Gradationskurve', 'chart-line'],
  [['tonwerte'], 'Tonwertkorrektur', 'chart-column'],
  [['belichtung', 'kontrast'], 'Licht', 'sun'],
  [['saettigung', 'farbton'], 'Farbe', 'droplet'],
  [['staerke'], 'Schärfe', 'circle-half-stroke'],
  [['pixel'], 'Malen', 'paintbrush'],
  [['lock'], 'Fixieren', 'lock'],
  [['name'], 'Umbenennen', 'i-cursor'],
  [['mask'], 'Ebenenmaske', 'mask'],
  [['linked'], 'Verbinden', 'link'],
  [['depth'], 'Gruppieren', 'folder'],
];

/** Name und Symbol eines Schritts aus dem Unterschied @param {any} a @param {any} b */
function beschreibe(a, b) {
  const ids = (/** @type {any[]} */ l) => l.map((e) => e.id);
  const alt = ids(a.ebenen);
  const neu = ids(b.ebenen);
  const dazu = b.ebenen.find((/** @type {any} */ e) => !alt.includes(e.id));
  if (dazu) return { label: `Neue Ebene: ${dazu.name}`, icon: 'square-plus' };
  const weg = a.ebenen.find((/** @type {any} */ e) => !neu.includes(e.id));
  if (weg) return { label: `Ebene löschen: ${weg.name}`, icon: 'trash-can' };
  if (alt.join() !== neu.join()) return { label: 'Ebenen umordnen', icon: 'layer-group' };
  for (const e of b.ebenen) {
    const vorher = a.ebenen.find((/** @type {any} */ x) => x.id === e.id);
    const keys = new Set([...Object.keys(e), ...Object.keys(vorher)]);
    const anders = [...keys].filter((k) => JSON.stringify(e[k]) !== JSON.stringify(vorher[k]));
    if (!anders.length) continue;
    const treffer = NAMEN.find(([felder]) => felder.some((f) => anders.includes(f)));
    if (treffer) return { label: `${treffer[1]}: ${e.name}`, icon: /** @type {string} */ (treffer[2]) };
    return { label: `Ändern: ${e.name}`, icon: 'pen' };
  }
  if (JSON.stringify(a.hilfslinien) !== JSON.stringify(b.hilfslinien)) {
    const zahl = b.hilfslinien.length - a.hilfslinien.length;
    return { label: zahl > 0 ? 'Neue Hilfslinie' : zahl < 0 ? 'Hilfslinie löschen' : 'Hilfslinie verschieben', icon: 'ruler-combined' };
  }
  if (JSON.stringify(a.spiegeln) !== JSON.stringify(b.spiegeln)) return { label: 'Spiegeln', icon: 'right-left' };
  return { label: 'Ändern', icon: 'pen' };
}
