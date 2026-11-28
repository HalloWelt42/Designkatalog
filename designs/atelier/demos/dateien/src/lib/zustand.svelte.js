// Zustand der Dateiverwaltung: Ansicht, Ordner, Auswahl, Suche, Sortierung, Reiter, Tafeln, Zwischenablage,
// Kopiervorgang, Rückfragen, Dialoge und Meldungen. Die Ablage (Ordner und Dateien) liegt in Ablage; die Adresse
// (Ansicht und Ordner) in router. Ein Ort für jede Sache: Ansicht und Ordner kommen nur aus der Adresse.
import { Ablage } from './ablage.svelte.js';
import { href, navigate } from './router.svelte.js';
import { START_ORDNER, START_REITER, START_WAHL, groesseText } from '../data.js';

/** @typedef {'symbole' | 'liste' | 'spalten'} Ansicht */
/** @typedef {{ id: string, tone?: 'gut' | 'gefahr' | 'warn' | 'flieder' | 'info', title: string, text?: string, rueckgaengig?: boolean }} Meldung */
/** @typedef {{ id: string, label: string, ziel: string, ids: string[], gesamt: number, fertig: number }} Lauf */
/**
 * @typedef {{ art: 'ersetzen', ids: string[], ziel: string, konflikte: import('../data.js').Knoten[] }
 *   | { art: 'papierkorb', ids: string[] } | { art: 'leeren' }} Rueckfrage
 */

export const ANSICHTEN = /** @type {const} */ (['symbole', 'liste', 'spalten']);
/** Kachelgrößen der Symbolansicht in px: Stufe, kleinste, größte und Vorgabe */
export const KACHEL = { stufe: 16, min: 72, max: 152, vorgabe: 120 };
export const ANSICHT_NAMEN = { symbole: 'Symbole', liste: 'Liste', spalten: 'Spalten' };
const uid = () => crypto.randomUUID();

/** Anzahl mit Wort: 1 Objekt, 3 Objekte */
export const objekte = (n) => (n === 1 ? '1 Objekt' : `${n.toLocaleString('de-DE')} Objekte`);

export class Dateiverwaltung {
  ablage = new Ablage();

  /** @type {Ansicht} */
  ansicht = $state('symbole');
  ordner = $state(START_ORDNER);
  /** @type {string[]} */
  auswahl = $state([...START_WAHL]);
  suche = $state('');
  /** @type {{ nach: import('./ablage.svelte.js').Sortierung, ab: boolean }} */
  sortierung = $state({ nach: 'name', ab: false });

  reiter = $state(START_REITER.map((ordner) => ({ id: uid(), ordner })));
  aktiverReiter = $state('');

  zeigeOrte = $state(true);
  zeigeVorschau = $state(true);
  /** Kachelbreite der Symbolansicht in px bei Schrift 100 % (atelier/icon-view size) */
  kachel = $state(KACHEL.vorgabe);
  /** Breite der Tafel Orte in rem bei Schrift 100 % */
  orteBreite = $state(15);

  /** @type {string[]} */
  zwischenablage = $state([]);
  /** @type {Lauf | null} */
  lauf = $state(null);
  /** @type {{ id: string, label: string, zeit: string, ok: boolean }[]} */
  vorgaenge = $state([]);

  /** @type {Rueckfrage | null} */
  rueckfrage = $state(null);
  /** @type {'umbenennen' | 'schnellansicht' | 'kuerzel' | 'ueber' | null} */
  dialog = $state(null);
  /** @type {Meldung[]} */
  meldungen = $state([]);
  /** Grund einer Sperre, 6 s in der Statuszeile */
  hinweis = $state('');
  /** @type {'offen' | 'minimiert' | 'geschlossen'} */
  fenster = $state('offen');
  maximiert = $state(true);

  constructor() {
    this.aktiverReiter = this.reiter[0].id;
  }

