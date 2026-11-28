// Taktgeber des Leitstands: die Missionszeit (met) ist die einzige Wahrheit. Messwerte, Verläufe und Stationshöhen
// sind Funktionen von met (data.js). Der Sekundentakt (startClock, als $effect in App) zählt met hoch, lässt Vorgänge
// fortschreiten und schreibt Routinemeldungen ins Protokoll. Befehle ändern den Zustand und melden sich mit
// Rückgängig, wo das sinnvoll ist.
import { mission, formatMet } from '@designkatalog/demo-content';
import { MET_START, metrics, valueAt, statusOf, formatValue, schedule, jobs, stations, elevationAt, routineMessages, ROUTINE_EVERY } from '../data.js';

const LOG_LIMIT = 80;
let counter = 0;
const uid = (prefix) => `${prefix}${++counter}`;

export const ctrl = $state({
  met: MET_START,
  /** gewählter Flugabschnitt in der Wahlreihe (Start, Flug, Landung) */
  mode: 'flug',
  /** Kühlung erhöht: senkt die Temperatur des Busses um diesen Betrag */
  cooling: 0,
  events: schedule.map((e) => ({ ...e, cancelled: false })),
  jobs: jobs.map((j) => ({ ...j })),
  log: mission.log.map((e, i) => ({ ...e, id: `l${i}` })),
  primary: 'gs1',
});

// ---------- Meldungen (Toast) ----------
/** @typedef {{ id: string, text: string, tone: 'normal' | 'fehler', icon?: string, undo?: () => void }} Note */
export const notes = $state({ list: /** @type {Note[]} */ ([]) });
export function notify(text, options = {}) {
  notes.list = [{ id: uid('m'), text, tone: options.tone ?? 'normal', icon: options.icon, undo: options.undo }, ...notes.list].slice(0, 3);
}
export const dismiss = (id) => (notes.list = notes.list.filter((n) => n.id !== id));

// ---------- Protokoll ----------
/** @param {'info' | 'ok' | 'warn' | 'gefahr'} level */
export function addLog(level, text) {
  const id = uid('live');
  ctrl.log = [{ id, met: ctrl.met, level, text }, ...ctrl.log].slice(0, LOG_LIMIT);
  return id;
}
const removeLog = (id) => (ctrl.log = ctrl.log.filter((e) => e.id !== id));

// ---------- Lesen ----------
export function reading(metric, t = ctrl.met) {
  const value = valueAt(metric, t, ctrl.cooling);
  return { ...metric, current: value, status: statusOf(metric, value), text: formatValue(metric, value) };
}
export const readings = () => metrics.map((m) => reading(m));
export const metricById = (id) => metrics.find((m) => m.id === id) ?? null;

/** Verlauf der letzten span Sekunden in points Werten (älteste zuerst) */
export function history(metric, span = 120, points = 30) {
  const step = span / points;
  return Array.from({ length: points }, (_, i) => valueAt(metric, Math.round(ctrl.met - span + (i + 1) * step), ctrl.cooling));
}

/** Systeme mit Leuchte: Warnungen der Messwerte färben ihr System mit; Nutzlast ruht (getrennt) */
export function systemStates() {
  const r = readings();
  return mission.systems.map((s) => {
    const states = r.filter((m) => m.system === s.name).map((m) => m.status);
    const status = states.includes('gefahr') ? 'gefahr' : states.includes('warn') ? 'warn' : s.status === 'standby' ? 'ruht' : 'gut';
    return { name: s.name, status };
  });
}

export const warnings = () => readings().filter((m) => m.status !== 'gut');
export const nextEvent = () => ctrl.events.find((e) => !e.cancelled) ?? null;
export const remaining = (event) => Math.max(0, event.inSecs - (ctrl.met - MET_START));
export const running = () => ctrl.jobs.filter((j) => j.state === 'laeuft');

