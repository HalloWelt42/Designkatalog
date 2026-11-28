// Ablage: Ordner und Dateien dieser Sitzung (eine Wahrheit für Baum, Ansichten, Vorschau und Statuszeile).
// Lesen: Kinder, Pfad, Größe, Konflikte. Ändern: neuer Ordner, umbenennen, duplizieren, kopieren, in den Papierkorb,
// Papierkorb leeren. Jede Änderung legt vorher einen Schnappschuss ab, damit Rückgängig und Wiederholen gehen.
import { ART_BY_ID, artVon } from '@designkatalog/atelier';
import { KNOTEN, jetzt } from '../data.js';

/** @typedef {import('../data.js').Knoten} Knoten */
/** @typedef {'name' | 'geaendert' | 'groesse' | 'art'} Sortierung */

const neueId = () => crypto.randomUUID();
const vergleich = new Intl.Collator('de-DE', { numeric: true, sensitivity: 'base' });

/** Art eines Knotens als Kennung der Dateiarten (Ordner, Bild, Ton ...) */
export const artVonKnoten = (/** @type {Knoten} */ k) => (k.ordner ? 'ordner' : artVon(k.name));
export const artName = (/** @type {Knoten} */ k) => ART_BY_ID[artVonKnoten(k)]?.name ?? 'Datei';
const MEHRZAHL = { Ordner: 'Ordner', Bild: 'Bilder', Video: 'Videos', Ton: 'Töne', Dokument: 'Dokumente', Tabelle: 'Tabellen', 'Präsentation': 'Präsentationen', Archiv: 'Archive', Code: 'Code-Dateien', Datei: 'Dateien' };
/** Anzahl mit Art: 1 Bild, 3 Bilder @param {number} n @param {string} name */
export const artAnzahl = (n, name) => `${n.toLocaleString('de-DE')} ${n === 1 ? name : (MEHRZAHL[/** @type {keyof typeof MEHRZAHL} */ (name)] ?? name)}`;

export class Ablage {
  /** @type {Knoten[]} */
  knoten = $state(structuredClone(KNOTEN));
  /** @type {{ label: string, knoten: Knoten[] }[]} */
  rueck = $state([]);
  /** @type {{ label: string, knoten: Knoten[] }[]} */
  vor = $state([]);

