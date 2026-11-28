// Zugriff auf die Nachrichten: Aufmacher und Meldungen mit Text, Ressorts, Liveticker. Ansichten lesen nur hier.
import { news, personById, bildFuer, formatDate } from '@designkatalog/demo-content';
import { bodies, writers, minutes, sectionStyle, liveMore, sources } from './data.js';

export const paper = news.title;
export const breaking = news.breaking;
export const sections = news.sections;
export const weather = news.weather;
export const sourceList = sources;
export { formatDate };

export const today = '2026-11-28';

/** Alle Meldungen, neueste zuerst; der Aufmacher steht vorn. */
export const stories = [
  { ...news.lead, lead: true, body: bodies[news.lead.id] ?? [] },
  ...news.stories.map((s) => ({ ...s, author: writers[s.id], minutes: minutes[s.id] ?? 2, body: bodies[s.id] ?? [] })),
].sort((a, b) => b.time.localeCompare(a.time));

export const lead = stories.find((s) => s.lead);
export const storyById = (id) => stories.find((s) => s.id === id);
export const inSection = (section) => stories.filter((s) => s.section === section);
export const imageOf = (id) => bildFuer(id);
export const authorOf = (story) => personById(story.author);
export const styleOf = (section) => sectionStyle[section] ?? { icon: 'newspaper', tone: 'keiner' };
export const chipTone = (section) => {
  const tone = styleOf(section).tone;
  return tone === 'tinte' || tone === 'keiner' ? 'neutral' : tone;
};
export const mostRead = news.mostRead.map((id) => storyById(id)).filter(Boolean);
export const liveStart = news.live;
export const livePool = liveMore;

/** Weitere Meldungen: gleiches Ressort zuerst, dann die neuesten. */
export function relatedTo(story, count = 3) {
  return stories
    .filter((s) => s.id !== story.id)
    .sort((a, b) => (b.section === story.section) - (a.section === story.section) || b.time.localeCompare(a.time))
    .slice(0, count);
}

/** Suche in Titel, Anriss und Ressort. */
export function search(list, q) {
  const needle = q.trim().toLowerCase();
  return needle ? list.filter((s) => `${s.title} ${s.teaser} ${s.section}`.toLowerCase().includes(needle)) : list;
}

/** Ansichten der Liste mit deutscher Beschriftung */
export const LOOKS = [
  { value: 'karten', label: 'Karten', icon: 'table-cells-large' },
  { value: 'liste', label: 'Liste', icon: 'list' },
  { value: 'kompakt', label: 'Kompakt', icon: 'bars' },
];
