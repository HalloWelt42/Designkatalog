// Kennwortstärke (Abschnitt 4 password-strength): grobe Schätzung aus Länge und Zeichenarten, 0 bis 4.
// Eine Wahrheit für Stufe, Wort, Farbe und Leuchte; die Anzeige liest nur STAERKEN.

/** Stufen: Wort, Ton der Balken und Leuchte, Anzahl gefüllter Balken */
export const STAERKEN = [
  { stufe: 0, wort: 'Noch kein Kennwort', ton: 'aus', balken: 0 },
  { stufe: 1, wort: 'Schwach', ton: 'gefahr', balken: 1 },
  { stufe: 2, wort: 'Mittel', ton: 'warn', balken: 2 },
  { stufe: 3, wort: 'Stark', ton: 'gut', balken: 3 },
  { stufe: 4, wort: 'Sehr stark', ton: 'gut', balken: 4 },
];

/**
 * Stufe eines Kennworts: Länge zählt am meisten, Zeichenarten (klein, groß, Ziffer, Zeichen) heben.
 * @param {string} kennwort
 * @returns {0 | 1 | 2 | 3 | 4}
 */
export function staerkeVon(kennwort) {
  const text = String(kennwort ?? '');
  if (!text) return 0;
  const arten = [/[a-zäöüß]/, /[A-ZÄÖÜ]/, /\d/, /[^\wäöüßÄÖÜ]/].filter((r) => r.test(text)).length;
  let punkte = 0;
  if (text.length >= 8) punkte++;
  if (text.length >= 12) punkte++;
  if (text.length >= 16) punkte++;
  if (arten >= 3) punkte++;
  if (arten === 4 && text.length >= 10) punkte++;
  return /** @type {0 | 1 | 2 | 3 | 4} */ (Math.max(1, Math.min(4, punkte)));
}

/** Prüfpunkte, die unter dem Feld erfüllt oder offen stehen */
export const REGELN = [
  { id: 'laenge', wort: 'mindestens 12 Zeichen', test: (/** @type {string} */ t) => t.length >= 12 },
  { id: 'gross', wort: 'Groß- und Kleinbuchstaben', test: (/** @type {string} */ t) => /[a-zäöüß]/.test(t) && /[A-ZÄÖÜ]/.test(t) },
  { id: 'ziffer', wort: 'eine Ziffer', test: (/** @type {string} */ t) => /\d/.test(t) },
  { id: 'zeichen', wort: 'ein Sonderzeichen', test: (/** @type {string} */ t) => /[^\wäöüßÄÖÜ]/.test(t) },
];
