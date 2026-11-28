// Ergänzungen zu den gemeinsamen Beispielinhalten (mission aus @designkatalog/demo-content): Messwerte als Funktion
// der Missionszeit, Sollbereiche, Ablaufplan, Phasen, Bahn, Bodenstationen und Stufen des Protokolls. Alles erfunden.
import { mission } from '@designkatalog/demo-content';

export const MET_START = mission.met;

/**
 * Form je Messwert: Trend je Sekunde, Schwingung (Amplitude, Periode in s), Nachkommastellen, Grenzen [unten, oben]
 * für Warnung und Störung (null heißt ohne Grenze), zugehöriges System, Satz und Symbol.
 * @typedef {{ id: string, label: string, unit: string, value: number, min: number, max: number, trend: number,
 *   amp: number, period: number, digits: number, warn: [number | null, number | null], crit: [number | null, number | null],
 *   system: string, note: string, icon: string, short: string }} Metric
 */
const shape = {
  alt: { trend: 2.9, amp: 6, period: 41, digits: 0, warn: [null, null], crit: [null, null], system: 'Lageregelung', note: 'Abstand zur Erdoberfläche', icon: 'arrow-up-long', short: 'Höhe' },
  vel: { trend: -0.000018, amp: 0.004, period: 37, digits: 3, warn: [1.2, null], crit: [0.8, null], system: 'Antrieb', note: 'Geschwindigkeit gegenüber der Erde', icon: 'gauge-high', short: 'Tempo' },
  fuel: { trend: -0.0004, amp: 0.3, period: 53, digits: 1, warn: [25, null], crit: [10, null], system: 'Antrieb', note: 'Rest im Haupttank', icon: 'gas-pump', short: 'Treibstoff' },
  pwr: { trend: 0, amp: 70, period: 47, digits: 0, warn: [1500, null], crit: [1200, null], system: 'Energie', note: 'Erzeugung der Sonnensegel', icon: 'solar-panel', short: 'Leistung' },
  temp: { trend: 0, amp: 3.4, period: 60, digits: 1, warn: [-10, 33], crit: [-15, 40], system: 'Thermik', note: 'Elektronik im Versorgungsteil', icon: 'temperature-half', short: 'Temperatur' },
  link: { trend: 0, amp: 4.5, period: 33, digits: 0, warn: [-118, null], crit: [-128, null], system: 'Funk', note: 'Empfangspegel am Boden', icon: 'tower-broadcast', short: 'Funk' },
};

/** @type {Metric[]} */
export const metrics = mission.telemetry.map((t) => ({ ...t, ...shape[t.id] }));

/** Wert eines Messwerts zur Missionszeit t */
export function valueAt(metric, t) {
  const dt = t - MET_START;
  const wave = Math.sin((t / metric.period) * Math.PI * 2) * metric.amp;
  const ripple = Math.sin(t * 1.7 + metric.period) * metric.amp * 0.12;
  const v = metric.value + dt * metric.trend + wave + ripple;
  const f = 10 ** metric.digits;
  return Math.round(v * f) / f;
}

/** ok, warn oder crit */
export function statusOf(metric, value) {
  const [cl, ch] = metric.crit;
  const [wl, wh] = metric.warn;
  if ((cl !== null && value <= cl) || (ch !== null && value >= ch)) return 'crit';
  if ((wl !== null && value <= wl) || (wh !== null && value >= wh)) return 'warn';
  return 'ok';
}

export const formatValue = (metric, value) =>
  value.toLocaleString('de-DE', { minimumFractionDigits: metric.digits, maximumFractionDigits: metric.digits });

/** Sollbereich in Worten */
export function rangeText(metric) {
  const [lo, hi] = metric.warn.map((v) => (v === null ? null : v.toLocaleString('de-DE')));
  if (lo !== null && hi !== null) return `${lo} bis ${hi} ${metric.unit}`;
  if (lo !== null) return `über ${lo} ${metric.unit}`;
  if (hi !== null) return `unter ${hi} ${metric.unit}`;
  return 'ohne Grenze';
}