export function stationStates() {
  return stations.map((s) => {
    const elevation = elevationAt(s, ctrl.met);
    return { ...s, elevation, contact: elevation > 0 };
  });
}

/** Countdown als T-Zeit: T-1:30:20 */
export function countdown(secs) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return `T-${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
export { formatMet };

// ---------- Takt ----------
function step() {
  ctrl.met += 1;
  for (const job of ctrl.jobs) {
    if (job.state !== 'laeuft') continue;
    job.value = Math.min(100, job.value + job.rate);
    if (job.value >= 100) {
      job.state = 'fertig';
      job.detail = `abgeschlossen um ${formatMet(ctrl.met)}`;
      addLog('ok', `${job.title} abgeschlossen`);
      notify(`${job.title} abgeschlossen.`, { icon: 'check' });
    }
  }
  if ((ctrl.met - MET_START) % ROUTINE_EVERY === 0) addLog('info', routineMessages[((ctrl.met - MET_START) / ROUTINE_EVERY) % routineMessages.length]);
}

/** Sekundentakt; gibt die Aufräumfunktion zurück */
export function startClock() {
  const timer = setInterval(step, 1000);
  return () => clearInterval(timer);
}

// ---------- Befehle ----------
const jobById = (id) => ctrl.jobs.find((j) => j.id === id);

export function startJob(id) {
  const job = jobById(id);
  if (!job || job.state === 'laeuft') return;
  job.state = 'laeuft';
  if (job.value >= 100) job.value = 0;
  job.detail = id === 'j1' ? 'Hohe Rate, 2,4 GB' : 'Brenndauer und Lage werden berechnet';
  addLog('info', `${job.title} gestartet`);
}

export function cancelJob(id) {
  const job = jobById(id);
  if (!job || job.state !== 'laeuft') return;
  const before = { ...job };
  job.state = 'wartet';
  job.detail = `angehalten bei ${Math.round(job.value)} %, wartet auf neuen Start`;
  const log = addLog('warn', `${job.title} angehalten`);
  notify(`${job.title} angehalten.`, {
    icon: 'pause',
    undo: () => {
      Object.assign(jobById(id), before);
      removeLog(log);
    },
  });
}

export function coolDown() {
  if (ctrl.cooling) return;
  ctrl.cooling = 2.6;
  const log = addLog('ok', 'Kühlung des Busses erhöht');
  notify('Kühlung erhöht. Die Temperatur sinkt.', {
    icon: 'snowflake',
    undo: () => {
      ctrl.cooling = 0;
      removeLog(log);
    },
  });
}

/** Folgenreich: nur über den Halten-Knopf */
export function abortBurn() {
  const event = ctrl.events.find((e) => e.id === 'e1');
  const job = jobById('j2');
  if (!event || event.cancelled) return;
  const before = { ...job };
  event.cancelled = true;
  job.state = 'gescheitert';
  job.detail = 'Bahnkorrektur 2 abgebrochen';
  const log = addLog('gefahr', 'Bahnkorrektur 2 abgebrochen, neue Planung nötig');
  notify('Bahnkorrektur 2 abgebrochen.', {
    icon: 'ban',
    undo: () => {
      event.cancelled = false;
      Object.assign(jobById('j2'), before);
      removeLog(log);
    },
  });
}

export function setPrimary(id) {
  const before = ctrl.primary;
  ctrl.primary = id;
  const name = stations.find((s) => s.id === id)?.name ?? id;
  const log = addLog('info', `Hauptverbindung über ${name}`);
  notify(`Hauptverbindung über ${name}.`, {
    icon: 'tower-broadcast',
    undo: () => {
      ctrl.primary = before;
      removeLog(log);
    },
  });
}

export function addNote(text) {
  const clean = text.trim();
  if (!clean) return;
  const log = addLog('info', `Notiz: ${clean}`);
  notify('Notiz im Protokoll.', { icon: 'pen', undo: () => removeLog(log) });
}
