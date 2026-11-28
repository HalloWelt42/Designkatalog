// Zugriff auf die Mediathek: alle Titel in einer Form, Reihen, Kapitel, Arten. Ansichten lesen nur hier.
import { video, bildFuer } from '@designkatalog/demo-content';
import { kindStyle, details, captions } from './data.js';

/**
 * @typedef {{ id: string, title: string, kind: string, minutes: number, year: number, text: string,
 *   episode?: string, progress?: number }} Title
 * @typedef {{ at: number, title: string }} Chapter
 */

export const siteTitle = video.title;
export const featuredId = video.featured.id;

/** @type {Title[]} */
export const titles = [
  { ...video.featured },
  ...video.rows.flatMap((row) => row.items).map((item) => ({ year: 2026, text: '', ...item, ...details[item.id] })),
].filter((t, i, all) => all.findIndex((x) => x.id === t.id) === i);

export const titleById = (id) => titles.find((t) => t.id === id);
export const imageOf = (t) => bildFuer(t.id);
export const styleOf = (kind) => kindStyle[kind] ?? { icon: 'film', art: 'video' };
export const kinds = [...new Set(titles.map((t) => t.kind))];

/** Reihen der Startseite ohne "Weiterschauen" (das hat eine eigene Tafel) */
export const rows = video.rows.filter((r) => r.title !== 'Weiterschauen').map((r) => ({ title: r.title, ids: r.items.map((i) => i.id) }));
export const continueIds = video.rows.find((r) => r.title === 'Weiterschauen')?.items.map((i) => i.id) ?? [];
/** Fortschritt in Prozent aus den Inhalten */
export const startProgress = Object.fromEntries(video.rows.flatMap((r) => r.items).filter((i) => i.progress).map((i) => [i.id, i.progress]));

export const durationOf = (t) => (t.id === featuredId ? video.player.duration : t.minutes * 60);

/** Kapitel: der Aufmacher hat eigene, alle anderen Titel drei gleich lange Teile. @returns {Chapter[]} */
export function chaptersOf(t) {
  if (t.id === featuredId) return video.chapters;
  const d = durationOf(t);
  return [
    { at: 0, title: 'Anfang' },
    { at: Math.round(d / 3), title: 'Mitte' },
    { at: Math.round((d * 2) / 3), title: 'Schluss' },
  ];
}
export const captionAt = (t, s) => (t.id === featuredId ? [...captions].reverse().find((c) => c.at <= s)?.text : '');

export const playerDefaults = { position: video.player.position, quality: video.player.quality, subtitles: video.player.subtitles };

/** mm:ss oder h:mm:ss */
export function clock(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`;
}

/** Ähnliche Titel: gleiche Art zuerst */
export function similarTo(t, count = 4) {
  const others = titles.filter((x) => x.id !== t.id);
  return [...others].sort((a, b) => Number(b.kind === t.kind) - Number(a.kind === t.kind)).slice(0, count);
}
