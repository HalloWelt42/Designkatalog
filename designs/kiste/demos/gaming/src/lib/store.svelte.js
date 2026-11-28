// Zustand des Spielregals: Spiele (Stunden, Kapitel, Verleih, Sitzungen), Erfolge, die laufende Sitzung, Suchbegriff
// und die Meldungen. Jede folgenreiche Änderung meldet sich mit Rückgängig.
import { achievementsStart, friendName, hoursText, startGames } from '../data.js';

const newId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;

/** @typedef {{ id: string, text: string, tone: 'normal' | 'fehler', undo?: () => void }} Note */

class Notes {
  /** @type {Note[]} */
  list = $state([]);

  /** @param {string} text @param {{ tone?: 'normal' | 'fehler', undo?: () => void }} [options] */
  push(text, options = {}) {
    this.list = [{ id: newId(), text, tone: options.tone ?? 'normal', undo: options.undo }, ...this.list].slice(0, 3);
  }

  /** @param {string} id */
  drop(id) {
    this.list = this.list.filter((note) => note.id !== id);
  }
}

export const notes = new Notes();

/** Uhrzeit als "heute 18:10" */
const nowText = () => `heute ${new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}`;

/** Dauer einer Sitzung in Worten */
export function spanText(/** @type {number} */ secs) {
  const m = Math.floor(secs / 60);
  if (m < 1) return `${Math.max(1, Math.round(secs))} Sek.`;
  if (m < 60) return `${m} Min.`;
  return `${Math.floor(m / 60)} Std. ${m % 60} Min.`;
}

/** Uhr der Sitzung "0:12:04" */
export const clock = (/** @type {number} */ secs) =>
  `${Math.floor(secs / 3600)}:${String(Math.floor((secs % 3600) / 60)).padStart(2, '0')}:${String(Math.floor(secs % 60)).padStart(2, '0')}`;

class Shelf {
  games = $state(startGames());
  achievements = $state(achievementsStart());
  /** Laufende Sitzung: Spiel und Sekunden; null, solange niemand spielt */
  /** @type {{ game: string, secs: number } | null} */
  session = $state(null);
  /** Suchbegriff im Baum */
  query = $state('');

  totalHours = $derived(this.games.reduce((sum, g) => sum + g.hours, 0));
  lent = $derived(this.games.filter((g) => g.lentTo));
  /** zuletzt gespieltes Spiel: das mit der jüngsten Sitzung "heute", sonst das erste */
  last = $derived(this.games.find((g) => g.sessions[0]?.when.startsWith('heute')) ?? this.games[0]);

  /** @param {string | null | undefined} id */
  game(id) {
    return this.games.find((g) => g.id === id);
  }

  /** @param {string} id */
  start(id) {
    const g = this.game(id);
    if (!g) return;
    if (g.lentTo) {
      notes.push(`${g.title} ist an ${friendName(g.lentTo)} verliehen und gerade nicht im Regal.`, { tone: 'fehler' });
      return;
    }
    if (this.session) this.stop();
    this.session = { game: id, secs: 0 };
  }

  /** Beendet die Sitzung und bucht die Zeit auf das Spiel */
  stop() {
    const s = this.session;
    if (!s) return;
    this.session = null;
    const g = this.game(s.game);
    if (!g) return;
    const hours = s.secs / 3600;
    const entry = {
      when: nowText(),
      who: 'Ida',
      text: `${spanText(s.secs)} gespielt`,
    };
    g.hours += hours;
    g.sessions = [entry, ...g.sessions];
    notes.push(`${spanText(s.secs)} ${g.title} gebucht, jetzt ${hoursText(g.hours)} Std.`, {
      undo: () => {
        g.hours -= hours;
        g.sessions = g.sessions.filter((x) => x !== entry);
      },
    });
  }

  /** @param {number} step Sekunden */
  tick(step) {
    if (this.session) this.session.secs += step;
  }

  /** Nächstes Kapitel abschließen. @param {string} id */
  nextChapter(id) {
    const g = this.game(id);
    if (!g || g.chapter >= g.chapters) return;
    const before = { chapter: g.chapter, progress: g.progress };
    g.chapter += 1;
    g.progress = Math.round((g.chapter / g.chapters) * 100);
    notes.push(g.chapter >= g.chapters ? `${g.title} durchgespielt` : `${g.title}: Kapitel ${g.chapter} abgeschlossen, weiter mit ${g.chapter + 1}`, {
      undo: () => Object.assign(g, before),
    });
  }

  /** @param {string} id Kennung des Erfolgs */
  achieve(id) {
    const a = this.achievements.find((x) => x.id === id);
    if (!a || a.done) return;
    a.done = true;
    notes.push(`Erfolg "${a.title}" eingetragen`, {
      undo: () => (a.done = false),
    });
  }

  /** Neuer Erfolg zum Spiel (nicht in der Liste). @param {string} game @param {string} title */
  addAchievement(game, title) {
    const a = {
      id: `eigen-${newId()}`,
      game,
      title,
      text: 'Selbst eingetragen',
      rarity: 0,
      done: true,
    };
    this.achievements.push(a);
    notes.push(`Erfolg "${title}" eingetragen`, {
      undo: () => (this.achievements = this.achievements.filter((x) => x !== a)),
    });
  }

  /** @param {string} id Spiel @param {string} friend Person */
  lend(id, friend) {
    const g = this.game(id);
    if (!g) return;
    if (this.session?.game === id) this.stop();
    const before = { lentTo: g.lentTo, lentSince: g.lentSince };
    g.lentTo = friend;
    g.lentSince = new Date().toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
    notes.push(`${g.title} an ${friendName(friend)} verliehen`, {
      undo: () => Object.assign(g, before),
    });
  }

  /** @param {string} id */
  giveBack(id) {
    const g = this.game(id);
    if (!g?.lentTo) return;
    const before = { lentTo: g.lentTo, lentSince: g.lentSince };
    g.lentTo = null;
    g.lentSince = null;
    notes.push(`${g.title} von ${friendName(before.lentTo)} zurück im Regal`, {
      undo: () => Object.assign(g, before),
    });
  }
}

export const shelf = new Shelf();
