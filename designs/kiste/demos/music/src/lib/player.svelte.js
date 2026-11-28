// Zustand des Abspielers: aktueller Titel, Position, Lautstärke, Warteschlange, Verlauf, Zufall und Wiederholen.
// Die Zeit läuft über tick(): mit Ton gibt die Tonausgabe (output.svelte.js) den Takt, ohne Ton ein Zeitgeber in App.svelte.
import { music } from '@designkatalog/demo-content';
import { albumById, albumRefs, trackKey, trackOf } from '../data.js';

/** @typedef {import('../data.js').TrackRef} TrackRef */
/** @typedef {TrackRef & { uid: string }} QueueEntry */

const newId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
const entry = (ref) => ({ album: ref.album, track: ref.track, uid: newId() });

/** Ab wie vielen Sekunden "Zurück" den Titel neu beginnt statt zum vorigen zu springen. */
const RESTART_AFTER = 3;

class Player {
  /** @type {TrackRef} */
  current = $state({
    album: music.nowPlaying.album,
    track: music.nowPlaying.track,
  });
  position = $state(music.nowPlaying.position);
  playing = $state(false);
  volume = $state(70);
  muted = $state(false);
  /** Kennung der Folge (Album, Liste), aus der gerade gespielt wird; null: einzelne Titel ohne Folge */
  /** @type {string | null} */
  source = $state(music.nowPlaying.album);
  shuffle = $state(false);
  /** @type {'off' | 'all' | 'one'} */
  repeat = $state('off');
  /** @type {QueueEntry[]} */
  queue = $state(music.queue.map(entry));
  /** @type {TrackRef[]} */
  #history = [];

  track = $derived(trackOf(this.current));
  duration = $derived(this.track.secs);
  progress = $derived(this.duration ? this.position / this.duration : 0);
  key = $derived(trackKey(this.current));

  /** @param {TrackRef} ref */
  isCurrent(ref) {
    return ref.album === this.current.album && ref.track === this.current.track;
  }

  /** Spielt einen Titel; upcoming ersetzt die Warteschlange (etwa der Rest eines Albums). */
  play(ref, upcoming = null) {
    if (this.isCurrent(ref)) {
      this.playing = true;
      return;
    }
    this.#history.push(this.current);
    this.current = { album: ref.album, track: ref.track };
    this.position = 0;
    this.playing = true;
    if (upcoming) this.queue = upcoming.map(entry);
  }

  /** Spielt eine Folge von Titeln ab index; der Rest kommt in die Warteschlange. source benennt die Folge. */
  playList(refs, index = 0, source = null) {
    if (!refs.length) return;
    this.source = source;
    const start = this.shuffle && index === 0 ? Math.floor(Math.random() * refs.length) : index;
    const rest = this.shuffle ? refs.filter((_, i) => i !== start) : refs.slice(start + 1);
    this.play(refs[start], rest);
  }

  playAlbum(albumId, index = 0) {
    this.playList(albumRefs(albumById(albumId)), index, albumId);
  }

  toggle() {
    this.playing = !this.playing;
  }

  /** Spielt gerade diese Folge (Album, Liste)? Zählt nur, wenn aus ihr gestartet wurde und ihr Titel läuft. */
  holds(source, refs) {
    return this.source === source && refs.some((ref) => this.isCurrent(ref));
  }

  /** Abspieltaste einer Folge: läuft sie schon, hält sie an oder setzt fort, sonst beginnt sie von vorn. */
  toggleList(source, refs) {
    if (this.holds(source, refs)) this.toggle();
    else this.playList(refs, 0, source);
  }

  next() {
    if (this.repeat === 'one') {
      this.position = 0;
      return;
    }
    if (!this.queue.length) {
      if (this.repeat === 'all') this.playAlbum(this.current.album);
      else {
        this.playing = false;
        this.position = 0;
      }
      return;
    }
    const pick = this.shuffle ? Math.floor(Math.random() * this.queue.length) : 0;
    const [upcoming] = this.queue.splice(pick, 1);
    this.#history.push(this.current);
    this.current = { album: upcoming.album, track: upcoming.track };
    this.position = 0;
  }

  previous() {
    if (this.position > RESTART_AFTER || !this.#history.length) {
      this.position = 0;
      return;
    }
    const before = /** @type {TrackRef} */ (this.#history.pop());
    this.queue.unshift(entry(this.current));
    this.current = before;
    this.position = 0;
  }

  /** @param {number} secs */
  seek(secs) {
    this.position = Math.max(0, Math.min(this.duration, secs));
  }

  /** @param {number} step Sekunden seit dem letzten Takt */
  tick(step) {
    if (this.position + step >= this.duration) this.next();
    else this.position += step;
  }

  /** @param {TrackRef} ref */
  enqueue(ref) {
    this.queue.push(entry(ref));
  }

  /** @param {TrackRef} ref */
  playNext(ref) {
    this.queue.unshift(entry(ref));
  }

  /** @param {string} uid */
  remove(uid) {
    this.queue = this.queue.filter((item) => item.uid !== uid);
  }

  /** @param {string} uid Springt zu einem Eintrag der Warteschlange; die Einträge davor entfallen. */
  jumpTo(uid) {
    const index = this.queue.findIndex((item) => item.uid === uid);
    if (index < 0) return;
    const [target] = this.queue.splice(0, index + 1).slice(-1);
    this.#history.push(this.current);
    this.current = { album: target.album, track: target.track };
    this.position = 0;
    this.playing = true;
  }

  clearQueue() {
    this.queue = [];
  }

  cycleRepeat() {
    this.repeat = this.repeat === 'off' ? 'all' : this.repeat === 'all' ? 'one' : 'off';
  }
}

export const player = new Player();
