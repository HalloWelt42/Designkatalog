// Anzeigeformate der Dateiliste (Vorgabe C7, lib/format.js der Vorlage): Größe in deutscher Schreibweise mit höchstens
// einer Nachkommastelle ("2,4 MB"), unter 1024 in B; Zeit als "TT.MM.JJJJ, hh:mm".

const EINHEITEN = ['KB', 'MB', 'GB', 'TB'];

/** @param {number} bytes */
export function formatGroesse(bytes) {
  if (!Number.isFinite(bytes) || bytes < 1024) return `${Math.max(0, Math.round(bytes || 0))} B`;
  let wert = bytes / 1024;
  let i = 0;
  while (wert >= 1024 && i < EINHEITEN.length - 1) {
    wert /= 1024;
    i++;
  }
  return `${wert.toLocaleString('de-DE', { maximumFractionDigits: wert < 100 ? 1 : 0 })} ${EINHEITEN[i]}`;
}

const zwei = (n) => String(n).padStart(2, '0');

/** @param {Date | string | number} zeit */
export function formatZeit(zeit) {
  const d = zeit instanceof Date ? zeit : new Date(zeit);
  if (Number.isNaN(d.getTime())) return '-';
  return `${zwei(d.getDate())}.${zwei(d.getMonth() + 1)}.${d.getFullYear()}, ${zwei(d.getHours())}:${zwei(d.getMinutes())}`;
}

/** Endung eines Dateinamens ohne Punkt, klein; ohne Endung leer */
export function endungVon(name) {
  const m = /\.([^./]+)$/.exec(String(name ?? ''));
  return m ? m[1].toLowerCase() : '';
}

/** Name ohne Endung (für das Feld an Ort und Stelle, D4) */
export function stammVon(name) {
  const e = endungVon(name);
  return e ? String(name).slice(0, -(e.length + 1)) : String(name ?? '');
}
