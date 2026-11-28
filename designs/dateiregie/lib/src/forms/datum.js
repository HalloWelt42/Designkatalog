// Datumshilfen für dateiregie/date-input und dateiregie/calendar: Anzeige deutsch TT.MM.JJJJ, Wert als ISO JJJJ-MM-TT.
// Gerechnet wird in Ortszeit ohne Uhrzeit, damit kein Tag über Zeitzonen verrutscht.

export const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
export const WEEKDAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
export const WEEKDAYS_LONG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];

const pad = (/** @type {number} */ n, width = 2) => String(n).padStart(width, '0');

/** Echtes Datum aus Tag, Monat, Jahr oder null. */
function build(/** @type {number} */ day, /** @type {number} */ month, /** @type {number} */ year) {
  const d = new Date(year, month - 1, day);
  return d.getFullYear() === year && d.getMonth() === month - 1 && d.getDate() === day ? d : null;
}

/** @param {Date} d */
export const toIso = (d) => `${pad(d.getFullYear(), 4)}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** @param {string | null | undefined} iso @returns {Date | null} */
export function fromIso(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  return m ? build(Number(m[3]), Number(m[2]), Number(m[1])) : null;
}

/** @param {Date} d */
export const formatDe = (d) => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${pad(d.getFullYear(), 4)}`;

/** @param {string} text @returns {Date | null} */
export function parseDe(text) {
  const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(text.trim());
  return m ? build(Number(m[1]), Number(m[2]), Number(m[3])) : null;
}

/** Eingabe auf Ziffern begrenzen und die Punkte selbst setzen: "1203" wird "12.03". @param {string} text */
export function maskDe(text) {
  const digits = text.replace(/\D/g, '').slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean).join('.');
}

/** @param {Date} a @param {Date} b */
export const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/** @param {Date} d @param {number} days */
export const addDays = (d, days) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + days);

/** Gleicher Tag im anderen Monat, am Monatsende gekappt. @param {Date} d @param {number} months */
export function addMonths(d, months) {
  const first = new Date(d.getFullYear(), d.getMonth() + months, 1);
  const last = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  return new Date(first.getFullYear(), first.getMonth(), Math.min(d.getDate(), last));
}

/** Wochentag mit Montag = 0. @param {Date} d */
export const weekdayMon = (d) => (d.getDay() + 6) % 7;

/** Sechs Wochen ab dem Montag vor dem Monatsersten, je Woche sieben Tage. @param {number} year @param {number} month 0 bis 11 */
export function monthGrid(year, month) {
  const first = new Date(year, month, 1);
  const start = addDays(first, -weekdayMon(first));
  return Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(start, w * 7 + d)));
}

/** Liegt der Tag zwischen min und max (ISO, beide offen möglich)? @param {Date} d @param {string} [min] @param {string} [max] */
export function inBounds(d, min, max) {
  const iso = toIso(d);
  return (!min || iso >= min) && (!max || iso <= max);
}