  #nachId = $derived(new Map(this.knoten.map((k) => [k.id, k])));
  #kinderVon = $derived.by(() => {
    /** @type {Map<string | null, Knoten[]>} */
    const map = new Map();
    for (const k of this.knoten) {
      const liste = map.get(k.eltern) ?? [];
      liste.push(k);
      map.set(k.eltern, liste);
    }
    return map;
  });

  /** @param {string | null | undefined} id */
  get(id) {
    return id ? this.#nachId.get(id) : undefined;
  }
  /** Orte (oberste Ebene) */
  get orte() {
    return this.#kinderVon.get(null) ?? [];
  }
  /** @param {string} id */
  kinder(id) {
    return this.#kinderVon.get(id) ?? [];
  }
  /**
   * Sortierte Kinder: Ordner zuerst, dann nach Name, Datum, Größe oder Art.
   * @param {string} id @param {Sortierung} nach @param {boolean} ab
   */
  sortiert(id, nach = 'name', ab = false) {
    return [...this.kinder(id)].sort(this.vergleicher(nach, ab));
  }
  /**
   * Ordnung zweier Knoten: Ordner zuerst (in beiden Richtungen), dann nach Name, Datum, Größe oder Art, bei Gleichstand
   * nach Name. Eine Wahrheit für Ablage, Spalten und Listenansicht.
   * @param {Sortierung} nach @param {boolean} ab
   * @returns {(a: Knoten, b: Knoten) => number}
   */
  vergleicher(nach = 'name', ab = false) {
    const dir = ab ? -1 : 1;
    const schluessel = {
      name: (a, b) => vergleich.compare(a.name, b.name),
      geaendert: (a, b) => a.geaendert.localeCompare(b.geaendert),
      groesse: (a, b) => this.groesse(a.id) - this.groesse(b.id),
      art: (a, b) => vergleich.compare(artName(a), artName(b)) || vergleich.compare(a.name, b.name),
    }[nach];
    return (a, b) => Number(b.ordner) - Number(a.ordner) || dir * schluessel(a, b) || vergleich.compare(a.name, b.name);
  }
  /** Pfad von der Wurzel bis zum Knoten @param {string} id */
  pfad(id) {
    /** @type {Knoten[]} */
    const out = [];
    let k = this.get(id);
    while (k) {
      out.unshift(k);
      k = this.get(k.eltern);
    }
    return out;
  }
  /** Pfad als Text: Persönlich/Bilder/Reise Herbst 2026 @param {string} id */
  pfadText(id) {
    return this.pfad(id)
      .map((k) => k.name)
      .join('/');
  }
  /** Ort (oberste Ebene) eines Knotens @param {string} id */
  ort(id) {
    return this.pfad(id)[0];
  }
  /** Größe, bei Ordnern die Summe aller Dateien darin @param {string} id @returns {number} */
  groesse(id) {
    const k = this.get(id);
    if (!k) return 0;
    if (!k.ordner) return k.groesse;
    return this.kinder(id).reduce((s, c) => s + this.groesse(c.id), 0);
  }
  /** Anzahl aller Dateien in einem Ordner und seinen Unterordnern @param {string} id @returns {number} */
  anzahlDateien(id) {
    return this.kinder(id).reduce((s, c) => s + (c.ordner ? this.anzahlDateien(c.id) : 1), 0);
  }
  /** Liegt ziel in quelle oder ist es quelle selbst? @param {string} ziel @param {string} quelle */
  liegtIn(ziel, quelle) {
    return this.pfad(ziel).some((k) => k.id === quelle);
  }
  /** Freier Name im Ordner: "Neuer Ordner", "Neuer Ordner 2" ... @param {string} ordner @param {string} name */
  freierName(ordner, name) {
    const belegt = new Set(this.kinder(ordner).map((k) => k.name.toLowerCase()));
    if (!belegt.has(name.toLowerCase())) return name;
    const punkt = name.lastIndexOf('.');
    const stamm = punkt > 0 ? name.slice(0, punkt) : name;
    const endung = punkt > 0 ? name.slice(punkt) : '';
    for (let n = 2; ; n++) if (!belegt.has(`${stamm} ${n}${endung}`.toLowerCase())) return `${stamm} ${n}${endung}`;
  }
  /** Gleichnamige Objekte im Ziel @param {string[]} ids @param {string} ziel */
  konflikte(ids, ziel) {
    const namen = new Map(this.kinder(ziel).map((k) => [k.name.toLowerCase(), k]));
    return ids.map((id) => this.get(id)).filter((k) => k && namen.has(k.name.toLowerCase()) && k.eltern !== ziel);
  }

  /** Schnappschuss vor einer Änderung @param {string} label */
  #merke(label) {
    this.rueck.push({ label, knoten: $state.snapshot(this.knoten) });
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
    const schritt = this.rueck.pop();
    if (!schritt) return '';
    this.vor.push({ label: schritt.label, knoten: $state.snapshot(this.knoten) });
    this.knoten = schritt.knoten;
    return schritt.label;
  }
  wiederholen() {
    const schritt = this.vor.pop();
    if (!schritt) return '';
    this.rueck.push({ label: schritt.label, knoten: $state.snapshot(this.knoten) });
    this.knoten = schritt.knoten;
    return schritt.label;
  }

  /** @param {string} eltern @returns {Knoten} */
  neuerOrdner(eltern) {
    this.#merke('Neuer Ordner');
    const k = { id: neueId(), name: this.freierName(eltern, 'Neuer Ordner'), eltern, ordner: true, groesse: 0, geaendert: jetzt() };
    this.knoten.push(k);
    return k;
  }
  /** @param {string} id @param {string} name */
  umbenennen(id, name) {
    const k = this.get(id);
    if (!k) return;
    this.#merke('Umbenennen');
    k.name = name;
    k.geaendert = jetzt();
  }
  /** Kopiert einen Knoten samt Inhalt nach ziel, neue Kennungen @param {Knoten} k @param {string} ziel @param {string} name */
  #kopiereBaum(k, ziel, name) {
    const id = neueId();
    this.knoten.push({ ...$state.snapshot(k), id, eltern: ziel, name, geaendert: k.geaendert });
    for (const c of [...this.kinder(k.id)]) this.#kopiereBaum(c, id, c.name);
    return id;
  }
  /** Entfernt einen Knoten samt Inhalt endgültig @param {string} id */
  #entferne(id) {
    const weg = new Set([id]);
    let neu = true;
    while (neu) {
      neu = false;
      for (const k of this.knoten) if (k.eltern && weg.has(k.eltern) && !weg.has(k.id)) (weg.add(k.id), (neu = true));
    }
    this.knoten = this.knoten.filter((k) => !weg.has(k.id));
  }
  /** Duplikate im selben Ordner mit Zusatz "Kopie" @param {string[]} ids @returns {string[]} neue Kennungen */
  duplizieren(ids) {
    this.#merke(ids.length > 1 ? `${ids.length} Objekte duplizieren` : 'Duplizieren');
    return ids.map((id) => {
      const k = /** @type {Knoten} */ (this.get(id));
      const punkt = k.ordner ? -1 : k.name.lastIndexOf('.');
      const name = punkt > 0 ? `${k.name.slice(0, punkt)} Kopie${k.name.slice(punkt)}` : `${k.name} Kopie`;
      return this.#kopiereBaum(k, /** @type {string} */ (k.eltern), this.freierName(/** @type {string} */ (k.eltern), name));
    });
  }
  /**
   * Kopiert nach ziel; gleichnamige Objekte im Ziel werden ersetzt (die Rückfrage stellt der Aufrufer vorher).
   * Im selben Ordner entsteht eine Kopie mit freiem Namen.
   * @param {string[]} ids @param {string} ziel @returns {string[]}
   */
  kopiere(ids, ziel) {
    this.#merke(`${ids.length === 1 ? '1 Objekt' : `${ids.length} Objekte`} kopieren`);
    return ids.map((id) => {
      const k = /** @type {Knoten} */ (this.get(id));
      const gleich = this.kinder(ziel).find((c) => c.name.toLowerCase() === k.name.toLowerCase());
      if (gleich && k.eltern === ziel) return this.#kopiereBaum(k, ziel, this.freierName(ziel, k.name));
      if (gleich) this.#entferne(gleich.id);
      return this.#kopiereBaum(k, ziel, k.name);
    });
  }
  /** Legt Objekte in den Papierkorb (wieder herstellbar mit Rückgängig) @param {string[]} ids */
  inPapierkorb(ids) {
    this.#merke(ids.length > 1 ? `${ids.length} Objekte in den Papierkorb` : 'In den Papierkorb');
    for (const id of ids) {
      const k = this.get(id);
      if (!k) continue;
      k.name = this.freierName('papierkorb', k.name);
      k.eltern = 'papierkorb';
    }
  }
  /** Leert den Papierkorb endgültig (ohne Rückgängig) */
  papierkorbLeeren() {
    for (const k of [...this.kinder('papierkorb')]) this.#entferne(k.id);
    this.rueck = [];
    this.vor = [];
  }
}
