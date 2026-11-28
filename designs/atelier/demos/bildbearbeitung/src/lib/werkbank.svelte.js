// Zustand der Werkbank und ihre Befehle an einem Ort: offene Dokumente mit Ebenen und Verlauf, Werkzeug und seine
// Optionen, Farben, Ansicht (Lineale, Raster, Hilfslinien) und Meldungen. Menüs, Tastenkürzel, Optionsleiste, Tafeln
// und Kontextmenüs rufen dieselben Befehle; nichts davon steht doppelt.
import { startDokumente, KORREKTUREN, WERKZEUG } from '../data.js';
import { neuerVerlauf, springe } from './verlauf.js';
import { ergaenze } from './korrektur.js';
import { kastenVon } from './geometrie.js';

const dokumente = startDokumente().map((d) => ({ ...d, spiegeln: { h: false, v: false }, zoom: 0.5, rechteck: null }));

export const wb = $state({
  dokumente: dokumente.map((d) => ({ ...d, verlauf: neuerVerlauf(d) })),
  offen: dokumente.map((d) => d.id),
  aktiv: dokumente[0].id,
  werkzeug: 'verschieben',
  vorn: '#e8590c',
  hinten: '#ffffff',
  pinsel: { groesse: 40, haerte: 70, deckkraft: 100 },
  radierer: { groesse: 80, haerte: 100, deckkraft: 100 },
  pipetteBereich: '1',
  textVorgabe: { schrift: 'chakra', groesse: 96, ausrichtung: 'links' },
  zoomRichtung: 'rein',
  automatisch: true,
  bezug: 'mitte',
  rahmen: true,
  verhaeltnis: 'frei',
  ansicht: { lineale: true, raster: false, hilfslinien: true, schlau: true, gesperrt: false, einrasten: true },
  dockZu: false,
  dockOffen: '',
  tafelOben: 'navigator',
  tafelMitte: 'eigenschaften',
  tafelUnten: 'ebenen',
  meldung: '',
  toasts: /** @type {{ id: string, tone?: 'gut' | 'info' | 'warn', title: string, text?: string }[]} */ ([]),
  gesichert: '14:32',
  dialog: /** @type {'' | 'export' | 'kuerzel' | 'hilfslinie'} */ (''),
});

/** aktives Dokument */
export const dok = () => /** @type {any} */ (wb.dokumente.find((d) => d.id === wb.aktiv) ?? wb.dokumente[0]);
/** gewählte Ebene (die zuletzt gewählte) */
export const ebene = () => {
  const d = dok();
  return d.ebenen.find((/** @type {any} */ e) => e.id === d.auswahl.at(-1));
};
export const ebenenIndex = () => dok().ebenen.findIndex((/** @type {any} */ e) => e.id === dok().auswahl.at(-1));

let zaehler = 1;
const neueId = (/** @type {string} */ art) => `${art}-${Date.now().toString(36)}-${zaehler++}`;

/** Meldung in der Statuszeile (Sperrgründe, Hinweise), 6 s lang */
export function melde(/** @type {string} */ text) {
  wb.meldung = '';
  queueMicrotask(() => (wb.meldung = text));
}
/** Meldung unten rechts (Ergebnis eines Befehls) */
export function toast(/** @type {string} */ title, /** @type {string} */ text = '', /** @type {'gut' | 'info' | 'warn'} */ tone = 'gut') {
  wb.toasts = [...wb.toasts, { id: neueId('meldung'), tone, title, text }];
}

export const fixiert = (/** @type {any} */ e) => !!(e?.lock?.alles || e?.lock?.position);
const gesperrt = (/** @type {any} */ e) => !!(e?.lock?.alles || e?.lock?.transparent || e?.lock?.bild || e?.lock?.position);

/** Ebene einfügen über der gewählten und wählen @param {any} neu */
function einfuegen(neu) {
  const d = dok();
  const at = Math.max(0, ebenenIndex());
  d.ebenen = [...d.ebenen.slice(0, at), neu, ...d.ebenen.slice(at)];
  d.auswahl = [neu.id];
  // die Ebene im Zustand zurückgeben, damit spätere Änderungen wirken
  return d.ebenen.find((/** @type {any} */ e) => e.id === neu.id);
}

export function neueEbene() {
  const d = dok();
  const n = d.ebenen.filter((/** @type {any} */ e) => /^Ebene \d+$/.test(e.name)).length + 1;
  return einfuegen({ id: neueId('ebene'), name: `Ebene ${n}`, kind: 'bild', visible: true, blend: 'normal', opacity: 100, fill: 100, depth: ebene()?.depth ?? 0, x: 0, y: 0, w: d.breite, h: d.hoehe, sx: 100, sy: 100, rot: 0 });
}

