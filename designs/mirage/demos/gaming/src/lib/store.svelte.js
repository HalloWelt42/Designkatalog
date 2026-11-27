// Zustand der Spielhalle: laufende Sitzung mit Uhr, Merkliste, Einladungen und Meldungen.
// Eine Quelle für alle Ansichten; die Uhr startet App.svelte über startClock().
import { createToasts } from '@designkatalog/mirage';
import { gameById } from '../data.js';

export const toasts = createToasts({ duration: 4000 });

let running = $state(/** @type {string | null} */ (null));
let elapsed = $state(0);
let favorites = $state(['g1', 'g4']);
let invited = $state(/** @type {string[]} */ ([]));

export const session = {
  get gameId() {
    return running;
  },
  get elapsed() {
    return elapsed;
  },
  get game() {
    return running ? gameById(running) : null;
  },
  isRunning: (id) => running === id,
};

/** Startet ein Spiel; läuft schon ein anderes, wird es vorher beendet. */
export function play(id) {
  if (running && running !== id) stop();
  if (running === id) return;
  running = id;
  elapsed = 0;
  toasts.push({ tone: 'success', title: `${gameById(id).title} läuft`, text: 'Die Spielzeit wird mitgezählt.' });
}

export function stop() {
  if (!running) return;
  const minutes = Math.max(1, Math.round(elapsed / 60));
  toasts.push({ tone: 'info', title: 'Sitzung beendet', text: `${minutes} min in ${gameById(running).title}` });
  running = null;
  elapsed = 0;
}

export const togglePlay = (id) => (running === id ? stop() : play(id));

/** Sekundentakt der laufenden Sitzung; gibt die Aufräumfunktion zurück. */
export function startClock() {
  const timer = setInterval(() => {
    if (running) elapsed += 1;
  }, 1000);
  return () => clearInterval(timer);
}

export const favorite = {
  has: (id) => favorites.includes(id),
  toggle(id) {
    const on = !favorites.includes(id);
    favorites = on ? [...favorites, id] : favorites.filter((f) => f !== id);
    toasts.push({ tone: 'success', title: on ? 'Gemerkt' : 'Nicht mehr gemerkt', text: gameById(id).title, duration: 2500 });
  },
};

export const invitations = {
  has: (id) => invited.includes(id),
  send(friend) {
    if (invited.includes(friend.id)) return;
    invited = [...invited, friend.id];
    toasts.push({ tone: 'success', title: 'Einladung gesendet', text: `${friend.person.name} bekommt eine Nachricht.` });
  },
};
