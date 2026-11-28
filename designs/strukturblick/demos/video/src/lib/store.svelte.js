// Zustand der Leinwand: Stand je Titel (Sekunden), Wiedergabe mit Uhr, Lautstärke, Merkliste, Meldung.
import { titles, titleById, startPosition } from '../data.js';

/** Stand je Titel in Sekunden; angefangen ist, was über 0 und vor dem Ende steht */
export const positions = $state(Object.fromEntries(titles.map((t) => [t.id, startPosition(t.id)])));
export const playback = $state({ id: '', playing: false, volume: 80, muted: false });
export const saved = $state({ ids: ['v5', 'v8'] });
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

export const duration = (/** @type {string} */ id) => (titleById(id)?.minutes ?? 0) * 60;
export const progressOf = (/** @type {string} */ id) => {
  const d = duration(id);
  return d ? Math.round((positions[id] / d) * 100) : 0;
};
/** angefangene Titel, zuletzt am weitesten zuerst nicht nötig: Reihenfolge der Mediathek */
export const started = () => titles.filter((t) => positions[t.id] > 0 && positions[t.id] < duration(t.id));

/** @param {string} id */
export function play(id) {
  if (playback.id !== id) playback.id = id;
  if (positions[id] >= duration(id)) positions[id] = 0;
  playback.playing = true;
}
export function pause() {
  playback.playing = false;
}
/** @param {string} id @param {number} sec */
export function seek(id, sec) {
  positions[id] = Math.max(0, Math.min(duration(id), Math.round(sec)));
}

/** Uhr der Wiedergabe: eine Sekunde je Sekunde; am Ende hält sie an. Gibt die Aufräumfunktion zurück. */
export function startClock() {
  const timer = setInterval(() => {
    if (!playback.playing || !playback.id) return;
    const id = playback.id;
    if (positions[id] >= duration(id)) {
      playback.playing = false;
      notify(`${titleById(id)?.title} zu Ende geschaut`, 'success');
      return;
    }
    positions[id] += 1;
  }, 1000);
  return () => clearInterval(timer);
}

/** @param {string} id */
export const isSaved = (id) => saved.ids.includes(id);
/** @param {string} id */
export function toggleSaved(id) {
  const title = titleById(id)?.title;
  if (isSaved(id)) {
    saved.ids = saved.ids.filter((x) => x !== id);
    notify(`${title} von der Merkliste genommen`, 'info', () => (saved.ids = [...saved.ids, id]));
  } else {
    saved.ids = [...saved.ids, id];
    notify(`${title} gemerkt`, 'success', () => (saved.ids = saved.ids.filter((x) => x !== id)));
  }
}
