// Ergänzungen zum Leitstand (mission aus @designkatalog/demo-content): Modell der Messwerte über die Missionszeit,
// Ablauf je Flugabschnitt, Ereignisse, Vorgänge, Bodenstationen und Routinemeldungen. Alles erfunden und neutral.
import { mission } from '@designkatalog/demo-content';

/** Missionszeit beim Öffnen der Seite in Sekunden */
export const MET_START = mission.met;

/**
 * Messwerte mit Modell: Grundwert zur Startzeit, Änderung je Sekunde, Schwankung und Grenzen. Zustand gut, warn
 * oder gefahr nach den Grenzen; Symbol und System für Leuchten und Baum.
 */
export const metrics = [
  { id: 'alt', label: 'Höhe', unit: 'km', icon: 'arrow-up-long', system: 'Lageregelung', base: 38420, rate: 3.05, wave: 0, digits: 0, warn: null, crit: null, min: 0, max: 400000 },
  { id: 'vel', label: 'Geschwindigkeit', unit: 'km/s', icon: 'gauge-high', system: 'Antrieb', base: 3.08, rate: -0.00004, wave: 0.004, digits: 2, warn: null, crit: null, min: 0, max: 11 },
  { id: 'fuel', label: 'Treibstoff', unit: '%', icon: 'gas-pump', system: 'Antrieb', base: 61, rate: -0.0004, wave: 0.05, digits: 1, warn: { below: 25 }, crit: { below: 10 }, min: 0, max: 100 },
  { id: 'pwr', label: 'Leistung', unit: 'W', icon: 'bolt', system: 'Energie', base: 1840, rate: 0, wave: 35, digits: 0, warn: { below: 1500 }, crit: { below: 1200 }, min: 0, max: 2400 },
  { id: 'temp', label: 'Temperatur Bus', unit: '°C', icon: 'temperature-half', system: 'Thermik', base: 31.4, rate: 0, wave: 0.6, digits: 1, warn: { above: 30 }, crit: { above: 38 }, min: -20, max: 45 },
  { id: 'link', label: 'Funkstrecke', unit: 'dB', icon: 'tower-broadcast', system: 'Funk', base: -112, rate: 0, wave: 1.6, digits: 0, warn: { below: -125 }, crit: { below: -132 }, min: -140, max: -80 },
];

/** Messwert zur Missionszeit t; cooling senkt die Temperatur (Befehl Kühlung erhöhen) */
export function valueAt(metric, t, cooling = 0) {
  const dt = t - MET_START;
  const wave = metric.wave * (Math.sin(t / 37) * 0.7 + Math.sin(t / 11) * 0.3);
  const extra = metric.id === 'temp' ? -cooling : 0;
  return metric.base + metric.rate * dt + wave + extra;
}

/** @returns {'gut' | 'warn' | 'gefahr'} */
export function statusOf(metric, value) {
  const over = (limit) => limit && ((limit.above !== undefined && value > limit.above) || (limit.below !== undefined && value < limit.below));
  return over(metric.crit) ? 'gefahr' : over(metric.warn) ? 'warn' : 'gut';
}

export const formatValue = (metric, value) => value.toLocaleString('de-DE', { minimumFractionDigits: metric.digits, maximumFractionDigits: metric.digits });

/** Sollbereich in Worten */
export function limitText(metric) {
  const w = metric.warn;
  if (!w) return 'ohne Grenze';
  if (w.above !== undefined) return `bis ${formatValue(metric, w.above)} ${metric.unit}`;
  return `ab ${formatValue(metric, w.below)} ${metric.unit}`;
}

