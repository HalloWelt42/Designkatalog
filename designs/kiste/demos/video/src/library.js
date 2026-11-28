// Zugriff auf die Mediathek: alle Titel mit Angaben, Reihen, Kapitel. Ansichten lesen nur hier.
import { video, bildFuer } from '@designkatalog/demo-content';
import { extra, kindIcon, genericChapters, captionLines } from './data.js';

export const libraryTitle = video.title;
/** Zeit als Uhr: 1388 -> "23:08", 6240 -> "1:44:00" */
export function clock(seconds) {
  const s = Math.max(0, Math.round(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`;
}

const featured = { ...video.featured, ...extra[video.featured.id] };

/** Alle Titel (ohne doppelte), jeder mit Code, Jahr, Auflösung, Text und Fortschritt in Prozent */
export const titles = [featured, ...video.rows.flatMap((r) => r.items)]
  .filter((t, i, all) => all.findIndex((x) => x.id === t.id) === i)
  .map((t) => ({ progress: 0, ...t, ...extra[t.id] }));

export const titleById = (id) => titles.find((t) => t.id === id);
export const featuredTitle = titleById(featured.id);
export const rows = video.rows.map((r) => ({ title: r.title, ids: r.items.map((i) => i.id) }));
export const kinds = [...new Set(titles.map((t) => t.kind))];
export const iconOf = (kind) => kindIcon[kind] ?? 'film';
export const imageOf = (id) => bildFuer(id);

/** Länge in Sekunden */
export const durationOf = (t) => (t.id === video.featured.id ? video.player.duration : t.minutes * 60);

/** Kapitel mit Startzeit in Sekunden */
export function chaptersOf(t) {
  if (t.id === video.featured.id) return video.chapters.map((c) => ({ at: c.at, title: c.title }));
  const d = durationOf(t);
  return genericChapters.map((c) => ({ at: Math.round(c.share * d), title: c.title }));
}

/** Startstelle aus den Inhalten (Abspielseite) oder aus dem Fortschritt */
export const startOf = (t) => (t.id === video.featured.id ? video.player.position : Math.round((t.progress / 100) * durationOf(t)));
export const subtitles = video.player.subtitles;

/** Minuten lesbar: 104 -> "1 Std. 44 Min." */
export function formatLength(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h} Std. ${m} Min.` : `${m} Min.`;
}

/** Untertitel zum Kapitel */
export const captionOf = (index) => captionLines[index % captionLines.length];
