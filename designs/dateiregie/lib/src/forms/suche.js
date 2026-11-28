// Suche in Einträgen (Auswahl mit Suche): Groß und klein egal; Leerzeichen, Unterstrich, Bindestrich gelten gleich
// (wie "Name enthält", Vorgabe C4). Liefert den Text in Teilen mit Treffer-Kennzeichen oder null ohne Treffer.

const gleich = (/** @type {string} */ t) => t.toLowerCase().replace(/[\s_-]/g, ' ');

/**
 * @param {string} text
 * @param {string} query
 * @returns {{ text: string, hit: boolean }[] | null}
 */
export function trefferTeile(text, query) {
  const q = gleich(query.trim());
  if (!q) return [{ text, hit: false }];
  const at = gleich(text).indexOf(q);
  if (at === -1) return null;
  return [
    { text: text.slice(0, at), hit: false },
    { text: text.slice(at, at + q.length), hit: true },
    { text: text.slice(at + q.length), hit: false },
  ].filter((p) => p.text);
}
