// Mehrfachauswahl (C5 gebaut, G6): eine Regel für Ebenenliste, Symbolansicht, Auswahlfläche und Datenraster.
// Klick wählt allein, Befehlstaste (oder Strg) nimmt dazu oder heraus, Umschalt wählt die Spanne vom Anker bis hier
// (mit Befehlstaste zusätzlich zur bisherigen Wahl). Der Anker ist das zuletzt allein oder mit Befehlstaste gewählte Teil.

/**
 * @param {string[]} order alle Kennungen in Anzeigereihenfolge
 * @param {string[]} selected bisher gewählte Kennungen
 * @param {string} id angeklicktes Teil
 * @param {{ meta?: boolean, shift?: boolean }} mods
 * @param {string | null} anchor bisheriger Anker
 * @returns {{ selected: string[], anchor: string }}
 */
export function waehle(order, selected, id, mods, anchor) {
  const { meta = false, shift = false } = mods;
  if (shift && anchor && order.includes(anchor)) {
    const a = order.indexOf(anchor);
    const b = order.indexOf(id);
    const span = order.slice(Math.min(a, b), Math.max(a, b) + 1);
    const base = meta ? selected.filter((s) => !span.includes(s)) : [];
    return { selected: sortiert(order, [...base, ...span]), anchor };
  }
  if (meta) {
    const next = selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id];
    return { selected: sortiert(order, next), anchor: id };
  }
  return { selected: [id], anchor: id };
}

/** Modifikatoren eines Ereignisses (Befehlstaste oder Strg zählen gleich) */
export function mods(event) {
  return { meta: event.metaKey || event.ctrlKey, shift: event.shiftKey };
}

/** Kennungen in Anzeigereihenfolge */
export function sortiert(order, ids) {
  const set = new Set(ids);
  return order.filter((id) => set.has(id));
}

/** Überschneiden sich zwei Rechtecke (DOMRect oder { left, top, right, bottom })? */
export function ueberschneidet(a, b) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}
