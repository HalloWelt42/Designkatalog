// Datum der Formulare (G7 Datumsfeld, Kalender): ISO-Text "JJJJ-MM-TT" als einzige Wahrheit, gelesen und geschrieben
// ohne Zeitzone (Mittag, damit kein Tageswechsel durch Sommerzeit entsteht). Woche beginnt am Montag.

export const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
export const WOCHENTAGE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
export const WOCHENTAGE_LANG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];

const zwei = (/** @type {number} */ n) => String(n).padStart(2, '0');

/** @param {number} j @param {number} m 1 bis 12 @param {number} t */
export const isoVon = (j, m, t) => `${String(j).padStart(4, '0')}-${zwei(m)}-${zwei(t)}`;

/** ISO-Text lesen; ungültig gibt null @param {string | undefined | null} iso */
export function teile(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  if (!m) return null;
  const [j, mo, t] = [+m[1], +m[2], +m[3]];
  return gueltig(j, mo, t) ? { j, m: mo, t } : null;
}

/** Tage im Monat @param {number} j @param {number} m 1 bis 12 */
export const tageImMonat = (j, m) => new Date(j, m, 0).getDate();

/** Gibt es den Tag? @param {number} j @param {number} m @param {number} t */
export const gueltig = (j, m, t) => j >= 1 && m >= 1 && m <= 12 && t >= 1 && t <= tageImMonat(j, m);

/** Heute als ISO-Text */
export function heute() {
  const d = new Date();
  return isoVon(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

/** Tage verschieben @param {string} iso @param {number} tage */
export function plusTage(iso, tage) {
  const p = teile(iso);
  if (!p) return iso;
  const d = new Date(p.j, p.m - 1, p.t + tage, 12);
  return isoVon(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

/** Monate verschieben, der Tag bleibt (am Monatsende gekürzt) @param {string} iso @param {number} monate */
export function plusMonate(iso, monate) {
  const p = teile(iso);
  if (!p) return iso;
  const index = p.j * 12 + (p.m - 1) + monate;
  const j = Math.floor(index / 12);
  const m = (index % 12) + 1;
  return isoVon(j, m, Math.min(p.t, tageImMonat(j, m)));
}

/** Wochentag 0 = Montag @param {string} iso */
export function wochentag(iso) {
  const p = teile(iso);
  if (!p) return 0;
  return (new Date(p.j, p.m - 1, p.t, 12).getDay() + 6) % 7;
}

/** Deutsche Schreibweise "28.11.2026" @param {string | undefined | null} iso */
export function deutsch(iso) {
  const p = teile(iso);
  return p ? `${zwei(p.t)}.${zwei(p.m)}.${p.j}` : '';
}

/** Lang für Vorleser "Samstag, 28. November 2026" @param {string} iso */
export function langText(iso) {
  const p = teile(iso);
  return p ? `${WOCHENTAGE_LANG[wochentag(iso)]}, ${p.t}. ${MONATE[p.m - 1]} ${p.j}` : '';
}

/**
 * Raster eines Monats: 6 Wochen zu 7 Tagen ab dem Montag vor dem Ersten.
 * @param {number} j @param {number} m 1 bis 12
 * @returns {{ iso: string, tag: number, imMonat: boolean }[]}
 */
export function monatsRaster(j, m) {
  const erster = isoVon(j, m, 1);
  const start = plusTage(erster, -wochentag(erster));
  return Array.from({ length: 42 }, (_, i) => {
    const iso = plusTage(start, i);
    const p = /** @type {{ j: number, m: number, t: number }} */ (teile(iso));
    return { iso, tag: p.t, imMonat: p.m === m && p.j === j };
  });
}

/** Liegt der Tag in den Grenzen? ISO-Texte vergleichen sich wie Zahlen @param {string} iso @param {string} [min] @param {string} [max] */
export const imBereich = (iso, min, max) => (!min || iso >= min) && (!max || iso <= max);
