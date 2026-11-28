// Teilung der Abschnittsraster: so viele ganze Teile, dass die Einträge eine volle Reihe füllen (nie 3 + 1).
// Drei oder sechs Einträge nehmen drei Teile, ab vier sonst vier, weniger als drei ihre eigene Zahl.

/** @param {number} anzahl @returns {1 | 2 | 3 | 4} */
export function teileFuer(anzahl) {
  if (anzahl <= 2) return /** @type {1 | 2} */ (Math.max(1, anzahl));
  if (anzahl % 3 === 0 && anzahl % 4 !== 0) return 3;
  return 4;
}
