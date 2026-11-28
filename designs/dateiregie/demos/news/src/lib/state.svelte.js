// Zustand dieser Sitzung: gelesene und gemerkte Meldungen, der laufende Liveticker und Meldungen.
// Nichts wird gespeichert oder gesendet.
import { createToasts } from '@designkatalog/dateiregie';
import { initialLive, lead, today } from '../stories.js';
import { liveQueue } from '../data.js';

export const toasts = createToasts({ infoMs: 5000 });

export const reading = $state({ read: /** @type {string[]} */ ([]), saved: /** @type {string[]} */ (['n7']), breakingHidden: false });

/** @param {string} id */
export function markRead(id) {
  if (!reading.read.includes(id)) reading.read = [...reading.read, id];
}
/** @param {string} id @returns {boolean} gemerkt nach dem Umschalten */
export function toggleSaved(id) {
  reading.saved = reading.saved.includes(id) ? reading.saved.filter((x) => x !== id) : [...reading.saved, id];
  return reading.saved.includes(id);
}
export function markAllRead() {
  reading.read = [...new Set([...reading.read, lead.id, ...today.map((s) => s.id)])];
}

/** Abstand zwischen zwei Einträgen des Livetickers in der Demo */
export const LIVE_EVERY_S = 12;

/** @typedef {{ id: string, time: string, text: string, fresh: boolean }} Entry */
export const live = $state({
  entries: /** @type {Entry[]} */ (initialLive.map((e, i) => ({ id: `l${i}`, ...e, fresh: false }))),
  auto: true,
  left: LIVE_EVERY_S,
  seen: initialLive.length,
  remaining: liveQueue.length,
});

const queue = [...liveQueue];

/** Neue Einträge seit dem letzten Blick in den Ticker */
export const unseen = () => live.entries.length - live.seen;
export const hasMore = () => live.remaining > 0;
export function markSeen() {
  live.seen = live.entries.length;
}

function arrive() {
  const next = queue.shift();
  if (!next) return;
  live.remaining = queue.length;
  live.entries = [{ id: `l${live.entries.length}`, ...next, fresh: true }, ...live.entries.map((e) => ({ ...e, fresh: false }))];
}

/** Holt den nächsten Eintrag sofort (Knopf "Jetzt holen"). */
export function fetchNow() {
  arrive();
  live.left = LIVE_EVERY_S;
}

/** Uhr des Tickers: zählt jede Sekunde herunter und holt bei null den nächsten Eintrag. Gibt die Aufräumfunktion zurück. */
export function runLive() {
  const timer = setInterval(() => {
    if (!live.auto || !queue.length) return;
    live.left -= 1;
    if (live.left <= 0) {
      arrive();
      live.left = LIVE_EVERY_S;
    }
  }, 1000);
  return () => clearInterval(timer);
}
