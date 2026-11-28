// Holt einen Eintrag in seinem eigenen Rollbereich ins Bild (Liste, Ordnerbaum, Fensterliste), ohne die Seite zu rollen.
// scrollIntoView würde alle rollenden Vorfahren bewegen, auch das Dokument: Eine offen eingehängte Liste
// zöge die ganze Seite zu sich (beim Laden des Kitchensinks sprang die Seite so zur Auswahl).

/** Nächster Vorfahr, der selbst senkrecht rollt; ohne einen solchen null (dann wird nichts gerollt). */
function rollbereich(el) {
  for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY;
    if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) return p;
  }
  return null;
}

/**
 * Rollt nur den Rollbereich des Eintrags so, dass der Eintrag ganz sichtbar ist (wie block: 'nearest').
 * @param {Element | null | undefined} item
 * @param {Element | null} [bereich] eigener Rollbereich; ohne Angabe der nächste rollende Vorfahr
 */
export function rolleInBereich(item, bereich = null) {
  if (!item) return;
  const box = bereich ?? rollbereich(item);
  if (!box) return;
  const b = box.getBoundingClientRect();
  const r = item.getBoundingClientRect();
  if (r.top < b.top) box.scrollTop -= b.top - r.top;
  else if (r.bottom > b.bottom) box.scrollTop += r.bottom - b.bottom;
}
