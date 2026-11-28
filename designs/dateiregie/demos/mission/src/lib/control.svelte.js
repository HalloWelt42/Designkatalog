// Taktgeber des Leitstands: die Missionszeit (met) ist die einzige Wahrheit. Messwerte, Verläufe, Phasen und
// Stationshöhen sind Funktionen von met (data.js). Der Sekundentakt zählt met hoch, arbeitet den Ablaufplan ab,
// verschiebt beim Halten die Ereignisse mit und schreibt Statuswechsel und Routinemeldungen ins Protokoll.
import { mission, formatMet } from '@designkatalog/demo-content';
import { createToasts } from '@designkatalog/dateiregie';
import {
  MET_START,
  metrics,
  valueAt,
  statusOf,
  formatValue,
  schedule,
  phases,
  stations,
  elevationAt,
  routineMessages,
} from '../data.js';

const LOG_LIMIT = 120;
let counter = 0;

export const toasts = createToasts();

export const ctrl = $state({
  met: MET_START,
  holding: false,
  events: schedule.map((e) => ({ ...e })),
  log: mission.log.map((e, i) => ({ ...e, id: `l${i}` })),
  primary: 'gs1',
  /** Einstellungen des Leitstands */
  routine: true,
  warnToasts: true,
});

function addLog(level, text) {
  ctrl.log = [{ id: `live-${++counter}`, met: ctrl.met, level, text }, ...ctrl.log].slice(0, LOG_LIMIT);
}

/** Momentaufnahme eines Messwerts zur aktuellen Missionszeit */
export function reading(metric, t = ctrl.met) {
  const value = valueAt(metric, t);
  return { ...metric, current: value, status: statusOf(metric, value), text: formatValue(metric, value) };
}

export const readings = () => metrics.map((m) => reading(m));
export const metricById = (id) => metrics.find((m) => m.id === id) ?? null;

/** Verlauf über die letzten span Sekunden in points Stützstellen */
export function history(metric, span = 120, points = 40) {
  const step = span / points;
  return Array.from({ length: points }, (_, i) => valueAt(metric, Math.round(ctrl.met - span + (i + 1) * step)));
}

export const nextEvent = () => ctrl.events[0] ?? null;

export function currentPhase() {
  const index = phases.findIndex((p) => ctrl.met >= p.from && ctrl.met < p.to);
  const phase = phases[index];
  return { index, phase, share: ((ctrl.met - phase.from) / (phase.to - phase.from)) * 100 };
}

export function stationStates() {
  return stations.map((s) => {
    const elevation = elevationAt(s, ctrl.met);
    return { ...s, elevation, contact: elevation > 0 };
  });
}

/** Systeme mit Zustand: Warnungen der Messwerte färben ihr System mit */
export function systemStates() {
  const r = readings();
  return mission.systems.map((s) => {
    const worst = r.filter((m) => m.system === s.name).map((m) => m.status);
    const status = worst.includes('crit') ? 'crit' : worst.includes('warn') ? 'warn' : s.status === 'standby' ? 'standby' : 'ok';
    return { name: s.name, status };
  });
}

export const warnings = () => readings().filter((m) => m.status !== 'ok');

export function toggleHold() {
  ctrl.holding = !ctrl.holding;
  addLog('info', ctrl.holding ? 'Countdown angehalten (Halten)' : 'Countdown fortgesetzt');
  toasts.push(ctrl.holding ? 'Countdown hält. Alle Ereignisse rücken mit.' : 'Countdown läuft weiter.');
}

export function setPrimary(id) {
  const station = stationStates().find((s) => s.id === id);
  if (!station?.contact || ctrl.primary === id) return;
  ctrl.primary = id;
  addLog('info', `Hauptverbindung auf ${station.name} umgeschaltet`);
  toasts.push(`Hauptverbindung läuft jetzt über ${station.name}.`, 'gut');
}

