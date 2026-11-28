// Prüfungen der Vorgabe (B3, r44), auf beiden Oberflächen gleich. Kein Feld ist Pflicht: geprüft wird nur, was
// ausgefüllt ist. Jede Prüfung liefert eine Deutung (gültig) oder einen Fehler mit Grund und Abhilfe, beide in Worten.
// Ergebnis: { ok: true, meaning } | { ok: false, error } | null (leer, nichts zu sagen).

/** Strichcode mit 13 Stellen und Prüfziffer (EAN-13) */
export function checkBarcode(text) {
  const t = (text ?? '').replace(/\s/g, '');
  if (!t) return null;
  if (!/^\d+$/.test(t)) return { ok: false, error: 'Nur Ziffern: ein Strichcode hat 13 Stellen.' };
  if (t.length < 13) {
    const missing = 13 - t.length;
    return { ok: false, error: `${missing === 1 ? 'Eine Ziffer fehlt' : `${missing} Ziffern fehlen`}: 13 Stellen werden gebraucht.` };
  }
  if (t.length > 13) return { ok: false, error: `${t.length - 13} Ziffern zu viel: 13 Stellen werden gebraucht.` };
  const sum = [...t.slice(0, 12)].reduce((s, c, i) => s + +c * (i % 2 ? 3 : 1), 0);
  const expected = (10 - (sum % 10)) % 10;
  return +t[12] === expected
    ? { ok: true, meaning: `13 Stellen, die Prüfziffer ${expected} stimmt.` }
    : { ok: false, error: `Die Prüfziffer stimmt nicht: erwartet wird ${expected}.` };
}

/** Zahl mit deutschem Komma; whole: die Einheit gibt es nur ganz ("Karton gibt es nur ganz: bitte 2 oder 3.") */
export function checkAmount(text, unit = '', whole = false) {
  const t = (text ?? '').trim();
  if (!t) return null;
  if (!/^\d+(,\d+)?$/.test(t)) return { ok: false, error: 'Zahl mit Komma tippen, etwa 2,5.' };
  const value = Number(t.replace(',', '.'));
  if (whole && !Number.isInteger(value)) {
    const low = Math.floor(value);
    return { ok: false, error: `${unit} gibt es nur ganz: bitte ${low || 1} oder ${low + 1}.` };
  }
  return { ok: true, meaning: `${t}${unit ? ` ${unit}` : ''}` };
}

/** Länge mit Zähler: "14 von 20 Zeichen", zu lang mit Abhilfe */
export function checkLength(text, max) {
  const n = (text ?? '').length;
  if (!n) return null;
  return n <= max
    ? { ok: true, meaning: `${n} von ${max} Zeichen` }
    : { ok: false, error: `${n} Zeichen sind ${n - max} zu viel: höchstens ${max}.` };
}

/**
 * Kennwortstärke in vier Stufen (Abschnitt 4 password-strength): 0 leer, 1 schwach, 2 mittel, 3 gut, 4 stark.
 * Gezählt werden Länge und Zeichenarten; bekannte Muster (nur Ziffern, Wiederholung, Liste) fallen auf Stufe 1.
 * @param {string} text
 * @param {string[]} [known] bekannte, oft genutzte Kennwörter
 */
export function passwordScore(text, known = ['kennwort', 'passwort', '123456', '12345678', 'qwertz', 'hallo123']) {
  const t = text ?? '';
  if (!t) return { score: 0, reasons: [] };
  const kinds = [/[a-zäöüß]/, /[A-ZÄÖÜ]/, /\d/, /[^\wäöüÄÖÜß]/].filter((r) => r.test(t)).length;
  const listed = known.includes(t.toLowerCase());
  const repeated = /^(.)\1+$/.test(t) || /^\d+$/.test(t);
  const reasons = [];
  if (t.length < 12) reasons.push(`mindestens 12 Zeichen, jetzt ${t.length}`);
  if (kinds < 3) reasons.push('Groß- und Kleinbuchstaben, Ziffern oder Zeichen mischen');
  if (listed) reasons.push('steht in bekannten Listen');
  if (repeated) reasons.push('nur Ziffern oder ein Zeichen wiederholt');
  if (listed || repeated || t.length < 8) return { score: 1, reasons };
  if (t.length >= 16 && kinds >= 3) return { score: 4, reasons };
  if (t.length >= 12 && kinds >= 2) return { score: 3, reasons };
  return { score: 2, reasons };
}
