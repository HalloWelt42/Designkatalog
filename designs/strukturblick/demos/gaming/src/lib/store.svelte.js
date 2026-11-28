// Zustand der Spielhalle: laufende Sitzung mit Uhr, Merkliste und Meldung.
import { gameById, formatMinutes } from '../data.js';

export const session = $state({ gameId: '', seconds: 0 });
export const saved = $state({ ids: ['g4', 'g7'] });
export const toast = $state({ text: '', tone: /** @type {'success' | 'info'} */ ('info'), undo: /** @type {null | (() => void)} */ (null) });

/** @param {string} text @param {'success' | 'info'} [tone] @param {null | (() => void)} [undo] */
export function notify(text, tone = 'info', undo = null) {
  toast.text = text;
  toast.tone = tone;
  toast.undo = undo;
}

export function closeToast() {
  toast.text = '';
  toast.undo = null;
}

/** @param {string} id */
export function startSession(id) {
  if (session.gameId === id) return;
  if (session.gameId) stopSession();
  session.gameId = id;
  session.seconds = 0;
  notify(`${gameById(id)?.title} läuft`, 'success');
}

export function stopSession() {
  if (!session.gameId) return;
  const game = gameById(session.gameId);
  const minutes = Math.max(1, Math.round(session.seconds / 60));
  session.gameId = '';
  session.seconds = 0;
  notify(`Sitzung beendet: ${formatMinutes(minutes)} in ${game?.title}`, 'info');
}

/** Uhr der Sitzung: läuft, solange ein Spiel läuft. Gibt die Aufräumfunktion zurück. */
export function startClock() {
  const timer = setInterval(() => {
    if (session.gameId) session.seconds += 1;
  }, 1000);
  return () => clearInterval(timer);
}

/** @param {string} id */
export const isSaved = (id) => saved.ids.includes(id);

/** @param {string} id */
export function toggleSaved(id) {
  const title = gameById(id)?.title;
  if (isSaved(id)) {
    saved.ids = saved.ids.filter((x) => x !== id);
    notify(`${title} von der Merkliste genommen`, 'info', () => (saved.ids = [...saved.ids, id]));
  } else {
    saved.ids = [...saved.ids, id];
    notify(`${title} gemerkt`, 'success', () => (saved.ids = saved.ids.filter((x) => x !== id)));
  }
}
