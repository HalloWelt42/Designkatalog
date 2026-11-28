// Zustand dieser Sitzung: Merkliste, Liveticker, Meldungen. Nichts wird gespeichert oder gesendet.
import { liveQueue } from '../data.js';
import { initialLive } from '../stories.js';

export const saved = $state({ ids: /** @type {string[]} */ (['n7']) });

export function toggleSaved(id) {
  saved.ids = saved.ids.includes(id) ? saved.ids.filter((x) => x !== id) : [...saved.ids, id];
  return saved.ids.includes(id);
}

// Liveticker: schiebt in festen Abständen den nächsten Eintrag aus der Warteschlange oben ein,
// solange "läuft" an ist. Bleibt beim Wechsel der Ansicht erhalten.
export const TICK_MS = 12000;
export const ticker = $state({
  entries: initialLive.map((entry, i) => ({ ...entry, id: `start-${i}`, fresh: false })),
  running: true,
  pending: liveQueue.length,
});

let next = 0;
export function pushNext() {
  if (next >= liveQueue.length) return;
  const entry = liveQueue[next];
  next += 1;
  ticker.entries = [{ ...entry, id: `neu-${next}`, fresh: true }, ...ticker.entries.map((e) => ({ ...e, fresh: false }))];
  ticker.pending = liveQueue.length - next;
}

/** Startet den Takt des Tickers; gibt die Aufräumfunktion zurück (für $effect). */
export function startTicker(interval = TICK_MS) {
  const timer = setInterval(() => {
    if (!ticker.running) return;
    pushNext();
    if (ticker.pending === 0) clearInterval(timer);
  }, interval);
  return () => clearInterval(timer);
}

export const toasts = $state({ list: /** @type {{ id: number, tone: 'success' | 'info' | 'error', text: string }[]} */ ([]) });
let toastId = 1;
/** @param {string} text @param {'success' | 'info' | 'error'} [tone] */
export function notify(text, tone = 'success') {
  toasts.list = [...toasts.list.slice(-2), { id: toastId++, tone, text }];
}
export function dismiss(id) {
  toasts.list = toasts.list.filter((t) => t.id !== id);
}
