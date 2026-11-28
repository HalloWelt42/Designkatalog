// Taktgeber des Leitstands: die Missionszeit (met) ist die einzige Wahrheit. Messwerte, Verläufe, Phasen und
// Stationshöhen sind Funktionen von met (data.js). Der Sekundentakt zählt met hoch, arbeitet den Ablaufplan ab,
// hält beim Halten den Countdown an und schreibt Statuswechsel und Routinemeldungen ins Protokoll.
import { mission } from '@designkatalog/demo-content';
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

const LOG_LIMIT = 80;
let counter = 0;

export const ctrl = $state({
  met: MET_START,
  holding: false,
  events: schedule.map((e) => ({ ...e })),
  log: mission.log.map((e, i) => ({ ...e, id: `l${i}` })),
  primary: 'gs1',
  toast: /** @type {{ id: number, text: string } | null} */ (null),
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
export function history(metric, span = 120, points = 60) {
  const step = span / points;
  return Array.from({ length: points }, (_, i) => valueAt(metric, Math.round(ctrl.met - span + (i + 1) * step)));
}

export const nextEvent = () => ctrl.events[0] ?? null;

export function currentPhase() {
  const index = phases.findIndex((p) => ctrl.met >= p.from && ctrl.met < p.to);
  const phase = phases[index];
  return { index, phase, share: Math.round(((ctrl.met - phase.from) / (phase.to - phase.from)) * 100) };
}

export function stationStates() {
  return stations.map((s) => {
    const elevation = elevationAt(s, ctrl.met);
    return { ...s, elevation, contact: elevation > 0 };
  });
}

/** Letztes Telemetriepaket als Dokument (für Baum und Typverteilung) */
export function packet() {
  const r = readings();
  return {
    mission: mission.name,
    met: ctrl.met,
    phase: currentPhase().phase.label,
    halten: ctrl.holding,
    lage: { roll: Math.round(Math.sin(ctrl.met / 19) * 120) / 100, nick: Math.round(Math.cos(ctrl.met / 23) * 80) / 100, gier: 0.02 },
    messwerte: Object.fromEntries(r.map((m) => [m.id, m.current])),
    stationen: stationStates().map((s) => ({ name: s.name, kontakt: s.contact, elevation: s.elevation })),
    warnungen: r.filter((m) => m.status !== 'ok').map((m) => m.label),
    nutzlast: null,
  };
}

/** Typen aller Werte eines Dokuments zählen */
export function countTypes(value, out = { objekt: 0, liste: 0, text: 0, zahl: 0, bool: 0, null: 0 }) {
  if (value === null) out.null += 1;
  else if (Array.isArray(value)) {
    out.liste += 1;
    value.forEach((v) => countTypes(v, out));
  } else if (typeof value === 'object') {
    out.objekt += 1;
    Object.values(value).forEach((v) => countTypes(v, out));
  } else if (typeof value === 'number') out.zahl += 1;
  else if (typeof value === 'boolean') out.bool += 1;
  else out.text += 1;
  return out;
}

export function toggleHold() {
  ctrl.holding = !ctrl.holding;
  addLog('info', ctrl.holding ? 'Countdown angehalten (Halten)' : 'Countdown fortgesetzt');
  ctrl.toast = { id: ++counter, text: ctrl.holding ? 'Countdown hält, Ereignisse rücken mit' : 'Countdown läuft weiter' };
}

export function setPrimary(id) {
  const station = stationStates().find((s) => s.id === id);
  if (!station?.contact || ctrl.primary === id) return;
  ctrl.primary = id;
  addLog('info', `Hauptverbindung auf ${station.name} umgeschaltet`);
}

function step() {
  const before = metrics.map((m) => statusOf(m, valueAt(m, ctrl.met)));
  const contactBefore = stationStates().map((s) => s.contact);
  ctrl.met += 1;

  if (ctrl.holding) ctrl.events = ctrl.events.map((e) => ({ ...e, at: e.at + 1 }));
  const due = ctrl.events.filter((e) => e.at <= ctrl.met);
  if (due.length) {
    ctrl.events = ctrl.events.filter((e) => e.at > ctrl.met);
    due.forEach((e) => addLog('ok', `${e.title} abgeschlossen`));
  }

  metrics.forEach((m, i) => {
    const value = valueAt(m, ctrl.met);
    const now = statusOf(m, value);
    if (now === before[i]) return;
    const shown = `${formatValue(m, value)} ${m.unit}`;
    if (now === 'ok') addLog('ok', `${m.label} wieder im Sollbereich (${shown})`);
    else addLog(now, `${m.label} ${now === 'crit' ? 'kritisch' : 'außerhalb des Sollbereichs'} (${shown})`);
  });

  stationStates().forEach((s, i) => {
    if (s.contact === contactBefore[i]) return;
    addLog('info', s.contact ? `Kontakt mit ${s.name} hergestellt` : `${s.name} unter dem Horizont, Kontakt beendet`);
  });
  ensurePrimary(true);

  if (ctrl.met % 15 === 0) addLog('info', routineMessages[(ctrl.met / 15) % routineMessages.length]);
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
