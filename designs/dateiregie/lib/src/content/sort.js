// Sortierung der Tabellen (Vorgabe C7): natürliche Reihenfolge ("Teil 2" vor "Teil 10"), deutsche Schreibweise.
// Texte beginnen aufsteigend, Zahlen und Zeiten absteigend; erneuter Klick kehrt um.

const collator = new Intl.Collator('de-DE', { numeric: true, sensitivity: 'base' });

/**
 * Vergleich zweier Werte: Zahlen als Zahlen, alles andere natürlich als Text.
 * @param {unknown} a @param {unknown} b
 */
export function naturalCompare(a, b) {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return collator.compare(String(a ?? ''), String(b ?? ''));
}

/**
 * Erste Richtung einer Spalte: Text aufsteigend, Zahl und Zeit absteigend.
 * @param {'text' | 'zahl' | 'zeit' | string | undefined} kind
 * @returns {'asc' | 'desc'}
 */
export function firstDirection(kind) {
  return kind === 'zahl' || kind === 'zeit' ? 'desc' : 'asc';
}

/**
 * Nächster Sortierstand nach einem Klick auf eine Spalte.
 * @param {{ key: string, dir: 'asc' | 'desc' } | null | undefined} current
 * @param {string} key @param {string | undefined} kind
 * @returns {{ key: string, dir: 'asc' | 'desc' }}
 */
export function nextSort(current, key, kind) {
  if (current?.key === key) return { key, dir: current.dir === 'asc' ? 'desc' : 'asc' };
  return { key, dir: firstDirection(kind) };
}

/**
 * Zeilen sortieren, ohne die Eingabe zu ändern. sortValue liefert je Zeile den Vergleichswert (sonst row[key]).
 * @template T
 * @param {T[]} rows
 * @param {{ key: string, dir: 'asc' | 'desc' } | null | undefined} sort
 * @param {(row: T, key: string) => unknown} [sortValue]
 * @returns {T[]}
 */
export function sortRows(rows, sort, sortValue = (row, key) => /** @type {any} */ (row)[key]) {
  if (!sort) return rows;
  const factor = sort.dir === 'asc' ? 1 : -1;
  return [...rows].sort((a, b) => factor * naturalCompare(sortValue(a, sort.key), sortValue(b, sort.key)));
}

/** Pfeil hinter dem Wort: " ▲" aufsteigend, " ▼" absteigend */
export const SORT_ARROW = { asc: '▲', desc: '▼' };
