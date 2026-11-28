// Zustand dieser Sitzung: gelesene und gemerkte Meldungen, Ansicht der Liste, Eilmeldung, Liveticker.
// Nichts wird gespeichert oder gesendet.
import { liveStart, livePool } from '../stories.js';

export const reading = $state({ read: /** @type {string[]} */ (['n5']), saved: /** @type {string[]} */ (['n7']) });

/** @param {string} id */
export function markRead(id) {
  if (!reading.read.includes(id)) reading.read = [...reading.read, id];
}
/** @param {string} id @returns {boolean} gemerkt nach dem Umschalten */
export function toggleSaved(id) {
  reading.saved = reading.saved.includes(id) ? reading.saved.filter((x) => x !== id) : [...reading.saved, id];
  return reading.saved.includes(id);
}

export const view = $state({ look: 'karten', breaking: true });

/** @typedef {{ id: string, time: string, text: string, fresh?: boolean }} LiveEntry */
export const live = $state({
  entries: /** @type {LiveEntry[]} */ (liveStart.map((e, i) => ({ ...e, id: `l${i}` }))),
  paused: false,
  unseen: 0,
  next: 0,
});

/** Uhrzeit der nächsten Tickermeldung: eine Minute nach der jüngsten */
function nextTime() {
  const [h, m] = live.entries[0].time.split(':').map(Number);
  const t = h * 60 + m + 1 + (live.next % 3);
  return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
}

/** Eine Meldung aus dem Vorrat nachliefern; false, wenn der Vorrat leer ist. */
export function pushLive() {
  if (live.next >= livePool.length) return false;
  live.entries = [{ id: `n${live.next}`, time: nextTime(), text: livePool[live.next], fresh: true }, ...live.entries.map((e) => ({ ...e, fresh: false }))];
  live.next += 1;
  live.unseen += 1;
  return true;
}
