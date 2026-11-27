// Zugriff auf die Nachrichten: alle Meldungen in einer Form, Ressorts, Texte, Autorinnen, Meistgelesen, Verwandtes.
// Ansichten und Seitenteile lesen nur hier, nie direkt aus den Rohdaten.
import { news, personById } from '@designkatalog/demo-content';
import { breakingStory, archive, bylines, bodies, sectionInfo, personTones } from './data.js';

/**
 * @typedef {{ id: string, section: string, time: string, day: string, title: string, teaser: string,
 *   author: string, minutes: number, lead: boolean }} Story
 */

/** @returns {Story} */
const normalize = (story, extra = {}) => ({
  day: 'Heute',
  author: bylines[story.id]?.author ?? story.author ?? 'p1',
  minutes: bylines[story.id]?.minutes ?? story.minutes ?? 2,
  lead: false,
  ...story,
  ...extra,
});

export const lead = normalize(news.lead, { lead: true });
export const breaking = normalize(breakingStory);

/** Meldungen von heute, neueste zuerst (ohne Hauptmeldung). */
export const today = [breaking, ...news.stories.map((s) => normalize(s))].sort((a, b) => b.time.localeCompare(a.time));

/** Alles, was eine Artikelansicht haben kann. */
export const stories = [lead, ...today, ...archive.map((s) => normalize(s))];

export const storyById = (id) => stories.find((story) => story.id === id);

export const sections = news.sections;
export const sectionOf = (name) => (sections.includes(name) ? { name, ...sectionInfo[name] } : null);
export const toneOf = (story) => sectionInfo[story.section]?.tone ?? 'mirage';

/** Alle Meldungen eines Ressorts: heute zuerst (neueste oben), dann ältere. */
export const inSection = (name) => stories.filter((story) => story.section === name);

/** Text einer Meldung; ohne eigenen Text der Anriss als Absatz. */
export const bodyOf = (story) => bodies[story.id] ?? [{ type: 'p', text: story.teaser }];

export function person(id) {
  const found = personById(id);
  return found ? { ...found, tone: personTones[id] ?? 'slate' } : null;
}

export const mostRead = news.mostRead.map((id) => storyById(id)).filter(Boolean);

/** Verwandte Meldungen: gleiches Ressort zuerst, dann die neuesten von heute. */
export function relatedTo(story, count = 3) {
  const same = inSection(story.section).filter((s) => s.id !== story.id);
  const others = [lead, ...today].filter((s) => s.id !== story.id && s.section !== story.section);
  return [...same, ...others].slice(0, count);
}

/** "Heute, 08:12 Uhr" bzw. "Gestern, 18:20 Uhr" */
export const timeLabel = (story) => `${story.day}, ${story.time} Uhr`;

const DATE = new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export const todayLabel = () => DATE.format(new Date());

export const paper = { title: news.title, breaking: news.breaking.replace(/^Eilmeldung:\s*/, ''), weather: news.weather, live: news.live };
export { sectionInfo };