  // ---------- Lesen ----------
  get ordnerKnoten() {
    return this.ablage.get(this.ordner);
  }
  /** Inhalt des Ordners, sortiert und nach der Suche gefiltert */
  inhalt = $derived.by(() => {
    const alle = this.ablage.sortiert(this.ordner, this.sortierung.nach, this.sortierung.ab);
    const q = this.suche.trim().toLocaleLowerCase('de-DE');
    return q ? alle.filter((k) => k.name.toLocaleLowerCase('de-DE').includes(q)) : alle;
  });
  /** Gewählte Knoten in Anzeigereihenfolge */
  gewaehlt = $derived(this.auswahl.map((id) => this.ablage.get(id)).filter((k) => !!k));
  get gewaehltGroesse() {
    return this.gewaehlt.reduce((s, k) => s + this.ablage.groesse(k.id), 0);
  }
  get imPapierkorb() {
    return this.ablage.liegtIn(this.ordner, 'papierkorb');
  }

  // ---------- Adresse ----------
  /** Adresse einer Ansicht; die Startansicht (Reise, Symbole) bleibt ohne Parameter @param {Ansicht} ansicht @param {string} ordner @param {string} [wahl] */
  adresse(ansicht, ordner, wahl) {
    if (ansicht === 'symbole' && ordner === START_ORDNER && !wahl) return href();
    return href({ seite: ansicht, id: ordner, wahl });
  }
  /** Übernimmt Ansicht und Ordner aus der Adresse @param {{ page: string, id: string, query: Record<string, string> }} route */
  zeige(route) {
    this.ansicht = ANSICHTEN.includes(/** @type {Ansicht} */ (route.page)) ? /** @type {Ansicht} */ (route.page) : 'symbole';
    const ziel = this.ablage.get(route.id)?.ordner ? route.id : START_ORDNER;
    const wahl = route.query.wahl && this.ablage.get(route.query.wahl)?.eltern === ziel ? [route.query.wahl] : null;
    if (ziel !== this.ordner || wahl) {
      this.ordner = ziel;
      this.suche = '';
      this.auswahl = wahl ?? (route.page === 'start' ? [...START_WAHL] : []);
    }
    // Zeigt schon ein Reiter diesen Ordner, wird er aktiv; sonst wechselt der aktive Reiter den Ordner
    const vorhanden = this.reiter.find((r) => r.ordner === ziel);
    const tab = this.reiter.find((r) => r.id === this.aktiverReiter);
    if (vorhanden) this.aktiverReiter = vorhanden.id;
    else if (tab) tab.ordner = ziel;
  }
  /** @param {string} id */
  oeffneOrdner(id) {
    if (!this.ablage.get(id)?.ordner) return;
    navigate(this.adresse(this.ansicht, id));
  }
  /** @param {Ansicht} ansicht */
  setzeAnsicht(ansicht) {
    navigate(this.adresse(ansicht, this.ordner));
  }
  /** Öffnet einen Ordner oder zeigt eine Datei in der Schnellansicht @param {string} id */
  oeffne(id) {
    const k = this.ablage.get(id);
    if (!k) return;
    if (k.ordner) this.oeffneOrdner(id);
    else {
      this.auswahl = [id];
      this.dialog = 'schnellansicht';
    }
  }
  /** Spaltenansicht: der gewählte Pfad bestimmt Ordner und Auswahl @param {string[]} pfad */
  setzeSpaltenPfad(pfad) {
    const letzte = this.ablage.get(pfad.at(-1));
    if (!letzte) return;
    if (letzte.ordner) {
      if (letzte.id !== this.ordner) navigate(this.adresse('spalten', letzte.id));
      this.auswahl = [];
    } else {
      if (letzte.eltern && letzte.eltern !== this.ordner) navigate(this.adresse('spalten', letzte.eltern, letzte.id));
      this.auswahl = [letzte.id];
    }
  }
  /**
   * Mehrfachauswahl der Spaltenansicht (Befehlstaste, Umschalt, Befehlstaste-A in einer Spalte): die Objekte liegen
   * in einem Ordner; der wird der offene Ordner, ohne neuen Schritt im Verlauf. Einzelwahl läuft über den Pfad.
   * @param {string[]} ids
   */
  setzeSpaltenWahl(ids) {
    if (ids.length < 2) return;
    const eltern = this.ablage.get(ids[0])?.eltern;
    if (!eltern || !ids.every((id) => this.ablage.get(id)?.eltern === eltern)) return;
    if (eltern !== this.ordner) {
      navigate(this.adresse('spalten', eltern), { replace: true });
      this.ordner = eltern;
      this.suche = '';
    }
    this.auswahl = ids;
  }
  get spaltenPfad() {
    const pfad = this.ablage.pfad(this.ordner).map((k) => k.id);
    const mehrere = this.auswahl.filter((id) => this.ablage.get(id)?.eltern === this.ordner);
    if (mehrere.length > 1) return [...pfad, /** @type {string} */ (mehrere.at(-1))];
    const datei = this.gewaehlt.find((k) => !k.ordner && k.eltern === this.ordner);
    return datei ? [...pfad, datei.id] : pfad;
  }