/** Einstellungsebene über der gewählten anlegen @param {keyof typeof KORREKTUREN} art */
export function neueEinstellung(art) {
  const k = KORREKTUREN[art];
  const e = einfuegen(ergaenze({ id: neueId(art), name: k.label, kind: 'einstellung', art, icon: k.icon, visible: true, blend: 'normal', opacity: 100, fill: 100, depth: ebene()?.depth ?? 0 }));
  wb.tafelMitte = 'eigenschaften';
  return e;
}

export function duplizieren() {
  const e = ebene();
  if (!e) return melde('Erst eine Ebene wählen.');
  const kopie = { ...structuredClone($state.snapshot(e)), id: neueId('kopie'), name: `${e.name} Kopie`, lock: undefined };
  einfuegen(kopie);
}

export function loeschen() {
  const d = dok();
  const weg = d.ebenen.filter((/** @type {any} */ e) => d.auswahl.includes(e.id));
  if (!weg.length) return melde('Erst eine Ebene wählen.');
  if (weg.every(gesperrt)) return melde(`${weg[0].name} ist fixiert und lässt sich nicht löschen.`);
  const index = d.ebenen.findIndex((/** @type {any} */ e) => weg.includes(e) && !gesperrt(e));
  d.ebenen = d.ebenen.filter((/** @type {any} */ e) => !weg.includes(e) || gesperrt(e));
  const naechste = d.ebenen[Math.min(index, d.ebenen.length - 1)];
  d.auswahl = naechste ? [naechste.id] : [];
}

export function sichtbarkeit() {
  const e = ebene();
  if (e) e.visible = e.visible === false;
}

/** gewählte Ebene eine Stufe nach oben oder unten @param {-1 | 1} richtung */
export function ordnen(richtung) {
  const d = dok();
  const i = ebenenIndex();
  const j = i + richtung;
  if (i < 0 || j < 0 || j >= d.ebenen.length) return;
  if (fixiert(d.ebenen[i]) || fixiert(d.ebenen[j])) return melde('Fixierte Ebenen bleiben an ihrem Platz.');
  const neu = [...d.ebenen];
  [neu[i], neu[j]] = [neu[j], neu[i]];
  d.ebenen = neu;
}

/** gewählte Bildebene um dx, dy verschieben (Pfeiltasten) */
export function versetze(/** @type {number} */ dx, /** @type {number} */ dy) {
  const e = ebene();
  if (!e || e.kind === 'einstellung' || e.kind === 'gruppe') return;
  if (fixiert(e)) return melde(`${e.name} ist fixiert und lässt sich nicht verschieben.`);
  const k = kastenVon(e, dok());
  e.x = k.x + dx;
  e.y = k.y + dy;
}

// ---------- Auswahl ----------
export function allesWaehlen() {
  const d = dok();
  d.rechteck = { x: 0, y: 0, w: d.breite, h: d.hoehe };
  wb.werkzeug = 'rechteck';
}
export function auswahlAufheben() {
  dok().rechteck = null;
}

// ---------- Verlauf ----------
export const kannZurueck = () => dok().verlauf.index > 0;
export const kannVor = () => dok().verlauf.index < dok().verlauf.schritte.length - 1;
export function zurueck() {
  if (!kannZurueck()) return melde('Nichts rückgängig zu machen.');
  springe(dok(), dok().verlauf.index - 1);
}
export function vor() {
  if (!kannVor()) return melde('Nichts zu wiederholen.');
  springe(dok(), dok().verlauf.index + 1);
}
export const zurueckName = () => (kannZurueck() ? dok().verlauf.schritte[dok().verlauf.index].label : '');
export const vorName = () => (kannVor() ? dok().verlauf.schritte[dok().verlauf.index + 1].label : '');

// ---------- Dokumente ----------
export function speichern() {
  const jetzt = new Date();
  wb.gesichert = `${String(jetzt.getHours()).padStart(2, '0')}:${String(jetzt.getMinutes()).padStart(2, '0')}`;
  toast('Gesichert', `${dok().name}, ${wb.gesichert} Uhr`);
}
export function schliessen(/** @type {string} */ id) {
  if (wb.offen.length < 2) return melde('Das letzte offene Dokument bleibt offen.');
  const i = wb.offen.indexOf(id);
  wb.offen = wb.offen.filter((x) => x !== id);
  if (wb.aktiv === id) wb.aktiv = wb.offen[Math.min(i, wb.offen.length - 1)];
}
export function oeffnen(/** @type {string} */ id) {
  if (!wb.offen.includes(id)) wb.offen = [...wb.offen, id];
  wb.aktiv = id;
}
/** @param {'h' | 'v'} achse */
export function spiegeln(achse) {
  const d = dok();
  d.spiegeln = { ...d.spiegeln, [achse]: !d.spiegeln[achse] };
}

export function werkzeugName(/** @type {string} */ id) {
  return WERKZEUG[id]?.label ?? id;
}
