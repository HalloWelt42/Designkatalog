// Wiedergabe dieser Sitzung: der laufende Titel, Stelle, Tempo, Lautstärke, Untertitel; dazu Fortschritt je Titel
// (Weiterschauen) und die Merkliste. Die Uhr läuft in der App (Takt mit Aufräumen); hier liegen nur Zustand und
// Handlungen. Es gibt keinen Bildstrom: das Standbild steht für den Film, die Zeit läuft wie beim echten Abspielen.
import { titles, titleById, durationOf, startOf } from '../library.js';

export const player = $state({ id: '', position: 0, playing: false, rate: 1, volume: 80, muted: false, subtitles: true });

/** Fortschritt in Prozent je Titel */
export const progress = $state(Object.fromEntries(titles.map((t) => [t.id, t.progress ?? 0])));

export const list = $state({ ids: /** @type {string[]} */ (['v5', 'v8']) });

/** @param {string} id @returns {boolean} auf der Merkliste nach dem Umschalten */
export function toggleList(id) {
  list.ids = list.ids.includes(id) ? list.ids.filter((x) => x !== id) : [...list.ids, id];
  return list.ids.includes(id);
}

/** Lädt einen Titel in den Spieler (ohne zu starten), an seiner gemerkten Stelle. */
export function load(id) {
  if (player.id === id) return;
  const t = titleById(id);
  if (!t) return;
  player.id = id;
  player.playing = false;
  player.position = progress[id] > 0 ? Math.round((progress[id] / 100) * durationOf(t)) : startOf(t);
  progress[id] = Math.round((player.position / durationOf(t)) * 100);
}

/** Springt an eine Stelle in Sekunden (begrenzt auf die Länge) und merkt den Fortschritt. */
export function seek(seconds) {
  const t = titleById(player.id);
  if (!t) return;
  const d = durationOf(t);
  player.position = Math.max(0, Math.min(d, seconds));
  progress[player.id] = Math.round((player.position / d) * 100);
}

/** Ein Schritt der Uhr: Stelle weiter um seconds mal Tempo; am Ende hält die Wiedergabe. */
export function tick(seconds) {
  const t = titleById(player.id);
  if (!t || !player.playing) return;
  const d = durationOf(t);
  seek(player.position + seconds * player.rate);
  if (player.position >= d) player.playing = false;
}

export const watching = () => titles.filter((t) => progress[t.id] > 0 && progress[t.id] < 100);