/** Flugabschnitte mit ihren Schritten; current ist der laufende Schritt im Abschnitt Flug */
export const phases = [
  {
    id: 'start',
    label: 'Start',
    icon: 'rocket',
    state: 'erledigt',
    steps: [
      { id: 's1', label: 'Freigabe', detail: 'T-0:30:00' },
      { id: 's2', label: 'Abheben', detail: 'T+0:00:00' },
      { id: 's3', label: 'Stufentrennung', detail: 'T+0:02:41' },
      { id: 's4', label: 'Erdumlauf', detail: 'T+0:09:12' },
    ],
  },
  {
    id: 'flug',
    label: 'Flug',
    icon: 'satellite',
    state: 'laeuft',
    current: 2,
    steps: [
      { id: 'f1', label: 'Einschuss', detail: 'T+0:02:10:00' },
      { id: 'f2', label: 'Bahnkorrektur 1', detail: 'T+2:23:45:00' },
      { id: 'f3', label: 'Transfer', detail: 'läuft' },
      { id: 'f4', label: 'Bahnkorrektur 2', detail: 'geplant' },
      { id: 'f5', label: 'Mondbahn', detail: 'geplant' },
    ],
  },
  {
    id: 'landung',
    label: 'Landung',
    icon: 'moon',
    state: 'offen',
    steps: [
      { id: 'l1', label: 'Abstieg', detail: 'nach Ankunft' },
      { id: 'l2', label: 'Schwebeflug', detail: 'offen' },
      { id: 'l3', label: 'Aufsetzen', detail: 'offen' },
    ],
  },
];

/** Kommende Ereignisse; inSecs zählt ab dem Öffnen der Seite */
export const schedule = [
  { id: 'e1', title: 'Bahnkorrektur 2', icon: 'route', inSecs: mission.nextEvent.inSecs, critical: true },
  { id: 'e2', title: 'Funkfenster Bodenstation Süd', icon: 'tower-broadcast', inSecs: mission.nextEvent.inSecs + 2700 },
  { id: 'e3', title: 'Ankunft Mondbahn', icon: 'moon', inSecs: 172800 },
];

/** Vorgänge mit Stand; Fortschritt je Sekunde */
export const jobs = [
  { id: 'j1', title: 'Telemetrie sichern', state: 'laeuft', value: 34, rate: 1.6, detail: 'Hohe Rate, 2,4 GB' },
  { id: 'j2', title: 'Bahnkorrektur 2 vorbereiten', state: 'wartet', value: 0, rate: 2.5, detail: 'wartet auf Freigabe der Flugleitung' },
  { id: 'j3', title: 'Lagewechsel', state: 'fertig', value: 100, rate: 0, detail: 'abgeschlossen um T+3:01:05:00' },
];

/** Bodenstationen: Höhe über dem Horizont in Grad, schwingt langsam mit der Missionszeit */
export const stations = mission.stations.map((s, i) => ({ ...s, phase: i * 2.1 }));
export const elevationAt = (station, t) => Math.round(station.elevation + 6 * Math.sin(t / 900 + station.phase));

/** Routinemeldungen, eine je Minute */
export const routineMessages = [
  'Telemetrie vollständig empfangen',
  'Lage stabil, Abweichung unter 0,1 Grad',
  'Sonnensegel liefern volle Leistung',
  'Kontrolle der Bahnberechnung ohne Abweichung',
];

/** Abstand der Routinemeldungen in Sekunden */
export const ROUTINE_EVERY = 60;

/** Stufen des Protokolls mit Wort, Symbol und Ton der Marke */
export const levels = {
  info: { label: 'Info', icon: 'circle-info', tone: 'neutral' },
  ok: { label: 'Gut', icon: 'check', tone: 'gut' },
  warn: { label: 'Warnung', icon: 'hourglass-half', tone: 'warn' },
  gefahr: { label: 'Gefahr', icon: 'triangle-exclamation', tone: 'gefahr' },
};

/** Ziel der Mission für die Fläche "Ziel" */
export const target = [
  { key: 'Ziel', value: 'Mondbahn, 100 km Höhe' },
  { key: 'Entfernung', value: '346.200 km' },
  { key: 'Ankunft', value: 'in 2 Tagen' },
  { key: 'Aufgabe', value: 'Vermessung der Polregion' },
];