/** Zustand eines Messwerts für Leuchte und Schildchen */
export const STATUS = {
  ok: { light: 'gut', tone: 'gut', label: 'Im Soll' },
  warn: { light: 'warn', tone: 'warn', label: 'Warnung' },
  crit: { light: 'fehler', tone: 'gefahr', label: 'Störung' },
  standby: { light: 'aus', tone: 'neutral', label: 'Bereitschaft' },
};

/** Ablaufplan: Ereignisse zu festen Missionszeiten */
export const schedule = [
  { id: 'e1', at: MET_START + 75, title: 'Datenabgleich mit dem Boden', icon: 'arrows-rotate' },
  { id: 'e2', at: MET_START + 1260, title: 'Lagewechsel für Sternsensor', icon: 'compass' },
  { id: 'e3', at: MET_START + mission.nextEvent.inSecs, title: mission.nextEvent.title, icon: 'rocket' },
  { id: 'e4', at: MET_START + 41800, title: 'Einschuss in die Mondbahn', icon: 'moon' },
];

/** Phasen der Mission; die laufende füllt sich mit der Zeit */
export const phases = [
  { id: 'start', label: 'Start', from: 0, to: 600, text: 'Aufstieg und Abtrennung der Oberstufe.' },
  { id: 'erdbahn', label: 'Erdbahn', from: 600, to: 172800, text: 'Zwei Tage auf der Parkbahn, Prüfung aller Systeme.' },
  { id: 'transfer', label: 'Transfer', from: 172800, to: 305347, text: 'Flug auf der Transferellipse zum Mond.' },
  { id: 'mondbahn', label: 'Mondbahn', from: 305347, to: 650000, text: 'Einschuss und Messungen in der Mondbahn.' },
  { id: 'landung', label: 'Landung', from: 650000, to: 700000, text: 'Abstieg der Nutzlast an den Südrand.' },
];

/** Bodenstationen: Höhe über dem Horizont schwingt mit der Erddrehung */
export const stations = mission.stations.map((s, i) => ({
  ...s,
  phase: [0.18, 0.62, 0.36][i],
  period: [5400, 6100, 4800][i],
  place: ['54° N', '35° S', '28° N'][i],
}));

export function elevationAt(station, t) {
  return Math.round(Math.sin(((t / station.period + station.phase) % 1) * Math.PI * 2) * 62);
}

/** Bahnelemente der Transferbahn */
export const orbit = [
  { term: 'Bahn', value: 'Transferellipse Erde - Mond' },
  { term: 'Erdnah', value: '6.890 km', kind: 'zahl' },
  { term: 'Erdfern', value: '384.400 km', kind: 'zahl' },
  { term: 'Neigung', value: '28,6°', kind: 'zahl' },
  { term: 'Umlauf', value: '9 Tage 22 Std.' },
];

/** Routinemeldungen, die im Takt ins Protokoll laufen */
export const routineMessages = [
  'Lage stabil, Abweichung unter 0,1°',
  'Telemetriepaket vollständig empfangen',
  'Sonnensegel nachgeführt',
  'Speicher der Nutzlast geprüft, keine Fehler',
  'Sternsensor meldet sichere Lage',
];

/** Stufen des Protokolls: Wort, Ton des Schildchens, Symbol */
export const LEVELS = {
  info: { label: 'Hinweis', tone: 'info', icon: 'circle-info' },
  ok: { label: 'Erfolg', tone: 'gut', icon: 'circle-check' },
  warn: { label: 'Warnung', tone: 'warn', icon: 'triangle-exclamation' },
  crit: { label: 'Störung', tone: 'gefahr', icon: 'triangle-exclamation' },
};

/** Zeitspannen der Verlaufsansicht in Sekunden */
export const SPANS = [
  { value: '120', label: '2 Min.' },
  { value: '600', label: '10 Min.' },
  { value: '3600', label: '1 Std.' },
];
