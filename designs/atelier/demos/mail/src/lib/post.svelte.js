// Post: Nachrichten dieser Sitzung (eine Wahrheit für Postfächer, Liste, Lesebereich und Statuszeile). Lesen nach
// Postfach (auch die sammelnden: Alle Eingänge, Markiert), Zähler ungelesen. Ändern: gelesen, markiert, verschieben,
// in den Papierkorb, endgültig löschen, senden, als Entwurf sichern. Jede Änderung legt einen Schnappschuss ab
// (Rückgängig, Wiederholen); endgültiges Löschen leert die Schritte, weil es nicht zurückgeht.
import { NACHRICHTEN, POSTFAECHER, KONTEN, jetzt } from '../data.js';

/** @typedef {import('../data.js').Nachricht} Nachricht */
/** @typedef {import('../data.js').Postfach} Postfach */

const neueId = () => crypto.randomUUID();

export class Post {
  /** @type {Nachricht[]} */
  nachrichten = $state(structuredClone(NACHRICHTEN));
  /** @type {{ label: string, nachrichten: Nachricht[] }[]} */
  rueck = $state([]);
  /** @type {{ label: string, nachrichten: Nachricht[] }[]} */
  vor = $state([]);

  #nachId = $derived(new Map(this.nachrichten.map((m) => [m.id, m])));
  postfaecher = POSTFAECHER;
  konten = KONTEN;

  /** @param {string | null | undefined} id */
  get(id) {
    return id ? this.#nachId.get(id) : undefined;
  }
  /** @param {string | null | undefined} id */
  postfach(id) {
    return this.postfaecher.find((p) => p.id === id);
  }
  /** Postfach einer Art in einem Konto @param {string} konto @param {string} art */
  postfachVon(konto, art) {
    return this.postfaecher.find((p) => p.konto === konto && p.art === art);
  }
  /** Konto einer Nachricht @param {Nachricht} m */
  kontoVon(m) {
    return /** @type {string} */ (this.postfach(m.ordner)?.konto);
  }
  /** Nachrichten eines Postfachs, die sammelnden über alle Konten @param {string} id @returns {Nachricht[]} */
  in(id) {
    const p = this.postfach(id);
    if (!p) return [];
    if (p.art === 'alle') return this.nachrichten.filter((m) => this.postfach(m.ordner)?.art === 'eingang');
    if (p.art === 'markiert') return this.nachrichten.filter((m) => m.markiert && !['papierkorb', 'unerwuenscht'].includes(this.postfach(m.ordner)?.art ?? ''));
    return this.nachrichten.filter((m) => m.ordner === id);
  }
  /** @param {string} id */
  ungelesen(id) {
    return this.in(id).filter((m) => !m.gelesen).length;
  }

  /** @param {string} label */
  #merke(label) {
    this.rueck.push({ label, nachrichten: $state.snapshot(this.nachrichten) });
    if (this.rueck.length > 30) this.rueck.shift();
    this.vor = [];
  }
  get rueckgaengigName() {
    return this.rueck.at(-1)?.label ?? '';
  }
  get wiederholenName() {
    return this.vor.at(-1)?.label ?? '';
  }
  rueckgaengig() {
    const s = this.rueck.pop();
    if (!s) return '';
    this.vor.push({ label: s.label, nachrichten: $state.snapshot(this.nachrichten) });
    this.nachrichten = s.nachrichten;
    return s.label;
  }
  wiederholen() {
    const s = this.vor.pop();
    if (!s) return '';
    this.rueck.push({ label: s.label, nachrichten: $state.snapshot(this.nachrichten) });
    this.nachrichten = s.nachrichten;
    return s.label;
  }

  /** Gelesen setzen, ohne Schnappschuss (Lesen ist kein Bearbeiten) @param {string[]} ids @param {boolean} wert */
  gelesen(ids, wert) {
    for (const id of ids) {
      const m = this.get(id);
      if (m) m.gelesen = wert;
    }
  }
  /** @param {string[]} ids @param {boolean} wert */
  markieren(ids, wert) {
    this.#merke(wert ? 'Markieren' : 'Markierung entfernen');
    for (const id of ids) {
      const m = this.get(id);
      if (m) m.markiert = wert;
    }
  }
  /**
   * Verschiebt in ein Postfach gleicher Art im eigenen Konto (art) oder in ein bestimmtes Postfach (ziel).
   * @param {string[]} ids @param {{ art?: string, ziel?: string, label: string }} wohin
   */
  verschiebe(ids, wohin) {
    this.#merke(wohin.label);
    for (const id of ids) {
      const m = this.get(id);
      if (!m) continue;
      const ziel = wohin.ziel ?? this.postfachVon(this.kontoVon(m), /** @type {string} */ (wohin.art))?.id;
      if (ziel) m.ordner = ziel;
    }
  }
  /** Endgültig löschen (nur aus dem Papierkorb; ohne Rückgängig) @param {string[]} ids */
  loesche(ids) {
    const weg = new Set(ids);
    this.nachrichten = this.nachrichten.filter((m) => !weg.has(m.id));
    this.rueck = [];
    this.vor = [];
  }
  /** Legt eine Nachricht an (Senden, Entwurf, Abruf) @param {Omit<Nachricht, 'id'> & { id?: string }} m @param {string} label */
  lege(m, label) {
    if (label) this.#merke(label);
    const neu = { ...m, id: m.id ?? neueId() };
    this.nachrichten.push(neu);
    return neu.id;
  }
  /** Entfernt eine Nachricht als Teil des vorigen Schritts (Entwurf nach dem Senden) @param {string} id */
  entferne(id) {
    this.nachrichten = this.nachrichten.filter((m) => m.id !== id);
  }
  /** Entwurf ersetzen oder neu ablegen @param {string | null} id @param {Omit<Nachricht, 'id' | 'ordner' | 'zeit'>} daten @param {string} ordner */
  sichereEntwurf(id, daten, ordner) {
    const alt = id ? this.get(id) : undefined;
    if (alt) {
      Object.assign(alt, daten, { zeit: jetzt(), ordner });
      return alt.id;
    }
    return this.lege({ ...daten, ordner, zeit: jetzt() }, '');
  }
}
