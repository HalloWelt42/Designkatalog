// Messwerte des Bildes: das Bild einer Bildebene wird einmal verkleinert gelesen (256 px breit). Daraus kommen
// Histogramm (je Kanal 64 Klassen, nach den Korrekturen darüber), Kennwerte und die Farbe unter dem Zeiger
// (Info, Statuszeile, Pipette). Gleicher Ursprung wie die Seite, darum lesbar.

/** @typedef {{ w: number, h: number, daten: Uint8ClampedArray }} Probe */

/** geladene Proben je Adresse */
const proben = $state(/** @type {Record<string, Probe | 'laedt' | 'fehlt'>} */ ({}));

/** Probe eines Bildes, sobald sie geladen ist (sonst null) @param {string | undefined} url */
export function probe(url) {
  const da = url ? proben[url] : undefined;
  return typeof da === 'object' ? da : null;
}

/** Probe einmal laden (aus einem Effekt aufrufen, nie aus einer Ableitung) @param {string | undefined} url */
export async function ladeProbe(url) {
  if (!url || proben[url] !== undefined) return;
  proben[url] = 'laedt';
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const w = 256;
    const h = Math.max(1, Math.round((w * img.naturalHeight) / img.naturalWidth));
    const leinwand = document.createElement('canvas');
    leinwand.width = w;
    leinwand.height = h;
    const ctx = /** @type {CanvasRenderingContext2D} */ (leinwand.getContext('2d', { willReadFrequently: true }));
    ctx.drawImage(img, 0, 0, w, h);
    proben[url] = { w, h, daten: ctx.getImageData(0, 0, w, h).data };
  } catch {
    proben[url] = 'fehlt';
  }
}

/** Farbe an einer Stelle des Bildes (Anteile 0 bis 1), gemittelt über n x n Probenpunkte
 * @param {Probe} p @param {number} u @param {number} v @param {number} [n] */
export function farbeBei(p, u, v, n = 1) {
  const cx = Math.round(Math.min(p.w - 1, Math.max(0, u * p.w)));
  const cy = Math.round(Math.min(p.h - 1, Math.max(0, v * p.h)));
  const r = Math.floor(n / 2);
  let summe = [0, 0, 0];
  let zahl = 0;
  for (let y = Math.max(0, cy - r); y <= Math.min(p.h - 1, cy + r); y++) {
    for (let x = Math.max(0, cx - r); x <= Math.min(p.w - 1, cx + r); x++) {
      const i = (y * p.w + x) * 4;
      summe = [summe[0] + p.daten[i], summe[1] + p.daten[i + 1], summe[2] + p.daten[i + 2]];
      zahl++;
    }
  }
  return summe.map((s) => s / zahl);
}

/** Histogramm je Kanal (64 Klassen) und Kennwerte der Helligkeit, nach einer Farbfunktion
 * @param {Probe} p @param {(rgb: number[]) => number[]} farbe */
export function histogramm(p, farbe) {
  const klassen = 64;
  const leer = () => new Array(klassen).fill(0);
  const h = { rgb: leer(), rot: leer(), gruen: leer(), blau: leer() };
  const hell = new Array(256).fill(0);
  let summe = 0;
  let zahl = 0;
  // jeder zweite Punkt reicht für die Form und hält die Rechnung schnell
  for (let i = 0; i < p.daten.length; i += 8) {
    const [r, g, b] = farbe([p.daten[i], p.daten[i + 1], p.daten[i + 2]]);
    const l = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);
    h.rot[r >> 2]++;
    h.gruen[g >> 2]++;
    h.blau[b >> 2]++;
    h.rgb[l >> 2]++;
    hell[l]++;
    summe += l;
    zahl++;
  }
  const mittel = summe / zahl;
  let quadrate = 0;
  for (let l = 0; l < 256; l++) quadrate += hell[l] * (l - mittel) ** 2;
  let lauf = 0;
  let zentral = 0;
  for (let l = 0; l < 256; l++) {
    lauf += hell[l];
    if (lauf >= zahl / 2) {
      zentral = l;
      break;
    }
  }
  return { klassen: h, mittel, abweichung: Math.sqrt(quadrate / zahl), zentral };
}

/** #rrggbb aus [r, g, b] @param {number[]} rgb */
export const hexVon = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
