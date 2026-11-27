// Merkliste, Fortschritt je Titel und Reihenfolge "Weiterschauen". Dazu die Meldungen der Seite.
import { SvelteSet } from 'svelte/reactivity';
import { createToasts } from '@designkatalog/mirage';
import { durationOf, itemById, startProgress } from '../data.js';

/** Ab wie viel Prozent ein Titel als gesehen gilt und aus "Weiterschauen" fällt. */
const FINISHED_AT = 0.97;

class Watch {
  saved = new SvelteSet(['v5', 'v11', 'v8']);
  /** @type {Record<string, number>} Sekunden je Titel */
  progress = $state({ ...startProgress });
  /** @type {string[]} zuletzt gesehen zuerst */
  recent = $state(Object.keys(startProgress));

  /** @param {string} id */
  toggleSaved(id) {
    if (this.saved.has(id)) this.saved.delete(id);
    else this.saved.add(id);
    return this.saved.has(id);
  }

  /** @param {string} id */
  positionOf(id) {
    return this.progress[id] ?? 0;
  }

  /** @param {string} id @param {number} secs */
  setPosition(id, secs) {
    const item = itemById(id);
    this.progress[id] = Math.max(0, Math.min(durationOf(item), secs));
  }

  /** @param {string} id Titel nach vorn in "Weiterschauen" */
  touch(id) {
    this.recent = [id, ...this.recent.filter((other) => other !== id)];
  }

  /** @param {string} id */
  ratio(id) {
    const item = itemById(id);
    return item ? this.positionOf(id) / durationOf(item) : 0;
  }

  /** Titel mit begonnenem, nicht beendetem Fortschritt in der Reihenfolge des Sehens. */
  get continuing() {
    return this.recent.filter((id) => this.positionOf(id) > 0 && this.ratio(id) < FINISHED_AT);
  }
}

export const watch = new Watch();
export const toasts = createToasts({ duration: 3500 });
