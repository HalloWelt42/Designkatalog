// Wert je Containerstufe in Klassen übersetzen: 3 oder { base: 1, '@md': 2, '@3xl': 3 }.
/**
 * @param {number | Record<string, number> | undefined} value
 * @param {Record<string, Record<number, string>>} table
 */
export function responsive(value, table) {
  if (value === undefined || value === null) return [];
  if (typeof value !== 'object') return [table.base[value]];
  return Object.entries(value).map(([key, v]) => table[key]?.[v]).filter(Boolean);
}
