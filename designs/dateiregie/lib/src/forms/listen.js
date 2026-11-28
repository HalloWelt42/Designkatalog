// Listenfeld (Vorgabe A3, lib/format.js der Vorlage): Text an Komma trennen, trimmen, Leere weg.

/** @param {string} text @returns {string[]} */
export function teile(text) {
  return String(text ?? '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);
}
