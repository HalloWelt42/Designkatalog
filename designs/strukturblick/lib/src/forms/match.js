// Unscharfe Suche wie in der Befehlspalette (Vorgabe D4): erst ein zusammenhängender Treffer, sonst die Buchstaben
// der Suche in ihrer Reihenfolge, auch verstreut ("Ta... b..."). Liefert die Teile des Textes mit Treffermarke.

/**
 * @param {string} text
 * @param {string} query
 * @returns {{ text: string, hit: boolean }[] | null} null, wenn die Suche nicht passt
 */
export function matchParts(text, query) {
  const q = query.trim().toLocaleLowerCase('de-DE');
  if (!q) return [{ text, hit: false }];
  const lower = text.toLocaleLowerCase('de-DE');
  const at = lower.indexOf(q);
  if (at !== -1) {
    return [
      { text: text.slice(0, at), hit: false },
      { text: text.slice(at, at + q.length), hit: true },
      { text: text.slice(at + q.length), hit: false },
    ].filter((p) => p.text);
  }
  /** @type {boolean[]} */
  const marks = [];
  let k = 0;
  for (let i = 0; i < text.length; i++) {
    const hit = k < q.length && lower[i] === q[k];
    if (hit) k++;
    marks.push(hit);
  }
  if (k < q.length) return null;
  /** @type {{ text: string, hit: boolean }[]} */
  const parts = [];
  for (let i = 0; i < text.length; i++) {
    const last = parts[parts.length - 1];
    if (last && last.hit === marks[i]) last.text += text[i];
    else parts.push({ text: text[i], hit: marks[i] });
  }
  return parts;
}

/** Rangfolge: zusammenhängende Treffer vor verstreuten, frühe vor späten. @param {{ text: string, hit: boolean }[]} parts */
export function matchScore(parts) {
  const hits = parts.filter((p) => p.hit).length;
  const first = parts[0]?.hit ? 0 : (parts[0]?.text.length ?? 0);
  return hits * 100 + first;
}
