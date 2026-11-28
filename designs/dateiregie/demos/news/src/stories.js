// Zugriff auf die Nachrichten: alle Meldungen in einer Form, Ressorts, Texte, Verfasser, Meistgelesen, Verwandtes.
// Ansichten und Seitenteile lesen nur hier, nie direkt aus den Rohdaten.
import { news, personById, bildFuer } from '@designkatalog/demo-content';
import { breakingStory, archive, bylines, bodies, sectionInfo, weatherExtra, reads } from './data.js';

/**
 * @typedef {{ id: string, section: string, time: string, day: string, title: string, teaser: string,
 *   author: string, minutes: number, lead: boolean }} Story
 * @typedef {{ type: string, text?: string, items?: string[] }} Block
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

export const paperTitle = news.title;
export const breakingText = news.breaking;
export const lead = normalize(news.lead, { lead: true });
export const breaking = normalize(breakingStory);

/** Meldungen von heute, neueste zuerst (ohne Aufmacher). */
export const today = [breaking, ...news.stories.map((s) => normalize(s))].sort((a, b) => b.time.localeCompare(a.time));

/** Alles, was eine Artikelansicht haben kann. */
export const stories = [lead, ...today, ...archive.map((s) => normalize(s))];
export const storyById = (id) => stories.find((story) => story.id === id);

export const sections = news.sections;
export const sectionInfoOf = (name) => sectionInfo[name] ?? { text: '', icon: 'newspaper', art: 'sonst' };
export const isSection = (name) => sections.includes(name);

/** Alle Meldungen eines Ressorts: heute zuerst (neueste oben), dann ältere. */
export const inSection = (name) => stories.filter((story) => story.section === name);
export const todayIn = (name) => stories.filter((story) => story.section === name && story.day === 'Heute');

/** Bild einer Meldung, falls im Bildplan vorgesehen (n1 bis n10). */
export const imageOf = (story) => bildFuer(story.id);

/** Text einer Meldung; ohne eigenen Text der Anriss als Absatz. */
export const bodyOf = (story) => bodies[story.id] ?? [{ type: 'p', text: story.teaser }];
export const authorOf = (story) => personById(story.author);

/** Meistgelesen mit Aufrufen heute. */
export const mostRead = news.mostRead.map((id) => ({ story: storyById(id), reads: reads[id] ?? 0 }));

/** Weitere Meldungen aus demselben Ressort, sonst die neuesten. */
export function relatedTo(story, count = 3) {
  const same = inSection(story.section).filter((s) => s.id !== story.id);
  const more = today.filter((s) => s.id !== story.id && !same.includes(s));
  return [...same, ...more].slice(0, count);
}

export const weather = { ...news.weather, ...weatherExtra };
export const initialLive = news.live;

/** Ausgabedatum der Demo */
export const issueDate = { weekday: 'Samstag', date: '28.11.2026' };

export const anchorOf = (text) =>
  'abschnitt-' +
  text
    .toLowerCase()
    .replaceAll('ä', 'ae')
    .replaceAll('ö', 'oe')
    .replaceAll('ü', 'ue')
    .replaceAll('ß', 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
