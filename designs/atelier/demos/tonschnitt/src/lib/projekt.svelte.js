// Zustand des Ton-Schnitts an einem Ort: Spuren und Clips, Abspielkopf, Transport, Schleife, Auswahl, Bereich der
// Clipansicht, Raster und Verlauf für Rückgängig. Alle Befehle (Menü, Kürzel, Knöpfe, Kontextmenü) rufen nur hier an.
// Die Zeit läuft über einen Takt pro Bild (verbindeTakt); die Tonausgabe folgt ihr (ton.svelte.js).
import { AUFNAHME, DAUER, QUELLEN, clip, dbZuFaktor, kennung, startSpuren, welleVon, zeitText } from '../data.js';

const VERLAUF_MAX = 60;
/** Zeitraum, in dem gleichartige Änderungen (Ziehen am Regler) ein Schritt im Verlauf bleiben */
const ZUSAMMEN_MS = 1500;
const kopie = (wert) => JSON.parse(JSON.stringify(wert));

class Projekt {
  spuren = $state(startSpuren());
  /** Abspielkopf in Sekunden */
  playhead = $state(0);
  playing = $state(false);
  recording = $state(false);
  zoom = $state(0.5);
  clipId = $state(/** @type {string | null} */ (null));
  /** zuletzt gewählte Spur (auch ohne Clip) */
  spurId = $state('spur-musik');
  schleife = $state({ an: false, start: 60, ende: 80 });
  /** gewählter Bereich in der Clipansicht, Zeit der Zeitleiste */
  bereich = $state(/** @type {{ start: number, ende: number } | null} */ (null));
  tempo = $state(96);
  taktart = $state('4');
  raster = $state('takt');
  summe = $state(0);
  gesichert = $state('14:32');
  /** Pegel je Spur und Summe (Faktor 0 bis etwa 2), links und rechts */
  pegel = $state(/** @type {Record<string, { l: number, r: number }>} */ ({}));
  /** Spitzenwerte seit dem letzten Zurücksetzen (dB) */
  spitze = $state(/** @type {Record<string, number>} */ ({}));
  /** Meldung für die Statuszeile */
  meldung = $state('');
  /** Ton der Meldung in der Statuszeile: hinweis (Kreis mit i) oder warn (Dreieck) */
  meldungTon = $state(/** @type {'hinweis' | 'warn'} */ ('hinweis'));
  undo = $state(/** @type {{ label: string, key?: string, zeit: number, spuren: any }[]} */ ([]));
  redo = $state(/** @type {{ label: string, spuren: any }[]} */ ([]));
  /** laufender Mitschnitt */
  #mitschnitt = /** @type {{ clipId: string, start: number, offset: number } | null} */ (null);

  clipListe = $derived(this.spuren.flatMap((s) => s.clips.map((c) => ({ clip: c, spur: s }))));
  gewaehlt = $derived(this.clipListe.find((e) => e.clip.id === this.clipId) ?? null);
  spur = $derived(this.gewaehlt?.spur ?? this.spuren.find((s) => s.id === this.spurId) ?? this.spuren[0]);
  anzahlClips = $derived(this.clipListe.length);
  solo = $derived(this.spuren.some((s) => s.solo));
  /** Länge eines Schlags und eines Takts in Sekunden */
  schlag = $derived(60 / this.tempo);
  takt = $derived((60 / this.tempo) * Number(this.taktart));
  taktText = $derived.by(() => {
    const takte = Math.floor(this.playhead / this.takt) + 1;
    const schlaege = Math.floor((this.playhead % this.takt) / this.schlag) + 1;
    return `${takte}.${schlaege}`;
  });
  /** Schritt des Rasters für Verschieben */
  schritt = $derived({ takt: this.takt, schlag: this.schlag, sekunde: 1, aus: 0.1 }[this.raster] ?? 1);

  // ---------- Abfragen ----------

  /** @param {any} spur */
  hoerbar(spur) {
    return !spur.mute && (!this.solo || spur.solo);
  }

  /** Clip einer Spur unter einer Zeit @param {any} spur @param {number} t */
  clipBei(spur, t) {
    return spur.clips.find((c) => c.start <= t && t < c.start + c.length) ?? null;
  }

