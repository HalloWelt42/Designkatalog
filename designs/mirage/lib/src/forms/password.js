// Bewertung eines Kennworts für mirage/password-strength: fünf Regeln, Stufe 0 bis 4.

export const PASSWORD_RULES = [
  { id: 'length', label: 'Mindestens 8 Zeichen', test: (v) => v.length >= 8 },
  { id: 'case', label: 'Groß- und Kleinbuchstaben', test: (v) => /[a-zäöüß]/.test(v) && /[A-ZÄÖÜ]/.test(v) },
  { id: 'digit', label: 'Mindestens eine Ziffer', test: (v) => /\d/.test(v) },
  { id: 'symbol', label: 'Mindestens ein Sonderzeichen', test: (v) => /[^A-Za-zÄÖÜäöüß0-9]/.test(v) },
  { id: 'long', label: '12 Zeichen oder mehr', test: (v) => v.length >= 12 },
];

export const STRENGTH_LABELS = ['Sehr schwach', 'Schwach', 'Mittel', 'Gut', 'Stark'];

/**
 * @param {string} value
 * @returns {{ score: 0 | 1 | 2 | 3 | 4, passed: Set<string> }}
 */
export function ratePassword(value) {
  const passed = new Set(PASSWORD_RULES.filter((r) => r.test(value)).map((r) => r.id));
  if (!value) return { score: 0, passed };
  // kurze Kennwörter bleiben schwach, egal wie gemischt
  const raw = Math.max(0, passed.size - 1);
  const score = /** @type {0 | 1 | 2 | 3 | 4} */ (passed.has('length') ? Math.max(1, Math.min(4, raw)) : Math.min(1, raw));
  return { score, passed };
}
