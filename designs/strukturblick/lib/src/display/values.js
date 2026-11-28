// Gemeinsame Hilfen für Ansichten auf Dokumente (Baum, Graph, Inspektor): Typ eines Werts, Pfade in den Schreibweisen
// der Vorgabe, Vorschau und Beschreibung von Behältern. Eine Stelle für alle Ansichten.

/** @typedef {'objekt' | 'liste' | 'text' | 'zahl' | 'bool' | 'null'} ValueType */
/** @typedef {(string | number)[]} Segments */

/** @returns {ValueType} */
export function typeOf(value) {
  if (value === null || value === undefined) return 'null';
  if (Array.isArray(value)) return 'liste';
  if (typeof value === 'object') return 'objekt';
  if (typeof value === 'number') return 'zahl';
  if (typeof value === 'boolean') return 'bool';
  return 'text';
}

export const isContainer = (value) => value !== null && typeof value === 'object';

const IDENT = /^[A-Za-z_][\w]*$/;

/** Pfad als jq-Ausdruck: .bestellungen[1].preis, Wurzel "." */
export function jqPath(segments) {
  if (!segments.length) return '.';
  return segments.map((s) => (typeof s === 'number' ? `[${s}]` : IDENT.test(s) ? `.${s}` : `.["${s}"]`)).join('').replace(/^\[/, '.[');
}

/** Pfad als JSONPath: $.bestellungen[1].preis */
export function jsonPath(segments) {
  return '$' + segments.map((s) => (typeof s === 'number' ? `[${s}]` : IDENT.test(s) ? `.${s}` : `['${s}']`)).join('');
}

/** Pfad als JSON Pointer: /bestellungen/1/preis, Wurzel leer */
export function pointer(segments) {
  return segments.map((s) => '/' + String(s).replace(/~/g, '~0').replace(/\//g, '~1')).join('');
}

/** Allgemeiner Pfad über alle Einträge: .bestellungen[].positionen[].preis */
export function generalPath(segments) {
  return jqPath(segments.map((s) => (typeof s === 'number' ? -1 : s))).replace(/\[-1\]/g, '[]');
}

/** Wert als JSON-Text, wie er in der Zeile steht */
export function literal(value) {
  return typeof value === 'string' ? JSON.stringify(value) : String(value);
}

/** Einzahl oder Mehrzahl mit deutscher Zahl */
export const count = (n, one, many) => `${n.toLocaleString('de-DE')} ${n === 1 ? one : many}`;

/** Gleich aufgebaute Liste: mindestens zwei Objekte mit denselben Schlüsseln */
export function isUniform(list) {
  if (!Array.isArray(list) || list.length < 2 || !list.every((v) => typeOf(v) === 'objekt')) return false;
  const keys = Object.keys(list[0]).sort().join('|');
  return list.every((v) => Object.keys(v).sort().join('|') === keys);
}

/** Beschreibung eines Behälters: "3 Schlüssel", "128 Einträge, gleich aufgebaut" */
export function describe(value) {
  if (Array.isArray(value)) return count(value.length, 'Eintrag', 'Einträge') + (isUniform(value) ? ', gleich aufgebaut' : '');
  return count(Object.keys(value).length, 'Schlüssel', 'Schlüssel');
}

/** Vorschau eines zugeklappten Objekts: erste einfache Werte, dann Listen als Anzahl */
export function preview(value, max = 3) {
  if (!isContainer(value)) return literal(value);
  if (Array.isArray(value)) return describe(value);
  const parts = [];
  for (const [k, v] of Object.entries(value)) {
    if (parts.length >= max) break;
    if (!isContainer(v)) parts.push(`${k} ${literal(v)}`);
    else if (Array.isArray(v)) parts.push(`${v.length} ${k}`);
  }
  return parts.join(', ');
}

/** Wert an einem Pfad */
export function valueAt(root, segments) {
  return segments.reduce((v, s) => (v == null ? undefined : v[s]), root);
}