/**
 * Bahnkorrektur in den Ablaufplan setzen: Schub dv in m/s, Richtung, Start nach lead Sekunden.
 * @param {{ dv: number, direction: string, lead: number }} plan
 */
export function planBurn({ dv, direction, lead }) {
  const at = ctrl.met + lead;
  const word = direction === 'vor' ? 'vorwärts' : 'rückwärts';
  const title = `Bahnkorrektur ${dv.toLocaleString('de-DE', { minimumFractionDigits: 1 })} m/s ${word}`;
  ctrl.events = [...ctrl.events, { id: `b${++counter}`, at, title, icon: 'rocket' }].sort((a, b) => a.at - b.at);
  addLog('info', `${title} geplant für ${formatMet(at)}`);
  toasts.push(`${title} steht im Ablaufplan.`, 'gut');
}

function step() {
  const before = metrics.map((m) => statusOf(m, valueAt(m, ctrl.met)));
  const contactBefore = stationStates().map((s) => s.contact);
  ctrl.met += 1;

  if (ctrl.holding) ctrl.events = ctrl.events.map((e) => ({ ...e, at: e.at + 1 }));
  const due = ctrl.events.filter((e) => e.at <= ctrl.met);
  if (due.length) {
    ctrl.events = ctrl.events.filter((e) => e.at > ctrl.met);
    due.forEach((e) => {
      addLog('ok', `${e.title} abgeschlossen`);
      toasts.push(`${e.title} abgeschlossen.`, 'gut');
    });
  }

  metrics.forEach((m, i) => {
    const value = valueAt(m, ctrl.met);
    const now = statusOf(m, value);
    if (now === before[i]) return;
    const shown = `${formatValue(m, value)} ${m.unit}`;
    if (now === 'ok') addLog('ok', `${m.label} wieder im Sollbereich (${shown})`);
    else {
      addLog(now, `${m.label} ${now === 'crit' ? 'kritisch' : 'außerhalb des Sollbereichs'} (${shown})`);
      if (ctrl.warnToasts) toasts.push(`${m.label} außerhalb des Sollbereichs: ${shown}.`, 'warn');
    }
  });

  stationStates().forEach((s, i) => {
    if (s.contact === contactBefore[i]) return;
    addLog('info', s.contact ? `Kontakt mit ${s.name} hergestellt` : `${s.name} unter dem Horizont, Kontakt beendet`);
  });
  ensurePrimary(true);

  if (ctrl.routine && ctrl.met % 15 === 0) addLog('info', routineMessages[(ctrl.met / 15) % routineMessages.length]);
}

/** Hauptverbindung liegt immer auf einer Station mit Kontakt; sonst wechselt sie auf die nächste mit Kontakt. */
function ensurePrimary(log) {
  const list = stationStates();
  if (list.find((s) => s.id === ctrl.primary)?.contact) return;
  const fallback = list.find((s) => s.contact);
  if (!fallback) return;
  ctrl.primary = fallback.id;
  if (log) addLog('info', `Hauptverbindung auf ${fallback.name} umgeschaltet`);
}
ensurePrimary(false);

/** Sekundentakt; gibt die Aufräumfunktion zurück. */
export function startClock() {
  const timer = setInterval(step, 1000);
  return () => clearInterval(timer);
}

/** T-minus als Text, etwa T-1:30:20 */
export function formatCountdown(secs) {
  const s = Math.max(0, secs);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `T-${h}:${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

/** Phasen als Schritte: vergangene abgeschlossen und wählbar, die laufende mit Anteil, künftige gesperrt */
export function phaseSteps() {
  const { index, share } = currentPhase();
  return phases.map((p, i) => ({
    id: p.id,
    label: p.label,
    state: i < index ? 'abgeschlossen' : i === index ? `läuft, ${Math.floor(share)} %` : 'geplant',
    light: /** @type {'gut' | 'info' | 'aus'} */ (i < index ? 'gut' : i === index ? 'info' : 'aus'),
    disabled: i > index,
  }));
}
