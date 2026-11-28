// Verringerte Bewegung als lesbarer Zustand für Effekte und Abschnitte (Vorgabe 1.11): folgt einem Wechsel der
// Systemeinstellung während der Sitzung. Aufruf in einem $effect: gibt die Abmeldung zurück.

/**
 * @param {(reduced: boolean) => void} onchange
 * @returns {() => void}
 */
export function watchReducedMotion(onchange) {
  const query = matchMedia('(prefers-reduced-motion: reduce)');
  onchange(query.matches);
  const change = (/** @type {MediaQueryListEvent} */ event) => onchange(event.matches);
  query.addEventListener('change', change);
  return () => query.removeEventListener('change', change);
}
