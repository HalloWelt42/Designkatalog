// Zustand der Systemeinstellungen an einem Ort: Werte, Bereich, Verlauf der Bereiche (Zurück, Vor), Suche und die
// Liste der Änderungen dieser Sitzung mit Rücknahme. Erscheinungsbild und Schriftgröße sind die gemeinsame Darstellung
// des Katalogs (demo-kit prefs): sie wirken auf die ganze Seite und auf alle Demos.
import { prefs, setTheme, stepScale, SCALE } from '@designkatalog/demo-kit';
import { AUSWAHL, BEREICHE, VORGABEN } from '../data.js';

const THEMEN = { light: 'Hell', dark: 'Dunkel', system: 'System' };
const anAus = (v) => (v ? 'an' : 'aus');
const prozent = (v) => `${Math.round(v)} %`;
const wahl = (liste) => (v) => liste.find((o) => o.value === v)?.label ?? String(v);

/** Name, Bereich und Anzeige jedes Werts (für Änderungen und Suche) */
export const META = {
  thema: { bereich: 'darstellung', label: 'Erscheinungsbild', zeige: (v) => THEMEN[v] ?? v },
  schrift: { bereich: 'darstellung', label: 'Schriftgröße', zeige: (v) => `${Math.round(v * 100)} %` },
  bewegung: { bereich: 'darstellung', label: 'Bewegung verringern', zeige: anAus },
  transparenz: { bereich: 'darstellung', label: 'Transparenz verringern', zeige: anAus },
  rollbalken: { bereich: 'darstellung', label: 'Rollbalken zeigen', zeige: wahl(AUSWAHL.rollbalken) },
  aufloesung: { bereich: 'anzeige', label: 'Auflösung', zeige: wahl(AUSWAHL.aufloesung) },
  rate: { bereich: 'anzeige', label: 'Bildwiederholrate', zeige: wahl(AUSWAHL.rate) },
  skalierung: { bereich: 'anzeige', label: 'Skalierung', zeige: wahl(AUSWAHL.skalierung) },
  autoHelligkeit: { bereich: 'anzeige', label: 'Helligkeit automatisch', zeige: anAus },
  helligkeit: { bereich: 'anzeige', label: 'Helligkeit', zeige: prozent },
  nachtmodus: { bereich: 'anzeige', label: 'Nachtmodus', zeige: anAus },
  waerme: { bereich: 'anzeige', label: 'Farbwärme', zeige: prozent },
  zeitplan: { bereich: 'anzeige', label: 'Zeitplan', zeige: wahl(AUSWAHL.zeitplan) },
  ausgabe: { bereich: 'ton', label: 'Ausgabegerät', zeige: wahl(AUSWAHL.ausgabe) },
  lautstaerke: { bereich: 'ton', label: 'Lautstärke', zeige: prozent },
  balance: { bereich: 'ton', label: 'Balance', zeige: (v) => (v === 0 ? 'Mitte' : v < 0 ? `${-v} links` : `${v} rechts`) },
  tonStumm: { bereich: 'ton', label: 'Ton aus', zeige: anAus },
  eingang: { bereich: 'ton', label: 'Eingabegerät', zeige: wahl(AUSWAHL.eingang) },
  eingangspegel: { bereich: 'ton', label: 'Eingangspegel', zeige: prozent },
  systemklaenge: { bereich: 'ton', label: 'Systemklänge', zeige: anAus },
  warnton: { bereich: 'ton', label: 'Warnton', zeige: wahl(AUSWAHL.warnton) },
  wiederholrate: { bereich: 'tastatur', label: 'Tastenwiederholung', zeige: (v) => `Stufe ${v}` },
  verzoegerung: { bereich: 'tastatur', label: 'Verzögerung der Wiederholung', zeige: (v) => `Stufe ${v}` },
  funk: { bereich: 'netzwerk', label: 'Funknetz', zeige: anAus },
  rechnername: { bereich: 'netzwerk', label: 'Rechnername', zeige: (v) => v },
  ipModus: { bereich: 'netzwerk', label: 'Adresse beziehen', zeige: wahl(AUSWAHL.ipModus) },
  ipAdresse: { bereich: 'netzwerk', label: 'Adresse', zeige: (v) => v },
  ipMaske: { bereich: 'netzwerk', label: 'Teilnetzmaske', zeige: (v) => v },
  ipRouter: { bereich: 'netzwerk', label: 'Router', zeige: (v) => v },
  proxy: { bereich: 'netzwerk', label: 'Proxy verwenden', zeige: anAus },
  papierkorbLeeren: { bereich: 'speicher', label: 'Papierkorb selbst leeren', zeige: anAus },
  papierkorbFrist: { bereich: 'speicher', label: 'Papierkorb leeren', zeige: wahl(AUSWAHL.papierkorbFrist) },
};

/** Gesuchte Wörter, die nicht im Namen stehen */
const STICHWORTE = {
  thema: 'hell dunkel system modus farbe',
  schrift: 'größer kleiner text lesbarkeit',
  helligkeit: 'hell dunkel bildschirm',
  waerme: 'gelb blau abends',
  lautstaerke: 'laut leise',
  rechnername: 'name gerät',
};

const BEREICH_NAME = Object.fromEntries(BEREICHE.map((b) => [b.value, b.label]));

