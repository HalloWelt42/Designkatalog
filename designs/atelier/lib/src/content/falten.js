// Faltmarken und Bearbeiten mit gefalteten Bereichen (Code-Editor).
// Ein Bereich beginnt an einer Zeile, die mit { oder [ endet, und reicht bis zur passenden schließenden Klammer;
// gefaltet verschwinden die Zeilen dazwischen, Kopf- und Schlusszeile bleiben stehen.

/** Klammern einer Zeile ohne Zeichenketten und Zeilenkommentare zählen */
function bilanz(line) {
  const bare = line.replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`/g, '').replace(/\/\/.*$/, '');
  let d = 0;
  for (const ch of bare) {
    if (ch === '{' || ch === '[') d++;
    else if (ch === '}' || ch === ']') d--;
  }
  return d;
}

/**
 * Faltbare Bereiche: Map Startzeile -> Schlusszeile (Indizes ab 0), nur mit mindestens einer Zeile dazwischen.
 * @param {string[]} lines
 */
export function bereiche(lines) {
  const out = new Map();
  lines.forEach((line, i) => {
    if (!/[{[]\s*$/.test(line.replace(/\/\/.*$/, ''))) return;
    let depth = 0;
    for (let j = i; j < lines.length; j++) {
      depth += bilanz(lines[j]);
      if (j > i && depth <= 0) {
        if (j - i >= 2) out.set(i, j);
        return;
      }
    }
  });
  return out;
}

/**
 * Sichtbare Zeilen: je Eintrag die echte Zeile und die verborgenen Zeilen dahinter (bei gefaltetem Kopf).
 * @param {string[]} lines
 * @param {Map<number, number>} ranges
 * @param {Set<number>} folded Startzeilen gefalteter Bereiche
 */
export function sichtbar(lines, ranges, folded) {
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const end = folded.has(i) ? ranges.get(i) : undefined;
    if (end !== undefined) {
      out.push({ real: i, hidden: lines.slice(i + 1, end) });
      i = end - 1;
    } else out.push({ real: i, hidden: [] });
  }
  return out;
}

/**
 * Neuer Volltext nach einer Eingabe im sichtbaren Text. Zeilen vor und hinter der geänderten Stelle behalten ihre
 * verborgenen Zeilen und ihre Faltung; gefaltete Köpfe in der geänderten Stelle klappen auf.
 * @param {{ real: number, hidden: string[] }[]} oldView
 * @param {string[]} oldShown sichtbare Zeilen vorher
 * @param {string[]} newShown sichtbare Zeilen nachher
 * @returns {{ lines: string[], folded: Set<number> }}
 */
export function nachEingabe(oldView, oldShown, newShown) {
  let p = 0;
  while (p < oldShown.length && p < newShown.length && oldShown[p] === newShown[p]) p++;
  let s = 0;
  while (s < oldShown.length - p && s < newShown.length - p && oldShown[oldShown.length - 1 - s] === newShown[newShown.length - 1 - s]) s++;
  const lines = [];
  const folded = new Set();
  const carry = (text, entry) => {
    if (entry.hidden.length) folded.add(lines.length);
    lines.push(text, ...entry.hidden);
  };
  for (let d = 0; d < p; d++) carry(newShown[d], oldView[d]);
  const middle = newShown.slice(p, newShown.length - s);
  const opened = oldView.slice(p, oldShown.length - s).flatMap((e) => e.hidden);
  lines.push(...middle, ...opened);
  for (let k = s; k > 0; k--) carry(newShown[newShown.length - k], oldView[oldShown.length - k]);
  return { lines, folded };
}
