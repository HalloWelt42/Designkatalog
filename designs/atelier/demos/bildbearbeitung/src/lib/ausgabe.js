// Ausgabe als Datei: zeichnet den Ebenenstapel wie die Leinwand auf eine Zeichenfläche in der gewählten Größe
// (Füllung, Bild, Malebene, Form, Text mit Deckkraft, Mischmodus, Drehung und den Filtern der Einstellungsebenen)
// und gibt die Datei zum Sichern. Die Filter verweisen auf die SVG-Filter der Leinwand (praefix).
import { bildFuer } from '@designkatalog/demo-content';
import { MISCHMODUS } from '../data.js';
import { schriftVon, PFEIL_PFAD } from './geometrie.js';
import { stapel, filterFuer } from './zeichnung.js';

/** @param {string} url */
async function bildLaden(url) {
  const img = new Image();
  img.src = url;
  await img.decode();
  return img;
}

/**
 * @param {any} dok
 * @param {{ format: 'webp' | 'png' | 'jpeg', qualitaet: number, breite: number, hoehe: number, name: string, praefix: string }} wahl
 * @returns {Promise<{ datei: string, groesse: number }>}
 */
export async function ausgeben(dok, wahl) {
  const c = document.createElement('canvas');
  c.width = wahl.breite;
  c.height = wahl.hoehe;
  const ctx = /** @type {CanvasRenderingContext2D} */ (c.getContext('2d'));
  const s = wahl.breite / dok.breite;
  const t = wahl.hoehe / dok.hoehe;
  if (wahl.format === 'jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, c.width, c.height);
  }
  ctx.translate(dok.spiegeln?.h ? c.width : 0, dok.spiegeln?.v ? c.height : 0);
  ctx.scale(dok.spiegeln?.h ? -s : s, dok.spiegeln?.v ? -t : t);

  const liste = stapel(dok);
  for (const x of [...liste].reverse()) {
    const { e, kasten: k } = x;
    if (!k || !x.sichtbar) continue;
    ctx.save();
    ctx.globalAlpha = x.deck;
    ctx.globalCompositeOperation = /** @type {GlobalCompositeOperation} */ (MISCHMODUS[/** @type {keyof typeof MISCHMODUS} */ (e.blend)] === 'normal' ? 'source-over' : MISCHMODUS[/** @type {keyof typeof MISCHMODUS} */ (e.blend)] ?? 'source-over');
    ctx.filter = filterFuer(liste, x.i, wahl.praefix) || 'none';
    ctx.translate(k.x + k.w / 2, k.y + k.h / 2);
    if (e.rot) ctx.rotate((e.rot * Math.PI) / 180);
    ctx.translate(-k.w / 2, -k.h / 2);
    if (e.fuellung) {
      ctx.fillStyle = e.fuellung;
      ctx.fillRect(0, 0, k.w, k.h);
    } else if (e.quelle) {
      const b = bildFuer(e.quelle);
      if (b) {
        const img = await bildLaden(b.url);
        // wie object-fit: cover
        const f = Math.max(k.w / img.naturalWidth, k.h / img.naturalHeight);
        const sw = k.w / f;
        const sh = k.h / f;
        ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, 0, 0, k.w, k.h);
      }
    } else if (e.kind === 'bild' && e.pixel) {
      ctx.drawImage(await bildLaden(e.pixel), 0, 0, k.w, k.h);
    } else if (e.kind === 'form') {
      ctx.scale(k.w / 100, k.h / 40);
      ctx.fillStyle = e.farbe;
      ctx.fill(new Path2D(PFEIL_PFAD));
    } else if (e.kind === 'text') {
      const sch = schriftVon(e);
      const sy = (e.sy ?? 100) / 100;
      ctx.scale((e.sx ?? 100) / (e.sy ?? 100), 1);
      ctx.font = `${sch.gewicht} ${e.groesse * sy}px ${sch.familie}`;
      ctx.fillStyle = e.farbe;
      ctx.textBaseline = 'middle';
      const breite = k.w / ((e.sx ?? 100) / (e.sy ?? 100));
      const rand = e.groesse * 0.1 * sy;
      const lage = { links: ['left', rand], mitte: ['center', breite / 2], rechts: ['right', breite - rand] }[/** @type {'links'} */ (e.ausrichtung)] ?? ['left', rand];
      ctx.textAlign = /** @type {CanvasTextAlign} */ (lage[0]);
      ctx.fillText(e.text, /** @type {number} */ (lage[1]), k.h / 2);
    }
    ctx.restore();
  }

  const typ = `image/${wahl.format}`;
  const blob = /** @type {Blob} */ (await new Promise((r) => c.toBlob(r, typ, wahl.qualitaet / 100)));
  const datei = `${wahl.name}.${wahl.format === 'jpeg' ? 'jpg' : wahl.format}`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = datei;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return { datei, groesse: blob.size };
}