  // ---------- Reiter ----------
  /** @param {string} id */
  waehleReiter(id) {
    const tab = this.reiter.find((r) => r.id === id);
    if (!tab) return;
    this.aktiverReiter = id;
    navigate(this.adresse(this.ansicht, tab.ordner));
  }
  neuerReiter() {
    const tab = { id: uid(), ordner: this.ordner };
    this.reiter.push(tab);
    this.aktiverReiter = tab.id;
  }
  /** @param {string} id */
  schliesseReiter(id) {
    if (this.reiter.length < 2) return;
    const i = this.reiter.findIndex((r) => r.id === id);
    this.reiter.splice(i, 1);
    if (id === this.aktiverReiter) this.waehleReiter(this.reiter[Math.max(0, i - 1)].id);
  }

  // ---------- Meldungen ----------
  /** @param {Omit<Meldung, 'id'>} m */
  melde(m) {
    this.meldungen.push({ id: uid(), ...m });
  }
  /** @param {string} id */
  verwerfe(id) {
    this.meldungen = this.meldungen.filter((m) => m.id !== id);
  }

  // ---------- Bearbeiten ----------
  neuerOrdner() {
    const k = this.ablage.neuerOrdner(this.ordner);
    this.suche = '';
    this.auswahl = [k.id];
    this.dialog = 'umbenennen';
  }
  /** @param {string} name */
  umbenennen(name) {
    const k = this.gewaehlt[0];
    if (k) this.ablage.umbenennen(k.id, name);
    this.dialog = null;
  }
  /** Fehler des neuen Namens oder leer @param {string} name */
  namensFehler(name) {
    const k = this.gewaehlt[0];
    const n = name.trim();
    if (!n) return 'Der Name darf nicht leer sein.';
    if (/[/\\:]/.test(n)) return 'Schrägstrich, Rückstrich und Doppelpunkt gehen nicht in Namen.';
    if (k && this.ablage.kinder(/** @type {string} */ (k.eltern)).some((c) => c.id !== k.id && c.name.toLowerCase() === n.toLowerCase()))
      return 'Diesen Namen gibt es in diesem Ordner schon.';
    return '';
  }
  duplizieren() {
    this.auswahl = this.ablage.duplizieren(this.auswahl);
    this.melde({ tone: 'gut', title: `${objekte(this.auswahl.length)} dupliziert`, text: 'Die Kopien liegen im selben Ordner.', rueckgaengig: true });
  }
  kopieren() {
    this.zwischenablage = [...this.auswahl];
    this.melde({ tone: 'info', title: `${objekte(this.auswahl.length)} in der Zwischenablage`, text: 'Mit Einfügen in einem anderen Ordner ablegen.' });
  }
  einfuegen() {
    this.kopiereNach(this.ordner, this.zwischenablage);
  }
  /** Prüft Ziel und Konflikte, fragt beim Ersetzen nach und startet den Kopiervorgang @param {string} ziel @param {string[]} [ids] */
  kopiereNach(ziel, ids = this.auswahl) {
    const konflikte = this.ablage.konflikte(ids, ziel);
    if (konflikte.length) this.rueckfrage = { art: 'ersetzen', ids, ziel, konflikte };
    else this.starteLauf(ids, ziel);
  }
  /** Grund, warum nach ziel nicht kopiert werden kann, oder true @param {string} ziel @param {string[]} [ids] */
  kopierbar(ziel, ids = this.auswahl) {
    if (this.lauf) return 'Es läuft schon ein Kopiervorgang';
    if (!ids.length) return 'Erst Objekte wählen';
    if (ids.some((id) => this.ablage.liegtIn(ziel, id))) return 'Ein Ordner geht nicht in sich selbst';
    if (ids.some((id) => this.ablage.liegtIn(id, 'papierkorb'))) return 'Aus dem Papierkorb erst wiederherstellen';
    return true;
  }
  /** @param {string[]} ids @param {string} ziel */
  starteLauf(ids, ziel) {
    const gesamt = ids.reduce((s, id) => s + this.ablage.groesse(id), 0);
    this.lauf = { id: uid(), label: `${objekte(ids.length)} nach ${this.ablage.get(ziel)?.name}`, ziel, ids: [...ids], gesamt: Math.max(gesamt, 1), fertig: 0 };
  }
  /** Ein Schritt des Kopiervorgangs (Zeitgeber in der Statuszeile); am Ende liegen die Kopien im Ziel */
  schritt() {
    const l = this.lauf;
    if (!l) return;
    l.fertig = Math.min(l.gesamt, l.fertig + Math.max(l.gesamt / 42, 1));
    if (l.fertig < l.gesamt) return;
    this.ablage.kopiere(l.ids, l.ziel);
    this.lauf = null;
    this.vorgaenge.unshift({ id: l.id, label: l.label, zeit: new Date().toTimeString().slice(0, 5), ok: true });
    this.melde({ tone: 'gut', title: `${l.label} kopiert`, text: `${groesseText(l.gesamt)} liegen jetzt in ${this.ablage.pfadText(l.ziel)}.`, rueckgaengig: true });
  }
  abbrechen() {
    const l = this.lauf;
    if (!l) return;
    this.lauf = null;
    this.vorgaenge.unshift({ id: l.id, label: l.label, zeit: new Date().toTimeString().slice(0, 5), ok: false });
    this.melde({ tone: 'warn', title: 'Kopieren abgebrochen', text: 'Im Ziel hat sich nichts geändert.' });
  }
  /** Fragt mit Folgenvorschau nach, bevor Objekte in den Papierkorb gehen */
  inPapierkorb() {
    this.rueckfrage = { art: 'papierkorb', ids: [...this.auswahl] };
  }
  papierkorbLeeren() {
    this.rueckfrage = { art: 'leeren' };
  }
  /** Bestätigte Rückfrage ausführen */
  bestaetige() {
    const r = this.rueckfrage;
    this.rueckfrage = null;
    if (!r) return;
    if (r.art === 'ersetzen') this.starteLauf(r.ids, r.ziel);
    else if (r.art === 'papierkorb') {
      this.ablage.inPapierkorb(r.ids);
      this.auswahl = [];
      this.melde({ tone: 'gut', title: `${objekte(r.ids.length)} im Papierkorb`, text: r.ids.length === 1 ? 'Mit Rückgängig holst du es zurück.' : 'Mit Rückgängig holst du sie zurück.', rueckgaengig: true });
    } else {
      const n = this.ablage.kinder('papierkorb').length;
      this.ablage.papierkorbLeeren();
      if (this.imPapierkorb) this.auswahl = [];
      this.melde({ tone: 'gut', title: 'Papierkorb geleert', text: `${objekte(n)} endgültig entfernt.` });
    }
  }
  rueckgaengig() {
    const label = this.ablage.rueckgaengig();
    this.auswahl = this.auswahl.filter((id) => this.ablage.get(id));
    if (!this.ablage.get(this.ordner)) navigate(this.adresse(this.ansicht, START_ORDNER));
    if (label) this.melde({ tone: 'info', title: `Rückgängig: ${label}` });
  }
  wiederholen() {
    const label = this.ablage.wiederholen();
    this.auswahl = this.auswahl.filter((id) => this.ablage.get(id));
    if (label) this.melde({ tone: 'info', title: `Wiederholt: ${label}` });
  }
  /** Suche setzen; gewählte Objekte, die die Suche ausblendet, fallen aus der Auswahl @param {string} text */
  setzeSuche(text) {
    this.suche = text;
    const sichtbar = new Set(this.inhalt.map((k) => k.id));
    this.auswahl = this.auswahl.filter((id) => sichtbar.has(id));
  }
  alles() {
    this.auswahl = this.inhalt.map((k) => k.id);
  }
}