  /** Lautstärke eines Clips an einer Stelle: Clip-Verstärkung und Ein- und Ausblenden @param {any} c @param {number} t */
  clipFaktor(c, t) {
    const innen = t - c.start;
    const rest = c.start + c.length - t;
    let f = dbZuFaktor(c.gain);
    if (c.fadeIn > 0 && innen < c.fadeIn) f *= innen / c.fadeIn;
    if (c.fadeOut > 0 && rest < c.fadeOut) f *= rest / c.fadeOut;
    return Math.max(0, f);
  }

  /** Was die Tonausgabe gerade spielen soll: Stelle in der Aufnahme, Lautstärke und Panorama; null bei Stille */
  quelleJetzt = $derived.by(() => {
    const t = this.playhead;
    for (const spur of this.spuren) {
      if (!this.hoerbar(spur)) continue;
      const c = this.clipBei(spur, t);
      if (!c || !QUELLEN[c.quelle]?.hoerbar) continue;
      return { pos: c.offset + (t - c.start), faktor: dbZuFaktor(spur.fader) * this.clipFaktor(c, t) * dbZuFaktor(this.summe), pan: spur.pan };
    }
    return null;
  });

  // ---------- Verlauf ----------

  /** Stand vor einer Änderung merken. key fasst schnelle Folgen derselben Änderung zu einem Schritt zusammen. */
  merke(label, key) {
    const top = this.undo.at(-1);
    const jetzt = Date.now();
    if (key && top?.key === key && jetzt - top.zeit < ZUSAMMEN_MS) {
      top.zeit = jetzt;
      return;
    }
    this.undo.push({ label, key, zeit: jetzt, spuren: kopie(this.spuren) });
    if (this.undo.length > VERLAUF_MAX) this.undo.shift();
    this.redo = [];
  }

  rueckgaengig() {
    const schritt = this.undo.pop();
    if (!schritt) return;
    this.redo.push({ label: schritt.label, spuren: kopie(this.spuren) });
    this.spuren = schritt.spuren;
    this.#nachVerlauf(`Rückgängig: ${schritt.label}`);
  }

  wiederholen() {
    const schritt = this.redo.pop();
    if (!schritt) return;
    this.undo.push({ label: schritt.label, zeit: 0, spuren: kopie(this.spuren) });
    this.spuren = schritt.spuren;
    this.#nachVerlauf(`Wiederholt: ${schritt.label}`);
  }

  /** Meldung für die Statuszeile @param {string} text @param {'hinweis' | 'warn'} [ton] */
  melde(text, ton = 'hinweis') {
    this.meldung = text;
    this.meldungTon = ton;
  }

