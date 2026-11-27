// Ergänzungen zur gemeinsamen Mission: Verlaufsmodell je Messwert (eine Funktion der Missionszeit, daraus
// entstehen Live-Wert und Verlauf gleichermaßen), Grenzwerte, Ablaufplan, Phasen, Systeme, Besatzung und
// Meldungen für das Protokoll. Alles erfunden.
import { mission, personById, seeded } from '@designkatalog/demo-content';

export const MET_START = mission.met;

export const phases = [
  { label: 'Start', description: 'abgeschlossen' },
  { label: 'Erdumlauf', description: 'abgeschlossen' },
  { label: 'Transfer', description: 'läuft' },
  { label: 'Mondumlauf', description: 'geplant' },
  { label: 'Rückkehr', description: 'geplant' },
];
export const currentPhase = 2;

/** Gleichmäßiges Rauschen in [-1, 1], fest je Messwert und Sekunde. */
const noise = (id, t) => seeded(`${id}:${Math.floor(t)}`)() * 2 - 1;
const wave = (dt, period) => Math.sin((2 * Math.PI * dt) / period);

/**
 * Messwerte: Modell (Wert zur Missionszeit t), Nachkommastellen, Grenzwerte und Symbol.
 * warn/crit: { above?, below? } - darüber bzw. darunter gilt Warnung bzw. kritisch.
 */
const models = {
  alt: { decimals: 0, icon: 'up-long', value: (dt, t) => 38420 + 2.6 * dt + 4 * noise('alt', t), note: 'steigt mit dem Transfer' },
  vel: { decimals: 3, icon: 'gauge-high', value: (dt, t) => 3.08 - 0.00004 * dt + 0.003 * noise('vel', t), note: 'nimmt bis zum Apogäum ab' },
  fuel: { decimals: 1, icon: 'gas-pump', warn: { below: 20 }, crit: { below: 8 }, value: (dt, t) => 61 - 0.0004 * dt + 0.02 * noise('fuel', t) },
  pwr: { decimals: 0, icon: 'bolt', warn: { below: 1500, above: 2200 }, crit: { below: 1100 }, value: (dt, t) => 1840 + 60 * wave(dt, 240) + 20 * noise('pwr', t) },
  temp: { decimals: 1, icon: 'temperature-half', warn: { above: 30 }, crit: { above: 40 }, value: (dt, t) => 30.7 + 1.5 * wave(dt, 180) + 0.12 * noise('temp', t) },
  link: { decimals: 1, icon: 'tower-broadcast', warn: { below: -125 }, crit: { below: -132 }, value: (dt, t) => -112 + 3 * wave(dt, 300) + 1.2 * noise('link', t) },
};

export const metrics = mission.telemetry.map((m) => ({ ...m, ...models[m.id] }));
export const metricById = (id) => metrics.find((m) => m.id === id);

/** Wert eines Messwerts zur Missionszeit t (in Sekunden). */
export const valueAt = (metric, t) => metric.value(t - MET_START, t);

/** 'ok' | 'warn' | 'crit' aus den Grenzwerten */
export function statusOf(metric, value) {
  const hit = (limit) => limit && ((limit.above !== undefined && value >= limit.above) || (limit.below !== undefined && value <= limit.below));
  if (hit(metric.crit)) return 'crit';
  if (hit(metric.warn)) return 'warn';
  return 'ok';
}

/** Grenzwert in Worten, z. B. "Warnung ab 30 °C" */
export function limitText(metric) {
  if (!metric.warn) return 'Ohne Grenzwert';
  const parts = [];
  if (metric.warn.above !== undefined) parts.push(`ab ${formatValue(metric, metric.warn.above)} ${metric.unit}`);
  if (metric.warn.below !== undefined) parts.push(`unter ${formatValue(metric, metric.warn.below)} ${metric.unit}`);
  return `Warnung ${parts.join(' oder ')}`;
}

export const formatValue = (metric, value) =>
  value.toLocaleString('de-DE', { minimumFractionDigits: metric.decimals, maximumFractionDigits: metric.decimals });

