// Zustand dieser Sitzung: Wiedergabe (Titel, Stelle, Lautstärke, Qualität, Untertitel), Fortschritt je Titel,
// Merkliste und Meldungen. Nichts wird gespeichert. Die Uhr der Wiedergabe läuft in runPlayer.
import { createToasts } from '@designkatalog/dateiregie';
import { featuredId, titleById, durationOf, startProgress, playerDefaults } from '../library.js';

export const toasts = createToasts({ infoMs: 5000 });

export const list = $state({ saved: /** @type {string[]} */ (['v5', 'v8']) });
/** @param {string} id @returns {boolean} gemerkt nach dem Umschalten */
export function toggleSaved(id) {
  list.saved = list.saved.includes(id) ? list.saved.filter((x) => x !== id) : [...list.saved, id];
  return list.saved.includes(id);
}

/** Stelle je Titel in Sekunden */
const startPositions = Object.fromEntries(
  Object.entries(startProgress).map(([id, p]) => [id, Math.round((durationOf(titleById(id)) * p) / 100)]),
);
export const player = $state({
  id: featuredId,
  playing: false,
  volume: 70,
  quality: playerDefaults.quality,
  subtitles: true,
  positions: /** @type {Record<string, number>} */ ({ ...startPositions, [featuredId]: playerDefaults.position }),
  watched: 0,
});

export const positionOf = (id) => player.positions[id] ?? 0;
export const progressOf = (id) => Math.round((positionOf(id) / durationOf(titleById(id))) * 100);

/** Wählt einen Titel; play startet ihn gleich. */
export function load(id, play = false) {
  if (player.id !== id) player.id = id;
  if (play) player.playing = true;
}
/** @param {number} seconds */
export function seek(seconds) {
  const d = durationOf(titleById(player.id));
  player.positions = { ...player.positions, [player.id]: Math.min(d, Math.max(0, Math.round(seconds))) };
}
export const skip = (delta) => seek(positionOf(player.id) + delta);

/** Uhr der Wiedergabe: eine Sekunde je Sekunde, am Ende hält sie an. Gibt die Aufräumfunktion zurück. */
export function runPlayer() {
  const timer = setInterval(() => {
    if (!player.playing) return;
    const d = durationOf(titleById(player.id));
    const next = positionOf(player.id) + 1;
    player.positions = { ...player.positions, [player.id]: Math.min(d, next) };
    player.watched += 1;
    if (next >= d) {
      player.playing = false;
      toasts.push('Titel zu Ende gesehen.', 'gut');
    }
  }, 1000);
  return () => clearInterval(timer);
}
