// Laufzeit einer Arbeit in der Statuszeile (Vorgabe B10): ab 2 s "seit 9 s", ab 60 s "seit 1 min 5 s", davor nichts.

/**
 * @param {number} sekunden vergangene Zeit in Sekunden
 * @param {number} [ab] ab wann die Zeit erscheint
 * @returns {string}
 */
export function laufzeitText(sekunden, ab = 2) {
  const s = Math.floor(Math.max(0, sekunden));
  if (s < ab) return '';
  if (s < 60) return `seit ${s} s`;
  const min = Math.floor(s / 60);
  const rest = s % 60;
  return rest ? `seit ${min} min ${rest} s` : `seit ${min} min`;
}