/** Grenzen der Skala ohne erzwungene Nachkommastellen: 0 und 11 statt 0,000 und 11,000 */
export const formatBound = (value) => value.toLocaleString('de-DE');

export const statusText = { ok: 'Nominal', warn: 'Warnung', crit: 'Kritisch', standby: 'Bereit' };

/** Ablaufplan: Ereignisse mit Missionszeit; das erste liegt kurz voraus, damit der Countdown sichtbar abläuft. */
export const schedule = [
  { id: 'e1', title: 'Datenabgabe Nutzlast', at: MET_START + 75 },
  { id: 'e2', title: 'Funkfenster Bodenstation Süd', at: MET_START + 660 },
  { id: 'e3', title: mission.nextEvent.title, at: MET_START + mission.nextEvent.inSecs },
  { id: 'e4', title: 'Eintritt in die Mondbahn', at: MET_START + 61200 },
];

/** Systeme mit Symbol und zugehörigem Messwert (für den Sprung in die Detailansicht). */
const systemExtras = {
  Antrieb: { icon: 'rocket', metric: 'fuel' },
  Lageregelung: { icon: 'compass', metric: '' },
  Energie: { icon: 'solar-panel', metric: 'pwr' },
  Thermik: { icon: 'temperature-half', metric: 'temp' },
  Funk: { icon: 'tower-broadcast', metric: 'link' },
  Nutzlast: { icon: 'satellite', metric: '' },
};
export const systems = mission.systems.map((s) => ({ ...s, ...systemExtras[s.name] }));

/** Bodenstationen: Höhe über dem Horizont ändert sich langsam (Grad je Sekunde). */
const stationRates = { gs1: -0.01, gs2: 0.012, gs3: -0.006 };
export const stations = mission.stations.map((s) => ({ ...s, rate: stationRates[s.id] }));
export const elevationAt = (station, t) => station.elevation + station.rate * (t - MET_START);

/** Besatzung des Leitstands: gemeinsame Einträge plus drei weitere Pulte. */
const moreCrew = [
  { id: 'p1', role: 'Funkverkehr' },
  { id: 'p3', role: 'Systeme' },
  { id: 'p6', role: 'Bodenstationen' },
];
const onBreak = new Set(['p6']);
export const crew = [...mission.crew, ...moreCrew].map((c, i) => ({
  ...c,
  person: personById(c.id),
  desk: `Pult ${i + 1}`,
  onDuty: !onBreak.has(c.id),
}));

export const initialLog = mission.log.map((entry, i) => ({ ...entry, id: `start-${i}` }));

/** Laufende Meldungen für das Protokoll (werden reihum mit Zahlen aus der Missionszeit gefüllt). */
export const routineMessages = [
  (t) => `Datenpaket ${4800 + (t % 997)} empfangen und geprüft`,
  () => 'Sternsensor 2 meldet gültige Lage',
  (t) => `Lageregelung: Abweichung ${((t % 7) * 0.01 + 0.01).toLocaleString('de-DE')} Grad`,
  () => 'Sonnensegel nachgeführt',
  () => 'Telemetrie-Rahmen ohne Fehler',
  () => 'Bahndaten an alle Stationen verteilt',
  (t) => `Akkuladung ${96 + (t % 4)} %`,
];

export const levelText = { info: 'Hinweis', warn: 'Warnung', ok: 'Erledigt', crit: 'Kritisch' };

/** Missionszeit als T+Tage:hh:mm:ss */
export { formatMet } from '@designkatalog/demo-content';

/** Sekunden als hh:mm:ss (Countdown) */
export const formatClock = (secs) => {
  const s = Math.max(0, Math.floor(secs));
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, '0')).join(':');
};

/** Avatarfarben je Person, fest */
const tones = ['indigo', 'emerald', 'cyan', 'amber', 'rose', 'slate'];
export const toneFor = (key) => tones[Math.floor(seeded(key)() * tones.length)];
