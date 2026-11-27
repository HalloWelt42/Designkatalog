// Ergänzungen zu den gemeinsamen Videoinhalten: Beschreibungen, Jahr, Altersfreigabe, Kapitel je Titel,
// weitere Folgen der Reihen, Untertitelzeilen, Kategorien. Alles erfunden und neutral.
import { video } from '@designkatalog/demo-content';

/** @typedef {{ id: string, title: string, kind: string, minutes: number, episode?: string, series?: string }} Item */

const details = {
  v1: { year: 2026, age: 0, text: video.featured.text, more: 'Fischer, Fährleute und eine Wetterwarte erzählen, wie das Leben weitergeht, wenn die Tage kurz werden und die Stürme kommen.' },
  v2: { year: 2025, age: 0, text: 'In einer alten Tischlerei entsteht ein Schrank aus einem einzigen Baum.', more: 'Die Reihe begleitet kleine Werkstätten über ein Jahr. In dieser Folge geht es um Holz, das zehn Jahre trocknen durfte.' },
  v3: { year: 2025, age: 0, text: 'Taucherinnen erkunden einen zugefrorenen Bergsee und finden mehr Leben als erwartet.', more: 'Gedreht in drei Wintern, mit Licht, das nur durch einen halben Meter Eis fällt.' },
  v4: { year: 2024, age: 12, text: 'Eine Bahnwärterin hält die letzte Station einer stillgelegten Strecke in Betrieb.', more: 'Ein ruhiger Spielfilm über eine Frau, die nicht loslassen will, und einen Zug, der nie mehr kommt.' },
  v5: { year: 2026, age: 0, text: 'Woraus Sterne bestehen und warum wir alle ein bisschen Sternenstaub sind.', more: 'Eine Folge mit Modellen, Zeitraffern und einem sehr großen Teleskop.' },
  v6: { year: 2026, age: 6, text: 'Ein Theater in einer Kleinstadt probt für die wichtigste Premiere seit Jahren.', more: 'Die zweite Staffel beginnt mit einer Hauptdarstellerin, die drei Wochen vor der Premiere absagt.' },
  v7: { year: 2026, age: 0, text: 'Brot aus dem Holzofen, Schritt für Schritt vom Sauerteig bis zur Kruste.', more: 'Gebacken wird in einem Dorfbackhaus, das einmal im Monat angeheizt wird.' },
  v8: { year: 2025, age: 12, text: 'Zwei Fremde wandern gemeinsam über einen Gebirgspass und kommen sich näher als geplant.', more: 'Ein Film über Wege, Wetter und das Warten auf eine Nachricht.' },
  v9: { year: 2026, age: 0, text: 'Ein Jahr auf einem großen Rangierbahnhof, bei Tag und bei Nacht.', more: 'Wer hält die Weichen frei, wenn es schneit? Ein Blick hinter die Stellwerke.' },
  v10: { year: 2026, age: 0, text: 'Warum Wolken schweben, obwohl sie schwer sind.', more: 'Kurz erklärt mit Versuchen in der Küche und Aufnahmen vom Berggipfel.' },
  v11: { year: 2025, age: 0, text: 'Wie tief, wie salzig, wie alt: das Meer in zwölf Zahlen.', more: 'Jede Zahl bekommt eine eigene kleine Geschichte.' },
  v12: { year: 2025, age: 0, text: 'Faustkeil, Schaber, Nadel: was die ersten Werkzeuge über uns verraten.', more: 'Eine Archäologin baut die Werkzeuge nach und probiert sie aus.' },
  'v2-5': { year: 2025, age: 0, text: 'Eine Werkbank wird neu belegt und ein Lehrling bekommt sein erstes Stück.', more: 'Folge 5 der Werkstattgeschichten.' },
  'v2-6': { year: 2025, age: 0, text: 'Lack braucht Geduld, und Geduld braucht Zeit.', more: 'Folge 6 der Werkstattgeschichten.' },
  'v6-2': { year: 2026, age: 6, text: 'Die Ersatzbesetzung probt nachts, das Bühnenbild wackelt.', more: 'Folge 2 der zweiten Staffel.' },
  'v6-3': { year: 2026, age: 6, text: 'Generalprobe mit Stromausfall.', more: 'Folge 3 der zweiten Staffel.' },
};

/** Weitere Folgen der Reihen (nicht in den Reihen der Startseite). */
const episodes = [
  { id: 'v2-5', title: 'Werkstattgeschichten', kind: 'Reihe', episode: 'Folge 5', minutes: 27, series: 'v2' },
  { id: 'v2-6', title: 'Werkstattgeschichten', kind: 'Reihe', episode: 'Folge 6', minutes: 29, series: 'v2' },
  { id: 'v6-2', title: 'Kleine Stadt, große Bühne', kind: 'Reihe', episode: 'Folge 2', minutes: 41, series: 'v6' },
  { id: 'v6-3', title: 'Kleine Stadt, große Bühne', kind: 'Reihe', episode: 'Folge 3', minutes: 44, series: 'v6' },
];

/** @type {Item[]} */
export const items = [
  { id: video.featured.id, title: video.featured.title, kind: video.featured.kind, minutes: video.featured.minutes },
  ...video.rows.flatMap((row) => row.items.map(({ progress, ...item }) => ({ ...item, series: item.kind === 'Reihe' ? item.id : undefined }))),
  ...episodes,
];

