// Mehrfachauswahl von Titeln (Auswahlleiste der Vorgabe, B27 und C27): genau eine Liste hat eine Auswahl (source);
// wählt man in einer anderen Liste, beginnt die Auswahl dort neu. Die Zeilen tragen eine eigene Kennung (rowId), weil
// derselbe Titel in einer Liste zweimal stehen kann. Handlungen: als Folge abspielen, an die Warteschlange hängen,
// merken; jede meldet sich und hebt die Auswahl auf.
import { SvelteMap } from 'svelte/reactivity';
import { trackOf } from '../data.js';
import { library, notes } from './library.svelte.js';
import { player } from './player.svelte.js';

class Selection {
  /** Liste, in der gewählt wird */
  source = $state('');
  /** gewählt am Telefon (Tippen wählt statt zu spielen) */
  picking = $state(false);
  /** @type {SvelteMap<string, import('../data.js').TrackRef>} */
  rows = new SvelteMap();

  count = $derived(this.rows.size);

  /** @param {string} source @param {string} rowId */
  has(source, rowId) {
    return this.source === source && this.rows.has(rowId);
  }

  /** @param {string} source @param {string} rowId @param {import('../data.js').TrackRef} ref */
  toggle(source, rowId, ref) {
    if (this.source !== source) {
      this.rows.clear();
      this.source = source;
    }
    if (this.rows.has(rowId)) this.rows.delete(rowId);
    else this.rows.set(rowId, { album: ref.album, track: ref.track });
  }

  /** @param {string} source */
  startPicking(source) {
    if (this.source !== source) this.clear();
    this.source = source;
    this.picking = true;
  }

  clear() {
    this.rows.clear();
    this.picking = false;
  }

  /** Auswahl in der Reihenfolge des Wählens */
  get refs() {
    return [...this.rows.values()];
  }

  play() {
    const refs = this.refs;
    player.playList(refs, 0, `auswahl-${this.source}`);
    notes.push(refs.length === 1 ? '1 Titel spielt' : `${refs.length} Titel spielen als Folge`);
    this.clear();
  }

  enqueue() {
    const refs = this.refs;
    for (const ref of refs) player.enqueue(ref);
    notes.push(refs.length === 1 ? '1 Titel an die Warteschlange gehängt' : `${refs.length} Titel an die Warteschlange gehängt`);
    this.clear();
  }

  like() {
    const fresh = this.refs.map(trackOf).filter((t) => !library.liked.has(t.key));
    for (const t of fresh) library.liked.add(t.key);
    notes.push(fresh.length === 1 ? '1 Titel gemerkt' : `${fresh.length} Titel gemerkt`, {
      undo: fresh.length ? () => fresh.forEach((t) => library.liked.delete(t.key)) : undefined,
    });
    this.clear();
  }
}

export const selection = new Selection();
