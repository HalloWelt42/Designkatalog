// Daten der Leinwand: die gemeinsamen Inhalte aus demo-content, ergänzt um Kurztexte, Jahr und Kapitel je Titel.
// Alles erfunden und neutral.
import { video } from '@designkatalog/demo-content';

/** Kurztexte und Jahr je Titel (v1 bringt seinen Text mit) */
const EXTRA = {
  v1: { year: video.featured.year, text: video.featured.text },
  v2: { year: 2025, text: 'Eine Werkstatt, vier Generationen und ein Werkstück, das jede Folge ein Stück weiter wächst.' },
  v3: { year: 2024, text: 'Unter dem Eis eines Bergsees: Taucherinnen zeigen, was im Winter dort lebt.' },
  v4: { year: 2023, text: 'Ein letzter Zug, eine leere Station und zwei Fremde, die auf den Morgen warten.' },
  v5: { year: 2026, text: 'Woraus Sterne bestehen und wie ihr Staub in jedem Stein steckt.' },
  v6: { year: 2026, text: 'Ein kleines Stadttheater probt für die neue Spielzeit, hinter und auf der Bühne.' },
  v7: { year: 2026, text: 'Brot aus dem Holzofen, Schritt für Schritt, mit wenigen Zutaten und viel Zeit.' },
  v8: { year: 2025, text: 'Zwei Brüder, eine Grenze im Gebirge und ein Sommer, der alles ändert.' },
  v9: { year: 2026, text: 'Ein Bahnhof in der Nacht: Menschen, die arbeiten, während die Stadt schläft.' },
  v10: { year: 2025, text: 'Warum Wolken schweben und was ihre Formen über das Wetter verraten.' },
  v11: { year: 2026, text: 'Wellen, Tiefen, Strömungen: das Meer in wenigen anschaulichen Zahlen.' },
  v12: { year: 2024, text: 'Wie Menschen vor Tausenden Jahren Klingen, Schaber und Nadeln fertigten.' },
};

const featured = { ...video.featured, ...EXTRA.v1 };

/** Alle Titel einmal, mit Ergänzungen; progress nur bei angefangenen */
export const titles = [featured, ...video.rows.flatMap((r) => r.items)]
  .filter((t, i, all) => all.findIndex((x) => x.id === t.id) === i)
  .map((t) => ({ progress: 0, ...t, ...EXTRA[t.id] }));

export const titleById = (id) => titles.find((t) => t.id === id);

/** die folgenden Titel der Mediathek nach diesem, ringsum */
export function nextAfter(id, count = 4) {
  const i = titles.findIndex((t) => t.id === id);
  return [...titles.slice(i + 1), ...titles.slice(0, Math.max(0, i))].slice(0, count);
}

/** Reihen der Mediathek (Kennungen), "Weiterschauen" wird aus dem Stand gebildet */
export const rows = video.rows.map((r) => ({ title: r.title, ids: r.items.map((i) => i.id) }));

export const featuredId = featured.id;

/** Arten mit Anzahl, in fester Reihenfolge */
export const KINDS = ['Dokumentation', 'Spielfilm', 'Reihe', 'Wissen', 'Kochen'];
export const kindCount = (kind) => titles.filter((t) => t.kind === kind).length;

/** Kapitel in Sekunden: v1 aus demo-content, sonst gleichmäßig verteilte Abschnitte */
const GENERIC = ['Einstieg', 'Erster Teil', 'Zweiter Teil', 'Dritter Teil', 'Ausklang'];
export function chaptersFor(id) {
  if (id === featured.id) return video.chapters;
  const t = titleById(id);
  if (!t) return [];
  const count = t.minutes < 20 ? 3 : t.minutes < 60 ? 4 : 5;
  const names = count === 3 ? ['Einstieg', 'Hauptteil', 'Ausklang'] : count === 4 ? ['Einstieg', 'Erster Teil', 'Zweiter Teil', 'Ausklang'] : GENERIC;
  return names.map((title, i) => ({ at: Math.round((t.minutes * 60 * i) / count), title }));
}

/** Startstand des Abspielers je Titel: v1 aus demo-content, sonst aus dem Fortschritt */
export function startPosition(id) {
  if (id === featured.id) return video.player.position;
  const t = titleById(id);
  return t ? Math.round((t.minutes * 60 * (t.progress ?? 0)) / 100) : 0;
}

export const PLAYER = { quality: video.player.quality, subtitles: video.player.subtitles };
export const QUALITIES = ['2160p', '1080p', '720p', '480p'].map((q) => ({ value: q, label: q }));
export const SUBTITLES = [
  { value: 'aus', label: 'Aus' },
  { value: 'Deutsch', label: 'Deutsch' },
  { value: 'Deutsch einfach', label: 'Deutsch, einfache Sprache' },
];

/** Sekunden als "1:02:03" bzw. "02:03" */
export function formatClock(sec) {
  const s = Math.max(0, Math.round(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(r).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

/** Minuten als "1 h 44 min" bzw. "28 min", mit geschützten Leerzeichen (ein Wert bricht nie um) */
export function formatMinutes(min) {
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  if (!h) return `${m}\u00a0min`;
  return m ? `${h}\u00a0h\u00a0${m}\u00a0min` : `${h}\u00a0h`;
}
