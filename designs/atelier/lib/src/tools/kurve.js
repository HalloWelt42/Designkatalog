// Gradationskurve (D1): Punkte [eingabe, ausgabe] je 0 bis 255, sortiert nach Eingabe. Die Kurve ist eine monotone
// kubische Spline (Fritsch-Carlson): sie geht durch jeden Punkt und schwingt nicht über. Eine Wahrheit für Zeichnen und Werte.

/** @typedef {[number, number]} Punkt */

/** Werte der Kurve an Stelle x @param {Punkt[]} punkte @param {number} x */
export function kurvenWert(punkte, x) {
  const p = punkte;
  if (p.length === 1) return p[0][1];
  if (x <= p[0][0]) return p[0][1];
  if (x >= p[p.length - 1][0]) return p[p.length - 1][1];
  const n = p.length;
  const d = [];
  const m = [];
  for (let i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0] || 1));
  m.push(d[0]);
  for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
  m.push(d[n - 2]);
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  let k = 0;
  while (k < n - 2 && x > p[k + 1][0]) k++;
  const h = p[k + 1][0] - p[k][0];
  const t = (x - p[k][0]) / h;
  const t2 = t * t;
  const t3 = t2 * t;
  const y = (2 * t3 - 3 * t2 + 1) * p[k][1] + (t3 - 2 * t2 + t) * h * m[k] + (-2 * t3 + 3 * t2) * p[k + 1][1] + (t3 - t2) * h * m[k + 1];
  return Math.min(255, Math.max(0, y));
}

/** SVG-Pfad der Kurve im Feld 0 bis 255 (y nach unten gespiegelt) @param {Punkt[]} punkte */
export function kurvenPfad(punkte) {
  const teile = [];
  for (let x = 0; x <= 255; x += 3) teile.push(`${x},${(255 - kurvenWert(punkte, x)).toFixed(1)}`);
  teile.push(`255,${(255 - kurvenWert(punkte, 255)).toFixed(1)}`);
  return `M${teile.join(' L')}`;
}

/** Vorgaben der Kurve */
export const KURVEN_VORGABEN = {
  eigene: null,
  standard: [[0, 0], [255, 255]],
  kontrast: [[0, 0], [64, 48], [192, 208], [255, 255]],
  weicher: [[0, 0], [64, 80], [192, 176], [255, 255]],
  heller: [[0, 0], [128, 160], [255, 255]],
  negativ: [[0, 255], [255, 0]],
};

/** Mittelton-Lage der Tonwertkorrektur aus Gamma (D2): Gamma 1 liegt mittig, größer hellt auf (Griff nach links) */
export const grauLage = (/** @type {number} */ gamma) => Math.pow(0.5, gamma);
/** Gamma aus der Lage des Graugriffs (0 bis 1 zwischen Schwarz und Weiß) @param {number} t */
export const gammaAus = (t) => Math.min(9.99, Math.max(0.1, Math.round((Math.log(Math.min(0.999, Math.max(0.001, t))) / Math.log(0.5)) * 100) / 100));
