// Zahlen und Zeiten auf Deutsch.
const number = new Intl.NumberFormat('de-DE');

/** 1284 -> "1.284", ab 10.000 kurz: 12.400 -> "12,4 Tsd." */
export function count(n) {
  if (n < 10000) return number.format(n);
  return `${(n / 1000).toFixed(1).replace('.', ',')} Tsd.`;
}

/** Uhrzeit jetzt, etwa "09:41" */
export const clock = () => new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });

/** Einzahl oder Mehrzahl */
export const plural = (n, one, many) => `${count(n)} ${n === 1 ? one : many}`;
