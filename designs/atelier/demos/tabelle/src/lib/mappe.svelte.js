// Zustand der Arbeitsmappe: Blätter mit Eingaben, Zahlformaten, Spaltenbreiten und Diagramm, dazu Rückgängig und
// Wiederholen. Eine Wahrheit: alle Änderungen laufen über die Funktionen hier, jede legt vorher einen Schnappschuss ab.
import { BLAETTER } from '../data.js';
import { adresse, verschiebe, rechneBlatt } from './formel.js';

const kopie = (x) => structuredClone($state.snapshot(x));

export const mappe = $state({
  blaetter: BLAETTER.map((b) => structuredClone(b)),
  aktiv: BLAETTER[0].id,
});

const zurueck = $state(/** @type {any[]} */ ([]));
const vor = $state(/** @type {any[]} */ ([]));
export const verlauf = {
  get kannZurueck() {
    return zurueck.length > 0;
  },
  get kannVor() {
    return vor.length > 0;
  },
  get letzter() {
    return zurueck.at(-1)?.was ?? '';
  },
  get naechster() {
    return vor.at(-1)?.was ?? '';
  },
};

export const blattVon = (id) => mappe.blaetter.find((b) => b.id === id);
export const aktivesBlatt = () => blattVon(mappe.aktiv) ?? mappe.blaetter[0];

/** Werte eines Blatts (gerechnet) */
export const werteVon = (blatt) => rechneBlatt(blatt.zellen);

function merke(was) {
  zurueck.push({ was, aktiv: mappe.aktiv, blaetter: kopie(mappe.blaetter) });
  if (zurueck.length > 100) zurueck.shift();
  vor.length = 0;
}

export function rueckgaengig() {
  const s = zurueck.pop();
  if (!s) return '';
  vor.push({ was: s.was, aktiv: mappe.aktiv, blaetter: kopie(mappe.blaetter) });
  mappe.blaetter = s.blaetter;
  if (blattVon(s.aktiv)) mappe.aktiv = s.aktiv;
  return s.was;
}

export function wiederholen() {
  const s = vor.pop();
  if (!s) return '';
  zurueck.push({ was: s.was, aktiv: mappe.aktiv, blaetter: kopie(mappe.blaetter) });
  mappe.blaetter = s.blaetter;
  if (blattVon(s.aktiv)) mappe.aktiv = s.aktiv;
  return s.was;
}

/** Zellen einer Spanne als Liste von Adressen */
export function adressenIn({ r0, c0, r1, c1 }) {
  const out = [];
  for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) out.push(adresse(r, c));
  return out;
}

/** Eingabe in eine Zelle schreiben (leer löscht) */
export function setze(addr, roh, was = `Eingabe in ${addr}`) {
  const blatt = aktivesBlatt();
  if ((blatt.zellen[addr] ?? '') === roh) return false;
  merke(was);
  if (roh === '') delete blatt.zellen[addr];
  else blatt.zellen[addr] = roh;
  return true;
}

/** Inhalte einer Spanne löschen (Formate bleiben) */
export function leere(spanne, was) {
  const blatt = aktivesBlatt();
  const betroffen = adressenIn(spanne).filter((a) => a in blatt.zellen);
  if (!betroffen.length) return 0;
  merke(was);
  for (const a of betroffen) delete blatt.zellen[a];
  return betroffen.length;
}

/** Zahlformat einer Spanne ändern: patch oder Funktion des bisherigen Formats */
export function formatiere(spanne, patch, was) {
  const blatt = aktivesBlatt();
  merke(was);
  for (const a of adressenIn(spanne)) {
    const alt = blatt.format[a] ?? { art: 'standard', dez: 2 };
    blatt.format[a] = { ...alt, ...(typeof patch === 'function' ? patch(alt) : patch) };
  }
}

/** Format der Zelle (oder Vorgabe) */
export const formatVon = (blatt, addr) => blatt.format[addr] ?? { art: 'standard', dez: 2, tausender: true };

/** Zwischenablage der Mappe: Eingaben und Formate einer Spanne samt Ursprung */
let ablage = /** @type {{ spanne: any, zellen: (string | undefined)[][], format: any[][], ausschneiden: boolean, blatt: string } | null} */ (null);
export const hatAblage = () => ablage !== null;

