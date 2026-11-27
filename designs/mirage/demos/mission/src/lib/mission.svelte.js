// Taktgeber des Leitstands: eine Missionszeit (met) als einzige Wahrheit. Messwerte, Verläufe und
// Stationshöhen sind Funktionen von met (data.js); der Sekundentakt zählt met hoch, arbeitet den Ablaufplan ab,
// hält den Countdown an (Halten), meldet Statuswechsel und Routinemeldungen ins Protokoll.
import {
  MET_START,
  metrics,
  valueAt,
  statusOf,
  formatValue,
  schedule,
  stations,
  elevationAt,
  initialLog,
  routineMessages,
} from '../data.js';

let met = $state(MET_START);
let holding = $state(false);
let events = $state(schedule.map((e) => ({ ...e })));
let log = $state(initialLog);
let primary = $state('gs1');

const LOG_LIMIT = 60;
let counter = 0;

function addLog(level, text) {
  counter += 1;
  log = [{ id: `live-${counter}`, met, level, text }, ...log].slice(0, LOG_LIMIT);
}

/** Momentaufnahme eines Messwerts zur aktuellen Missionszeit */
const reading = (metric, t = met) => {
  const value = valueAt(metric, t);
  return { ...metric, current: value, status: statusOf(metric, value) };
};

export const missionState = {
  get met() {
    return met;
  },
  get holding() {
    return holding;
  },
  get log() {
    return log;
  },
  get primary() {
    return primary;
  },
  get telemetry() {
    return metrics.map((m) => reading(m));
  },
  reading: (id) => {
    const metric = metrics.find((m) => m.id === id);
    return metric ? reading(metric) : null;
  },
  get upcoming() {
    return events;
  },
  get next() {
    return events[0] ?? null;
  },
  get stations() {
    return stations.map((s) => {
      const elevation = elevationAt(s, met);
      return { ...s, elevation, contact: elevation > 0 };
    });
  },
  get alarms() {
    return metrics.map((m) => reading(m)).filter((r) => r.status !== 'ok');
  },
};

/** Verlauf eines Messwerts über die letzten span Sekunden, höchstens points Stützstellen. */
export function history(metric, span, points = 180) {
  const step = Math.max(1, Math.round(span / points));
  const samples = [];
  for (let t = met - span; t <= met; t += step) samples.push({ t, v: valueAt(metric, t) });
  return samples;
}

export function toggleHold() {
  holding = !holding;
  addLog('info', holding ? 'Countdown angehalten (Halten)' : 'Countdown fortgesetzt');
}

export function setPrimary(id) {
  const station = missionState.stations.find((s) => s.id === id);
  if (!station?.contact || primary === id) return;
  primary = id;
  addLog('info', `Hauptverbindung auf ${station.name} umgeschaltet`);
}

function step() {
  const before = metrics.map((m) => statusOf(m, valueAt(m, met)));
  const contactBefore = missionState.stations.map((s) => s.contact);
  met += 1;

  // Halten: der Countdown steht, alle geplanten Ereignisse rücken mit
  if (holding) events = events.map((e) => ({ ...e, at: e.at + 1 }));
  const due = events.filter((e) => e.at <= met);
  if (due.length) {
    events = events.filter((e) => e.at > met);
    due.forEach((e) => addLog('ok', `${e.title} abgeschlossen`));
  }

  metrics.forEach((m, i) => {
    const value = valueAt(m, met);
    const now = statusOf(m, value);
    if (now === before[i]) return;
    if (now === 'ok') addLog('ok', `${m.label} wieder im Sollbereich (${formatValue(m, value)} ${m.unit})`);
    else addLog(now, `${m.label} ${now === 'crit' ? 'kritisch' : 'außerhalb des Sollbereichs'} (${formatValue(m, value)} ${m.unit})`);
  });

  missionState.stations.forEach((s, i) => {
    if (s.contact === contactBefore[i]) return;
    addLog('info', s.contact ? `Kontakt mit ${s.name} hergestellt` : `${s.name} unter dem Horizont, Kontakt beendet`);
    if (!s.contact && primary === s.id) {
      const fallback = missionState.stations.find((o) => o.contact);
      if (fallback) primary = fallback.id;
    }
  });

  // Routinemeldung etwa alle zwölf Sekunden
  if (met % 12 === 0) addLog('info', routineMessages[(met / 12) % routineMessages.length](met));
}

/** Sekundentakt; gibt die Aufräumfunktion zurück. */
export function startMission() {
  const timer = setInterval(step, 1000);
  return () => clearInterval(timer);
}