/** Hauptfolge einer Reihe oder Einzeltitel (keine weitere Folge, die nur auf der Abspielseite steht). */
export const isMain = (item) => !item.series || item.series === item.id;

export const itemById = (id) => items.find((item) => item.id === id);
export const detailsOf = (id) => details[id] ?? { year: 2026, age: 0, text: '', more: '' };
export const durationOf = (item) => item.minutes * 60;

/** Anfangsfortschritt in Sekunden: aus den gemeinsamen Inhalten (Prozent bzw. Position des Abspielers). */
export const startProgress = Object.fromEntries([
  [video.featured.id, video.player.position],
  ...video.rows.flatMap((row) => row.items.filter((item) => item.progress).map((item) => [item.id, Math.round((item.progress / 100) * item.minutes * 60)])),
]);

export const rows = video.rows.map((row) => ({ title: row.title, ids: row.items.map((item) => item.id) }));
export const featured = video.featured;
export const brand = video.title;
export const quality = video.player.quality;
export const subtitles = video.player.subtitles;

export const categories = ['Alle', ...new Set(items.filter((item) => isMain(item)).map((item) => item.kind))];

const chapterTitles = {
  v2: ['Der Baum', 'Zuschnitt', 'Verleimen', 'Der erste Blick'],
  v3: ['Abstieg', 'Unter dem Eis', 'Lichtspiele', 'Auftauchen'],
  v4: ['Morgen auf der Station', 'Ein Brief', 'Der Sturm', 'Die Entscheidung', 'Abschied'],
  v8: ['Aufbruch', 'Der Pass', 'Nebel', 'Die Hütte', 'Abstieg'],
};
const fallbackTitles = ['Einstieg', 'Hintergrund', 'Vor Ort', 'Ausblick'];

/** Kapitel eines Titels: für v1 aus den gemeinsamen Inhalten, sonst gleichmäßig verteilt. */
export function chaptersOf(item) {
  if (item.id === video.featured.id) return video.chapters;
  const titles = chapterTitles[item.id] ?? chapterTitles[item.series] ?? fallbackTitles;
  const total = durationOf(item);
  return titles.map((title, i) => ({ at: i === 0 ? 0 : Math.round(((i + 0.15 * (i % 2)) / titles.length) * total), title }));
}

/** Als Nächstes: weitere Folgen der Reihe zuerst, dann Titel gleicher Art, dann der Rest. */
export function upNextOf(item, limit = 4) {
  const following = item.series ? items.filter((other) => other.series === item.series && other.id !== item.id && episodeNumber(other) > episodeNumber(item)) : [];
  const sameKind = items.filter((other) => other.kind === item.kind && other.id !== item.id && isMain(other) && (!item.series || other.series !== item.series));
  const rest = items.filter((other) => other.id !== item.id && isMain(other) && (!item.series || other.series !== item.series));
  return [...new Map([...following, ...sameKind, ...rest].map((other) => [other.id, other])).values()].slice(0, limit);
}

const episodeNumber = (item) => Number(item.episode?.match(/\d+/)?.[0] ?? 0) * (item.episode?.startsWith('Staffel') ? 0 : 1);

/** Untertitelzeilen; die Fassung mit Geräuschen stellt die Beschreibung voran. */
const lines = [
  ['Der Wind kommt hier immer von Westen.', '[Wind pfeift]'],
  ['Im Dezember wird es um vier Uhr dunkel.', '[Wellen schlagen]'],
  ['Die Fähre fährt trotzdem, jeden Tag.', '[Motor brummt]'],
  ['Man gewöhnt sich an das Grau.', '[Möwen rufen]'],
  ['Und dann, eines Morgens, ist das Licht zurück.', '[leise Musik]'],
  ['Wir warten nicht auf den Frühling. Wir arbeiten.', '[Seile knarren]'],
];

export const subtitleOptions = [
  { value: 'aus', label: 'Aus' },
  { value: 'de', label: 'Deutsch' },
  { value: 'de-sdh', label: 'Deutsch mit Geräuschen' },
];
export const qualityOptions = [
  { value: 'auto', label: 'Automatisch' },
  { value: '1080p', label: '1080p' },
  { value: '720p', label: '720p' },
  { value: '480p', label: '480p' },
];

/** Untertitel zur Zeit: alle sechs Sekunden eine neue Zeile. */
export function subtitleAt(secs, mode) {
  if (mode === 'aus') return '';
  const [text, sound] = lines[Math.floor(secs / 6) % lines.length];
  return mode === 'de-sdh' ? `${sound} ${text}` : text;
}

/** Laufzeit: 52 Min. oder 1 Std. 44 Min. */
export function formatMinutes(minutes) {
  return minutes < 60 ? `${minutes} Min.` : `${Math.floor(minutes / 60)} Std. ${minutes % 60} Min.`;
}

/** Zeit: 23:08 oder 1:02:05 */
export function formatClock(secs) {
  const s = Math.max(0, Math.floor(secs));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rest = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${rest}` : `${m}:${rest}`;
}

/** Untertitel/Sprache für die Angaben unter dem Video. */
export const facts = [
  { label: 'Sprache', value: 'Deutsch' },
  { label: 'Untertitel', value: 'Deutsch, Deutsch mit Geräuschen' },
  { label: 'Verfügbar bis', value: '30.06.2027' },
];