  #nachVerlauf(text) {
    if (this.clipId && !this.clipListe.some((e) => e.clip.id === this.clipId)) this.clipId = null;
    this.bereich = null;
    this.melde(text);
  }

  // ---------- Transport ----------

  /** @param {number} t */
  springe(t) {
    this.playhead = Math.max(0, Math.min(DAUER, Math.round(t * 10) / 10));
  }
  umschalten() {
    this.playing = !this.playing;
    if (!this.playing) {
      this.#mitschnittEnde();
      this.recording = false;
    }
  }
  anfang() {
    this.springe(this.schleife.an ? this.schleife.start : 0);
  }
  aufnahmeUmschalten() {
    this.recording = !this.recording;
    if (this.recording) {
      this.melde('Aufnahme bereit: die Summe wird auf der Spur Mitschnitt mitgeschnitten.');
      if (!this.playing) this.playing = true;
    } else {
      this.#mitschnittEnde();
    }
  }
  schleifeUmschalten() {
    this.schleife.an = !this.schleife.an;
  }

  /** Ein Bild weiter: Zeit, Schleife, Ende, Mitschnitt und Pegel @param {number} dt Sekunden */
  tick(dt) {
    let t = this.playhead + dt;
    if (this.schleife.an && this.playhead < this.schleife.ende && t >= this.schleife.ende) {
      t = this.schleife.start;
      this.#mitschnittEnde();
    }
    if (t >= DAUER) {
      t = DAUER;
      this.playing = false;
      this.recording = false;
      this.#mitschnittEnde();
      this.melde('Ende des Projekts erreicht.');
    }
    this.playhead = t;
    if (this.recording) this.#mitschneiden();
    this.#messePegel(dt);
  }

  // ---------- Pegel ----------

  /** Pegel einer Spur jetzt (Faktor, links und rechts) @param {any} spur */
  #pegelVon(spur) {
    const t = this.playhead;
    const c = this.clipBei(spur, t);
    if (!c || !this.hoerbar(spur)) return { l: 0, r: 0 };
    const pos = c.offset + (t - c.start);
    const f = dbZuFaktor(spur.fader) * this.clipFaktor(c, t);
    let l, r;
    if (c.quelle === 'musik') {
      const i = Math.min(AUFNAHME.spitzeL.length - 1, Math.max(0, Math.floor(pos * AUFNAHME.pegelJeSekunde)));
      l = AUFNAHME.spitzeL[i];
      r = AUFNAHME.spitzeR[i];
    } else {
      const w = QUELLEN[c.quelle]?.welle ?? [];
      l = r = (w[Math.floor(pos * 4)] ?? 0) * 0.7;
    }
    const links = spur.pan > 0 ? 1 - spur.pan / 100 : 1;
    const rechts = spur.pan < 0 ? 1 + spur.pan / 100 : 1;
    return { l: l * f * links, r: r * f * rechts };
  }

  /** Pegel messen, mit ruhigem Abfall (etwa 20 dB je Sekunde) @param {number} dt */
  #messePegel(dt) {
    const fall = Math.pow(10, (-20 * dt) / 20);
    const neu = /** @type {Record<string, { l: number, r: number }>} */ ({});
    let ql = 0;
    let qr = 0;
    for (const spur of this.spuren) {
      const p = this.#pegelVon(spur);
      ql += p.l * p.l;
      qr += p.r * p.r;
      neu[spur.id] = p;
    }
    const m = dbZuFaktor(this.summe);
    neu.summe = { l: Math.sqrt(ql) * m, r: Math.sqrt(qr) * m };
    for (const [id, p] of Object.entries(neu)) {
      const alt = this.pegel[id] ?? { l: 0, r: 0 };
      const l = Math.max(p.l, alt.l * fall);
      const r = Math.max(p.r, alt.r * fall);
      this.pegel[id] = { l, r };
      const db = 20 * Math.log10(Math.max(p.l, p.r, 1e-6));
      if (db > (this.spitze[id] ?? -Infinity)) this.spitze[id] = db;
    }
  }

  /** Pegel fallen nach dem Anhalten auf null */
  ruhe() {
    this.pegel = {};
  }
  /** @param {string} id */
  spitzeZurueck(id) {
    delete this.spitze[id];
  }

  // ---------- Mitschnitt ----------

  #mitschneiden() {
    const ziel = this.spuren.find((s) => s.id === 'spur-mitschnitt');
    const q = this.quelleJetzt;
    if (!ziel) return;
    const lauf = this.#mitschnitt;
    if (lauf) {
      const c = ziel.clips.find((x) => x.id === lauf.clipId);
      const erwartet = lauf.offset + (this.playhead - lauf.start);
      if (!c || !q || Math.abs(q.pos - erwartet) > 0.5) {
        this.#mitschnittEnde();
        return;
      }
      c.length = Math.max(0.1, this.playhead - c.start);
      if (Math.round(c.length * 4) !== c.wave.length) c.wave = welleVon('musik', c.offset, c.length);
      return;
    }
    if (!q || !this.playing) return;
    if (this.clipBei(ziel, this.playhead)) return;
    this.merke('Mitschnitt');
    const nummer = ziel.clips.length + 1;
    const neu = clip(`Mitschnitt ${nummer}`, 'musik', this.playhead, 0.1, q.pos);
    ziel.clips.push(neu);
    this.#mitschnitt = { clipId: neu.id, start: this.playhead, offset: q.pos };
  }

  #mitschnittEnde() {
    if (!this.#mitschnitt) return;
    const ziel = this.spuren.find((s) => s.id === 'spur-mitschnitt');
    const c = ziel?.clips.find((x) => x.id === this.#mitschnitt?.clipId);
    if (c) {
      c.wave = welleVon('musik', c.offset, c.length);
      this.melde(`${c.name} aufgenommen: ${zeitText(c.length)} lang.`);
    }
    this.#mitschnitt = null;
  }

  // ---------- Schnitt ----------

  /** Clip für Befehle am Abspielkopf: der gewählte, wenn er den Kopf enthält, sonst der auf der gewählten Spur */
  clipAmKopf = $derived.by(() => {
    const t = this.playhead;
    const g = this.gewaehlt;
    if (g && g.clip.start < t && t < g.clip.start + g.clip.length) return g;
    const spur = this.spur;
    const c = spur ? spur.clips.find((x) => x.start < t && t < x.start + x.length) : null;
    return c ? { clip: c, spur } : null;
  });

  /** Gründe für gesperrte Befehle (null: der Befehl geht) */
  grund = $derived({
    teilen: this.clipAmKopf ? null : 'Den Abspielkopf in einen Clip der gewählten Spur setzen',
    loeschen: this.gewaehlt ? null : 'Erst einen Clip in der Zeitleiste wählen',
    bereich: this.gewaehlt && this.bereich ? null : 'Erst in der Clipansicht einen Bereich ziehen',
    undo: this.undo.length ? null : 'Noch nichts zum Rückgängigmachen',
    redo: this.redo.length ? null : 'Nichts zum Wiederholen',
  });

  /** Teilt einen Clip an einer Zeit in zwei; liefert den rechten Teil @param {any} spur @param {any} c @param {number} t */
  #teile(spur, c, t) {
    const links = Math.round((t - c.start) * 10) / 10;
    const rechts = { ...kopie(c), id: kennung('clip'), name: `${c.name} (2)`, start: c.start + links, length: c.length - links, offset: c.offset + links, fadeIn: 0 };
    c.length = links;
    c.fadeOut = 0;
    c.wave = welleVon(c.quelle, c.offset, c.length);
    rechts.wave = welleVon(rechts.quelle, rechts.offset, rechts.length);
    spur.clips.splice(spur.clips.indexOf(c) + 1, 0, rechts);
    return rechts;
  }

  teilen() {
    const ziel = this.clipAmKopf;
    if (!ziel) return;
    this.merke('Teilen');
    const c = ziel.spur.clips.find((x) => x.id === ziel.clip.id);
    this.#teile(ziel.spur, c, this.playhead);
    this.clipId = c.id;
    this.bereich = null;
    this.melde(`${c.name} bei ${zeitText(this.playhead)} geteilt.`);
  }

  bereichLoeschen() {
    const g = this.gewaehlt;
    const b = this.bereich;
    if (!g || !b) return;
    this.merke('Bereich löschen');
    const spur = g.spur;
    let c = spur.clips.find((x) => x.id === g.clip.id);
    const von = Math.max(c.start, b.start);
    const bis = Math.min(c.start + c.length, b.ende);
    if (bis - von < 0.1) return;
    if (bis < c.start + c.length - 0.05) this.#teile(spur, c, bis);
    if (von > c.start + 0.05) c = this.#teile(spur, c, von);
    spur.clips.splice(spur.clips.indexOf(c), 1);
    this.clipId = null;
    this.bereich = null;
    this.melde(`Bereich ${zeitText(von)} bis ${zeitText(bis)} gelöscht, dort ist jetzt Stille.`);
  }

  clipLoeschen() {
    const g = this.gewaehlt;
    if (!g) return;
    this.merke('Clip löschen');
    g.spur.clips.splice(g.spur.clips.indexOf(g.clip), 1);
    this.clipId = null;
    this.bereich = null;
    this.melde(`${g.clip.name} gelöscht.`);
  }

  /** Gewählten Clip um einen Rasterschritt verschieben, ohne andere zu überlappen @param {-1 | 1} richtung */
  verschiebe(richtung) {
    const g = this.gewaehlt;
    if (!g) return;
    const c = g.clip;
    let start = Math.round((c.start + richtung * this.schritt) * 10) / 10;
    const andere = g.spur.clips.filter((x) => x !== c);
    const links = Math.max(0, ...andere.filter((x) => x.start + x.length <= c.start + 0.01).map((x) => x.start + x.length));
    const rechts = Math.min(DAUER, ...andere.filter((x) => x.start >= c.start + c.length - 0.01).map((x) => x.start));
    start = Math.max(links, Math.min(rechts - c.length, start));
    if (start === c.start) return;
    this.merke('Verschieben', `schieben-${c.id}`);
    c.start = start;
    this.bereich = null;
  }

  /** Eigenschaft des gewählten Clips ändern (Verlauf fasst Ziehen zusammen) @param {string} feld @param {any} wert */
  setzeClip(feld, wert) {
    const g = this.gewaehlt;
    if (!g || g.clip[feld] === wert) return;
    this.merke('Clip ändern', `clip-${feld}-${g.clip.id}`);
    g.clip[feld] = wert;
  }

  /** Gewählten Clip auf eine andere Spur legen, wenn dort Platz ist @param {string} spurId */
  clipAufSpur(spurId) {
    const g = this.gewaehlt;
    const ziel = this.spuren.find((s) => s.id === spurId);
    if (!g || !ziel || ziel === g.spur) return false;
    const c = g.clip;
    const frei = !ziel.clips.some((x) => x.start < c.start + c.length && c.start < x.start + x.length);
    if (!frei) {
      this.melde(`Auf ${ziel.name} liegt dort schon ein Clip.`, 'warn');
      return false;
    }
    this.merke('Clip auf andere Spur');
    g.spur.clips.splice(g.spur.clips.indexOf(c), 1);
    ziel.clips.push(c);
    ziel.clips.sort((a, b) => a.start - b.start);
    this.spurId = ziel.id;
    return true;
  }

  /** Mischpult und Spurköpfe: Spur stumm, solo, Fader, Panorama @param {any} spur @param {'mute' | 'solo' | 'fader' | 'pan'} feld */
  setzeSpur(spur, feld, wert) {
    if (spur[feld] === wert) return;
    // Stumm und Solo sind Abhören, kein Schnitt: sie stehen nicht im Verlauf
    if (feld === 'fader' || feld === 'pan') this.merke(feld === 'fader' ? 'Lautstärke' : 'Panorama', `${feld}-${spur.id}`);
    spur[feld] = wert;
  }

  neueSpur() {
    this.merke('Neue Spur');
    const nummer = this.spuren.length + 1;
    const spur = { id: kennung('spur'), name: `Spur ${nummer}`, mute: false, solo: false, fader: 0, pan: 0, clips: [] };
    this.spuren.push(spur);
    this.spurId = spur.id;
    this.clipId = null;
    this.melde(`${spur.name} angelegt.`);
  }

  /** Bereich der Clipansicht als Schleife übernehmen */
  bereichAlsSchleife() {
    const b = this.bereich;
    if (!b) return;
    this.schleife = { an: true, start: Math.round(b.start * 10) / 10, ende: Math.round(b.ende * 10) / 10 };
    this.melde(`Schleife ${zeitText(b.start)} bis ${zeitText(b.ende)}.`);
  }

  sichern() {
    const d = new Date();
    this.gesichert = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }
}

export const projekt = new Projekt();

/**
 * Takt der Wiedergabe: ein Schritt je Bild, solange abgespielt wird (Aufruf einmal beim Aufbau, registriert $effect).
 * Die Zeit läuft immer über diesen Takt; die Tonausgabe folgt ihr und gleicht Abweichungen aus.
 */
export function verbindeTakt() {
  $effect(() => {
    if (!projekt.playing) {
      projekt.ruhe();
      return;
    }
    let zuletzt = performance.now();
    let rahmen = requestAnimationFrame(function schritt(jetzt) {
      const dt = Math.min(0.25, (jetzt - zuletzt) / 1000);
      zuletzt = jetzt;
      projekt.tick(dt);
      if (projekt.playing) rahmen = requestAnimationFrame(schritt);
    });
    return () => cancelAnimationFrame(rahmen);
  });
}
