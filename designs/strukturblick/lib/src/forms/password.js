// Einschätzung der Kennwortstärke für strukturblick/password-strength: Länge und Vielfalt der Zeichen, Abzug für
// Wiederholungen und Folgen. Stufe 0 (leer) bis 4 (stark), dazu ein Satz, was fehlt.

/** @typedef {{ level: 0 | 1 | 2 | 3 | 4, label: string, hint: string }} Strength */

/** @param {string} password @returns {Strength} */
export function ratePassword(password) {
  if (!password) return { level: 0, label: 'Leer', hint: 'Mindestens 12 Zeichen, besser ein Satz aus mehreren Wörtern.' };
  const kinds = [/[a-zäöüß]/, /[A-ZÄÖÜ]/, /\d/, /[^\p{L}\d]/u].filter((r) => r.test(password)).length;
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (password.length >= 16) score++;
  if (kinds >= 3) score++;
  if (/(.)\1{2,}/.test(password) || /(0123|1234|2345|abcd|qwer|asdf)/i.test(password)) score--;
  const level = /** @type {1 | 2 | 3 | 4} */ (Math.max(1, Math.min(4, score)));
  const missing = [];
  if (password.length < 12) missing.push(`noch ${12 - password.length} Zeichen`);
  if (kinds < 3) missing.push('Ziffern oder Zeichen mischen');
  const labels = { 1: 'Schwach', 2: 'Mäßig', 3: 'Gut', 4: 'Stark' };
  const hint = missing.length ? `Stärker mit: ${missing.join(', ')}.` : 'Lang und gemischt, so bleibt es.';
  return { level, label: labels[level], hint };
}