class Einstellungen {
  werte = $state({ ...VORGABEN });
  bereich = $state('darstellung');
  zurueckListe = $state(/** @type {string[]} */ ([]));
  vorListe = $state(/** @type {string[]} */ ([]));
  suche = $state('');
  /** Kennung der Zeile, zu der die Suche gesprungen ist (hervorgehoben) */
  markiert = $state('');
  /** Änderungen dieser Sitzung, neueste zuletzt */
  aenderungen = $state(/** @type {{ id: string, key: string, alt: any, neu: any }[]} */ ([]));
  /** Belegung: entfernte temporäre Dateien */
  tempEntfernt = $state(false);
  meldung = $state('');
  /** Ton der Meldung in der Statuszeile: hinweis (Kreis mit i) oder warn (Dreieck) */
  meldungTon = $state(/** @type {'hinweis' | 'warn'} */ ('hinweis'));

  bereichName = $derived(BEREICH_NAME[this.bereich] ?? '');

  /** Treffer der Suche über Namen, Bereiche und Stichworte */
  treffer = $derived.by(() => {
    const q = this.suche.trim().toLocaleLowerCase('de-DE');
    if (!q) return [];
    return Object.entries(META)
      .filter(([key, m]) => `${m.label} ${BEREICH_NAME[m.bereich]} ${STICHWORTE[key] ?? ''}`.toLocaleLowerCase('de-DE').includes(q))
      .map(([key, m]) => ({ key, label: m.label, bereich: m.bereich, bereichName: BEREICH_NAME[m.bereich], wert: m.zeige(this.wert(key)) }));
  });

  /** Aktueller Wert, auch für die gemeinsame Darstellung @param {string} key */
  wert(key) {
    if (key === 'thema') return prefs.theme;
    if (key === 'schrift') return prefs.scale;
    return this.werte[key];
  }

  /** Wert setzen und als Änderung merken; schnelle Folgen auf derselben Einstellung bleiben ein Eintrag */
  setze(key, neu) {
    const alt = this.wert(key);
    if (alt === neu) return;
    this.#schreibe(key, neu);
    const letzte = this.aenderungen.at(-1);
    if (letzte?.key === key) {
      letzte.neu = neu;
      if (letzte.alt === neu) this.aenderungen.pop();
      return;
    }
    this.aenderungen.push({ id: globalThis.crypto?.randomUUID?.() ?? `${key}-${Date.now()}`, key, alt, neu });
  }

  #schreibe(key, wert) {
    if (key === 'thema') setTheme(wert);
    else if (key === 'schrift') {
      // die gemeinsame Darstellung kennt nur Schritte: bis zum Ziel gehen
      const ziel = Math.min(SCALE.max, Math.max(SCALE.min, Math.round(wert * 10) / 10));
      for (let i = 0; i < 20 && Math.abs(prefs.scale - ziel) > 0.001; i++) stepScale(ziel > prefs.scale ? 1 : -1);
    } else this.werte[key] = wert;
  }

  /** Schrift einen Schritt größer (1), kleiner (-1) oder normal (0) @param {-1 | 0 | 1} richtung */
  schrift(richtung) {
    const ziel = richtung === 0 ? SCALE.base : prefs.scale + richtung * SCALE.step;
    this.setze('schrift', Math.round(Math.min(SCALE.max, Math.max(SCALE.min, ziel)) * 10) / 10);
  }

  /** Meldung für die Statuszeile @param {string} text @param {'hinweis' | 'warn'} [ton] */
  melde(text, ton = 'hinweis') {
    this.meldung = text;
    this.meldungTon = ton;
  }

  /** Eine Änderung zurücknehmen @param {string} id */
  zuruecknehmen(id) {
    const i = this.aenderungen.findIndex((a) => a.id === id);
    if (i === -1) return;
    const [a] = this.aenderungen.splice(i, 1);
    this.#schreibe(a.key, a.alt);
    this.melde(`${META[a.key].label} wieder ${META[a.key].zeige(a.alt)}.`);
  }
  letzteZuruecknehmen() {
    const a = this.aenderungen.at(-1);
    if (a) this.zuruecknehmen(a.id);
  }
  alleZuruecknehmen() {
    const n = this.aenderungen.length;
    for (const a of [...this.aenderungen].reverse()) this.#schreibe(a.key, a.alt);
    this.aenderungen = [];
    this.melde(`${n} ${n === 1 ? 'Änderung' : 'Änderungen'} zurückgenommen.`);
  }

  /** Bereich wechseln (mit Verlauf für Zurück und Vor) @param {string} b @param {{ verlauf?: boolean }} [opt] */
  geheZu(b, { verlauf = true } = {}) {
    if (!BEREICH_NAME[b] || b === this.bereich) return;
    if (verlauf) {
      this.zurueckListe.push(this.bereich);
      this.vorListe = [];
    }
    this.bereich = b;
    this.markiert = '';
  }
  zurueck() {
    const b = this.zurueckListe.pop();
    if (!b) return;
    this.vorListe.push(this.bereich);
    this.bereich = b;
    this.markiert = '';
  }
  vor() {
    const b = this.vorListe.pop();
    if (!b) return;
    this.zurueckListe.push(this.bereich);
    this.bereich = b;
    this.markiert = '';
  }

  /** Aus der Suche zu einer Einstellung springen @param {string} key */
  zeige(key) {
    this.geheZu(META[key].bereich);
    this.suche = '';
    this.markiert = key;
  }
}

export const einstellungen = new Einstellungen();
