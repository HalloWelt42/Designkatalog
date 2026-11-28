// Zustand der Spielhalle: laufende Sitzung mit Uhr, zuletzt gewähltes Spiel, letzte Sitzung für die Auswertung,
// Merkliste, Einladungen und die Meldungen (Stapel der Bibliothek: Info verschwindet von selbst, Fehler bleiben).
import { createToasts } from '@designkatalog/dateiregie';
import { formatMinutes, gameById } from '../data.js';

export const toasts = createToasts({ infoMs: 4500 });

/** Laufende Sitzung: Spiel und Sekunden seit dem Start */
export const session = $state({ gameId: '', seconds: 0 });
/** Zuletzt angesehenes Spiel (Schritt "Spiel wählen") */
export const choice = $state({ gameId: '' });
/** Letzte beendete Sitzung für die Auswertung; null, solange es keine gab */
export const last = $state({ /** @type {null | { gameId: string, seconds: number, xp: number, progress: number }} */ value: null });
export const saved = $state({ ids: ['g4', 'g7'] });
export const invited = $state({ ids: /** @type {string[]} */ ([]) });

/** @param {string} id */
export function startSession(id) {
  if (session.gameId === id) return;
  if (session.gameId) stopSession();
  session.gameId = id;
  session.seconds = 0;
  choice.gameId = id;
  toasts.push(`${gameById(id)?.title} läuft`, 'gut');
}

export function stopSession() {
  if (!session.gameId) return;
  const game = gameById(session.gameId);
  const minutes = Math.max(1, Math.round(session.seconds / 60));
  last.value = {
    gameId: session.gameId,
    seconds: session.seconds,
    xp: Math.max(5, Math.round(session.seconds / 6)),
    progress: Math.min(100, (game?.progress ?? 0) + Math.max(1, Math.round(session.seconds / 120))),
  };
  session.gameId = '';
  session.seconds = 0;
  toasts.push(`Sitzung beendet: ${formatMinutes(minutes)} in ${game?.title}`, 'info');
}

/** Uhr der Sitzung: zählt, solange ein Spiel läuft. Gibt das Aufräumen zurück. */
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
    toasts.push(`${title} von der Merkliste genommen`, 'info');
  } else {
    saved.ids = [...saved.ids, id];
    toasts.push(`${title} gemerkt`, 'gut');
  }
}

/** @param {string} id @param {string} name */
export function invite(id, name) {
  if (invited.ids.includes(id)) return;
  invited.ids = [...invited.ids, id];
  toasts.push(`Einladung an ${name} geschickt`, 'gut');
}
