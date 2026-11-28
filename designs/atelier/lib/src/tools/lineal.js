// Teilung der Lineale (B7, wbjs:365-377): Schritt nach Zoom (50 px ab 0,8, 100 px ab 0,3, sonst 200 px), Striche alle
// Fünftel: lang mit Zahl, mittel auf der Hälfte, sonst kurz. Zahlen in Bildpixeln, auch negativ.

/** @param {number} zoom */
export const schrittVon = (zoom) => (zoom >= 0.8 ? 50 : zoom >= 0.3 ? 100 : 200);

/**
 * Striche eines Lineals.
 * @param {number} start Bildpixel am Anfang des Lineals
 * @param {number} laenge Länge des Lineals in Bildschirmpunkten
 * @param {number} zoom
 * @returns {{ px: number, wert: number, art: 'lang' | 'mittel' | 'kurz' }[]}
 */
export function striche(start, laenge, zoom) {
  const schritt = schrittVon(zoom);
  const fein = schritt / 5;
  const ende = start + laenge / zoom;
  const liste = [];
  for (let wert = Math.ceil(start / fein) * fein; wert <= ende; wert += fein) {
    const rest = ((wert % schritt) + schritt) % schritt;
    const art = rest === 0 ? 'lang' : rest === schritt / 2 ? 'mittel' : 'kurz';
    liste.push({ px: (wert - start) * zoom, wert: Math.round(wert), art: /** @type {'lang' | 'mittel' | 'kurz'} */ (art) });
  }
  return liste;
}