export function kopiere(spanne, ausschneiden = false) {
  const blatt = aktivesBlatt();
  const zellen = [];
  const format = [];
  for (let r = spanne.r0; r <= spanne.r1; r++) {
    const zz = [];
    const ff = [];
    for (let c = spanne.c0; c <= spanne.c1; c++) {
      zz.push(blatt.zellen[adresse(r, c)]);
      ff.push(blatt.format[adresse(r, c)]);
    }
    zellen.push(zz);
    format.push(ff);
  }
  ablage = { spanne, zellen, format, ausschneiden, blatt: blatt.id };
  // als Tabulatortext auch in die Zwischenablage des Systems, falls erlaubt
  try {
    navigator.clipboard?.writeText(zellen.map((z) => z.map((v) => v ?? '').join('\t')).join('\n')).catch(() => {});
  } catch {}
  return zellen.length * (zellen[0]?.length ?? 0);
}

/** Einfügen ab der linken oberen Zelle; Bezüge in Formeln wandern mit (außer mit "$") */
export function einfuege(ziel) {
  if (!ablage) return 0;
  const blatt = aktivesBlatt();
  merke(ablage.ausschneiden ? 'Ausschneiden und Einfügen' : 'Einfügen');
  const dz = ziel.r - ablage.spanne.r0;
  const ds = ziel.c - ablage.spanne.c0;
  if (ablage.ausschneiden) {
    const quelle = blattVon(ablage.blatt);
    if (quelle) for (const a of adressenIn(ablage.spanne)) delete quelle.zellen[a];
  }
  ablage.zellen.forEach((zeile, i) =>
    zeile.forEach((roh, j) => {
      const a = adresse(ziel.r + i, ziel.c + j);
      if (roh === undefined) delete blatt.zellen[a];
      else blatt.zellen[a] = ablage.ausschneiden ? roh : verschiebe(roh, dz, ds);
      const f = ablage.format[i][j];
      if (f) blatt.format[a] = f;
    }),
  );
  const n = ablage.zellen.length * ablage.zellen[0].length;
  if (ablage.ausschneiden) ablage = null;
  return n;
}

/** Zeilen einer Spanne nach ihrer ersten Spalte sortieren (nur Eingaben ohne Formel werden bewegt) */
export function sortiere(spanne, richtung, werte) {
  const blatt = aktivesBlatt();
  const zeilen = [];
  for (let r = spanne.r0; r <= spanne.r1; r++) {
    const roh = [];
    for (let c = spanne.c0; c <= spanne.c1; c++) roh.push(blatt.zellen[adresse(r, c)]);
    zeilen.push({ schluessel: werte[adresse(r, spanne.c0)], roh, r });
  }
  if (zeilen.some((z) => z.roh.some((v) => v?.startsWith('=')))) return false;
  merke(richtung === 'auf' ? 'Aufsteigend sortieren' : 'Absteigend sortieren');
  const f = richtung === 'auf' ? 1 : -1;
  zeilen.sort((a, b) => {
    const x = a.schluessel;
    const y = b.schluessel;
    if (x == null) return 1;
    if (y == null) return -1;
    if (typeof x === 'number' && typeof y === 'number') return (x - y) * f;
    return String(x).localeCompare(String(y), 'de') * f;
  });
  zeilen.forEach((z, i) =>
    z.roh.forEach((roh, j) => {
      const a = adresse(spanne.r0 + i, spanne.c0 + j);
      if (roh === undefined) delete blatt.zellen[a];
      else blatt.zellen[a] = roh;
    }),
  );
  return true;
}

export function neuesBlatt() {
  let n = mappe.blaetter.length + 1;
  while (mappe.blaetter.some((b) => b.id === `blatt-${n}`)) n++;
  merke('Neues Blatt');
  const blatt = { id: `blatt-${n}`, name: `Blatt ${n}`, breiten: {}, zellen: {}, format: {}, diagramm: { kategorien: 'A1:A5', reihen: 'B1:B5', art: 'saeulen' } };
  mappe.blaetter.push(blatt);
  mappe.aktiv = blatt.id;
  return blatt;
}

export function benenne(id, name) {
  const blatt = blattVon(id);
  if (!blatt || blatt.name === name) return;
  merke(`Blatt umbenennen in ${name}`);
  blatt.name = name;
}

export function entferneBlatt(id) {
  const i = mappe.blaetter.findIndex((b) => b.id === id);
  if (i === -1 || mappe.blaetter.length === 1) return;
  merke(`Blatt ${mappe.blaetter[i].name} löschen`);
  mappe.blaetter.splice(i, 1);
  if (mappe.aktiv === id) mappe.aktiv = mappe.blaetter[Math.max(0, i - 1)].id;
}

export function setzeDiagramm(patch) {
  const blatt = aktivesBlatt();
  blatt.diagramm = { ...blatt.diagramm, ...patch };
}
