// Zustand des Projekts im Code-Editor: Dateien mit drei Ständen (basis = zuletzt gesichert, gespeichert = auf der
// Platte, text = im Editor), offene Reiter, aktive Datei, gefaltete Bereiche, Verlauf der Stände.
// Eine Wahrheit: Ansicht und Leisten lesen nur hier und ändern nur über diese Funktionen.
import { DATEIEN, START_REITER, START_DATEI, STAENDE } from '../data.js';

export const projekt = $state({
  dateien: DATEIEN.map((d) => ({ pfad: d.pfad, basis: d.basis, gespeichert: d.gespeichert ?? d.basis, text: d.offen ?? d.gespeichert ?? d.basis })),
  reiter: [...START_REITER],
  aktiv: START_DATEI,
  gefaltet: /** @type {Record<string, number[]>} */ ({}),
  staende: STAENDE.map((s) => ({ ...s })),
});

export const dateiVon = (pfad) => projekt.dateien.find((d) => d.pfad === pfad);
export const nameVon = (pfad) => pfad.slice(pfad.lastIndexOf('/') + 1);
export const ungespeichert = (d) => d.text !== d.gespeichert;
export const geaendertSeitStand = (d) => d.gespeichert !== d.basis;

export function oeffne(pfad) {
  if (!dateiVon(pfad)) return false;
  if (!projekt.reiter.includes(pfad)) projekt.reiter.push(pfad);
  projekt.aktiv = pfad;
  return true;
}

/** Reiter schließen; der Nachbar wird aktiv */
export function schliesse(pfad) {
  const i = projekt.reiter.indexOf(pfad);
  if (i === -1) return;
  projekt.reiter.splice(i, 1);
  if (projekt.aktiv === pfad) projekt.aktiv = projekt.reiter[Math.min(i, projekt.reiter.length - 1)] ?? '';
}

export function aendere(pfad, text) {
  const d = dateiVon(pfad);
  if (d) d.text = text;
}

export function speichere(pfad) {
  const d = dateiVon(pfad);
  if (!d || !ungespeichert(d)) return false;
  d.gespeichert = d.text;
  return true;
}

export function speichereAlle() {
  let n = 0;
  for (const d of projekt.dateien) if (speichere(d.pfad)) n++;
  return n;
}

/** Ungespeicherte Änderungen verwerfen (zurück auf den gespeicherten Stand) */
export function verwirf(pfad) {
  const d = dateiVon(pfad);
  if (d) d.text = d.gespeichert;
}

/** Datei auf den zuletzt gesicherten Stand zurücksetzen */
export function zurueckAufStand(pfad) {
  const d = dateiVon(pfad);
  if (!d) return;
  d.gespeichert = d.basis;
  d.text = d.basis;
}

/** Gespeicherte Änderungen als neuen Stand sichern */
export function sichere(text) {
  const geaendert = projekt.dateien.filter(geaendertSeitStand);
  if (!geaendert.length) return null;
  for (const d of geaendert) d.basis = d.gespeichert;
  const jetzt = new Date();
  const zeit = `${jetzt.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })} ${jetzt.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}`;
  const kennung = Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => b.toString(16).padStart(2, '0')).join('').slice(0, 7);
  const stand = { kennung, text, zeit, dateien: geaendert.length };
  projekt.staende.unshift(stand);
  return stand;
}

export function neueDatei(pfad) {
  projekt.dateien.push({ pfad, basis: '', gespeichert: '', text: '' });
  oeffne(pfad);
}

export function loescheDatei(pfad) {
  const i = projekt.dateien.findIndex((d) => d.pfad === pfad);
  if (i === -1) return;
  projekt.dateien.splice(i, 1);
  schliesse(pfad);
  delete projekt.gefaltet[pfad];
}

// ---------- Prüfen ----------
/**
 * Hinweise einer Datei: Zeile (ab 1), Satz und Stufe (fehler, warnung, hinweis).
 * JavaScript: var, Ausgabe auf die Konsole, offene Punkte; JSON: Lesbarkeit.
 */
