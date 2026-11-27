// Liveticker als eigener Dienst der Demo: hält die Einträge, schiebt in festen Abständen den nächsten
// aus der Warteschlange oben ein (solange "automatisch" an ist) und bleibt beim Wechsel der Ansicht erhalten.
// startTicker() gibt die Aufräumfunktion zurück (für $effect in App.svelte).
import { liveQueue } from '../data.js';
import { paper } from '../stories.js';

export const TICK_MS = 9000;

export const ticker = $state({
  entries: paper.live.map((entry, i) => ({ ...entry, id: `start-${i}`, fresh: false })),
  auto: true,
  pending: liveQueue.length,
});

let next = 0;

function pushNext() {
  if (next >= liveQueue.length) return;
  const entry = liveQueue[next];
  next += 1;
  ticker.entries = [{ ...entry, id: `neu-${next}`, fresh: true }, ...ticker.entries.map((e) => ({ ...e, fresh: false }))];
  ticker.pending = liveQueue.length - next;
}

export function startTicker(interval = TICK_MS) {
  const timer = setInterval(() => {
    if (!ticker.auto) return;
    pushNext();
    if (ticker.pending === 0) clearInterval(timer);
  }, interval);
  return () => clearInterval(timer);
}
