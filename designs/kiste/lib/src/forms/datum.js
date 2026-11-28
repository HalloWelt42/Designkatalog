// Datum für Datumsfeld, Datums-Blatt und Kalender (Vorgabe B3, B23, C5, r44): nachsichtig beim Tippen, Deutung in
// Worten, Monatsraster mit Montag als erstem Tag. Reine Funktionen ohne Zustand.

const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const WEEKDAYS = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
/** Kurzformen für den Kopf des Kalenders, Montag zuerst */
export const WEEKDAYS_SHORT = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

/** Tag ohne Uhrzeit */
export const dayOnly = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
export const sameDay = (a, b) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
export const monthName = (month) => MONTHS[month];

/** 10.10.2026 */
export function formatDate(date) {
  if (!date) return '';
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  return `${dd}.${mm}.${date.getFullYear()}`;
}

/** ISO 2026-10-10 (für Formulare und Daten) */
export function isoDate(date) {
  if (!date) return '';
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function fromIso(text) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text ?? '');
  return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
}

const fullYear = (y) => (y.length === 2 ? 2000 + +y : +y);
const valid = (y, m, d) => {
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d ? date : null;
};

/**
 * Liest getipptes Datum nachsichtig: "101026" und "10.10.26" werden 10.10.2026, "10.2026" das Monatsende,
 * "1.1.2027" mit und ohne führende Null.
 * @returns {{ date: Date | null, error?: string }} leer ergibt date null ohne Fehler
 */
export function parseDate(text) {
  const t = (text ?? '').trim();
  if (!t) return { date: null };
  let m = /^(\d{2})(\d{2})(\d{2}|\d{4})$/.exec(t);
  if (!m) m = /^(\d{1,2})[.\-/ ](\d{1,2})[.\-/ ](\d{2}|\d{4})$/.exec(t);
  if (m) {
    const date = valid(fullYear(m[3]), +m[2], +m[1]);
    return date ? { date } : { date: null, error: 'Dieses Datum gibt es nicht.' };
  }
  m = /^(\d{1,2})[.\-/ ](\d{4})$/.exec(t);
  if (m) {
    const month = +m[1];
    if (month < 1 || month > 12) return { date: null, error: 'Diesen Monat gibt es nicht.' };
    return { date: new Date(+m[2], month, 0) };
  }
  return { date: null, error: 'Datum so tippen: 10.10.2026, kurz 101026 oder 10.2026.' };
}

/** Abstand in Tagen in Worten: heute, morgen, in 7 Tagen, vor 2 Tagen */
export function relativeDays(date, today = new Date()) {
  const diff = Math.round((dayOnly(date) - dayOnly(today)) / 86400000);
  if (diff === 0) return 'heute';
  if (diff === 1) return 'morgen';
  if (diff === -1) return 'gestern';
  return diff > 0 ? `in ${diff} Tagen` : `vor ${-diff} Tagen`;
}

/** Deutung eines Datums: "Samstag, 10. Oktober 2026, in 7 Tagen" */
export function describeDate(date, today = new Date()) {
  if (!date) return '';
  return `${WEEKDAYS[date.getDay()]}, ${date.getDate()}. ${MONTHS[date.getMonth()]} ${date.getFullYear()}, ${relativeDays(date, today)}`;
}

/** Schnellwahl der Haltbarkeit: Tage, Wochen, Monate oder Jahre ab heute */
export function addSpan(today, span) {
  const d = dayOnly(today);
  if (span.unit === 'tag') d.setDate(d.getDate() + span.amount);
  if (span.unit === 'woche') d.setDate(d.getDate() + 7 * span.amount);
  if (span.unit === 'monat') d.setMonth(d.getMonth() + span.amount);
  if (span.unit === 'jahr') d.setFullYear(d.getFullYear() + span.amount);
  return d;
}

/** Vorschlag der Vorgabe (h24): in 1 Woche, in 1 Monat, in 1 Jahr */
export const QUICK_SPANS = [
  { label: 'in 1 Woche', amount: 1, unit: 'woche' },
  { label: 'in 1 Monat', amount: 1, unit: 'monat' },
  { label: 'in 1 Jahr', amount: 1, unit: 'jahr' },
];

/** Monatsraster: 6 Wochen ab dem Montag vor dem Monatsersten */
export function monthGrid(year, month) {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - offset);
  return Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
}