export function pruefe(pfad, text) {
  const out = [];
  const zeilen = text.split('\n');
  if (pfad.endsWith('.js')) {
    zeilen.forEach((z, i) => {
      if (/^\s*var\s/.test(z)) out.push({ line: i + 1, message: 'var durch let oder const ersetzen', stufe: 'warnung' });
      if (/console\.log\(/.test(z)) out.push({ line: i + 1, message: 'Ausgabe auf die Konsole vor dem Ausliefern entfernen', stufe: 'warnung' });
      if (/\/\/\s*Offen:/.test(z)) out.push({ line: i + 1, message: `Offener Punkt: ${z.replace(/.*Offen:\s*/, '')}`, stufe: 'hinweis' });
    });
  } else if (pfad.endsWith('.json') && text.trim()) {
    try {
      JSON.parse(text);
    } catch (e) {
      const msg = String(/** @type {Error} */ (e).message);
      const lc = msg.match(/line (\d+)/);
      const pos = msg.match(/position (\d+)/);
      const line = lc ? +lc[1] : pos ? text.slice(0, +pos[1]).split('\n').length : zeilen.length;
      out.push({ line, message: 'Ungültiges JSON: Komma, Klammer oder Anführungszeichen fehlt', stufe: 'fehler' });
    }
  }
  return out;
}

/** Zeilen hinzu und weg zwischen zwei Ständen (längste gemeinsame Folge) */
export function unterschied(alt, neu) {
  const a = alt.split('\n');
  const b = neu.split('\n');
  const t = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const gleich = t[0][0];
  return { hinzu: b.length - gleich, weg: a.length - gleich };
}

// ---------- Suchen und Ersetzen ----------
const maske = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Suchmuster aus Text und Schaltern; leerer Text ergibt null */
export function muster(text, { gross = false, wort = false } = {}) {
  if (!text) return null;
  const kern = maske(text);
  return new RegExp(wort ? `(?<![\\wäöüÄÖÜß])${kern}(?![\\wäöüÄÖÜß])` : kern, gross ? 'g' : 'gi');
}

/** Treffer in den Dateien: Pfad, Zeile (ab 1), Spalte, Lage im Text, Vorschau */
export function suche(text, schalter, pfade) {
  const re = muster(text, schalter);
  if (!re) return [];
  const out = [];
  for (const d of projekt.dateien) {
    if (pfade && !pfade.includes(d.pfad)) continue;
    let versatz = 0;
    d.text.split('\n').forEach((zeile, i) => {
      for (const m of zeile.matchAll(re)) {
        out.push({ pfad: d.pfad, zeile: i + 1, spalte: (m.index ?? 0) + 1, start: versatz + (m.index ?? 0), ende: versatz + (m.index ?? 0) + m[0].length, vorschau: zeile, von: m.index ?? 0, bis: (m.index ?? 0) + m[0].length });
      }
      versatz += zeile.length + 1;
    });
  }
  return out;
}

/** Alle Treffer ersetzen; liefert die Zahl je Datei */
export function ersetzeAlle(text, ersatz, schalter, pfade) {
  const re = muster(text, schalter);
  if (!re) return [];
  const out = [];
  for (const d of projekt.dateien) {
    if (pfade && !pfade.includes(d.pfad)) continue;
    const n = [...d.text.matchAll(re)].length;
    if (!n) continue;
    d.text = d.text.replace(re, () => ersatz);
    out.push({ pfad: d.pfad, anzahl: n });
  }
  return out;
}

/** Einen Treffer an fester Stelle ersetzen */
export function ersetzeTreffer(treffer, ersatz) {
  const d = dateiVon(treffer.pfad);
  if (!d) return;
  d.text = d.text.slice(0, treffer.start) + ersatz + d.text.slice(treffer.ende);
}

export { START_DATEI };
