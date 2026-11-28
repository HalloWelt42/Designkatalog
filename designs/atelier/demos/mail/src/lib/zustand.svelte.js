// Zustand der Mail: Postfach, Auswahl, Suche, Filter, Reihenfolge, Tafeln, Verfassen, Abruf, Rückfragen, Dialoge
// und Meldungen. Die Nachrichten liegen in Post, das Postfach kommt aus der Adresse (router).
import { Post } from './post.svelte.js';
import { href, navigate } from './router.svelte.js';
import { START_POSTFACH, START_NACHRICHT, NEUE, ICH, jetzt, zeitLang, kontaktText, leseAdressen } from '../data.js';

/** @typedef {import('../data.js').Nachricht} Nachricht */
/** @typedef {'alle' | 'ungelesen' | 'markiert' | 'anhang'} Filter */
/**
 * @typedef {{ entwurf: string | null, art: 'neu' | 'antwort' | 'weiter', konto: string, an: string, kopie: string,
 *   betreff: string, text: string, anhaenge: import('../data.js').Anhang[], dateien: File[] }} Entwurf
 * @typedef {{ id: string, tone?: 'gut' | 'gefahr' | 'warn' | 'flieder' | 'info', title: string, text?: string,
 *   aktion?: 'rueckgaengig' | 'wiederherstellen' }} Meldung
 */

const uid = () => crypto.randomUUID();
export const FILTER_NAMEN = { alle: 'Alle', ungelesen: 'Ungelesen', markiert: 'Markiert', anhang: 'Mit Anhang' };

/** Anzahl mit Wort: 1 Nachricht, 3 Nachrichten */
export const nachrichten = (n) => (n === 1 ? '1 Nachricht' : `${n.toLocaleString('de-DE')} Nachrichten`);
/** Erste Zeile des Texts ohne Anrede, für die Vorschau in der Liste @param {string} text */
export const vorschau = (text) =>
  text
    .split('\n')
    .map((z) => z.trim())
    .filter((z) => z && !/^(hallo|hi|liebe|lieber|guten tag|sehr geehrte|moin)\b/i.test(z))
    .join(' ')
    .slice(0, 140);

export class Mail {
  post = new Post();

  postfach = $state(START_POSTFACH);
  /** @type {string[]} */
  auswahl = $state([START_NACHRICHT]);
  suche = $state('');
  /** @type {Filter} */
  filter = $state('alle');
  neuesteZuerst = $state(true);

  zeigePostfaecher = $state(true);
  zeigeLesen = $state(true);
  /** Breiten in rem bei Schrift 100 % */
  postBreite = $state(14);
  listeBreite = $state(25);

  /** @type {Entwurf | null} */
  verfassen = $state(null);
  /** @type {Entwurf | null} */
  verworfen = $state(null);
  /** @type {{ art: 'loeschen', ids: string[] } | { art: 'leeren', konto: string } | null} */
  rueckfrage = $state(null);
  /** @type {'kuerzel' | 'ueber' | null} */
  dialog = $state(null);
  /** @type {Meldung[]} */
  meldungen = $state([]);
  hinweis = $state('');
  /** @type {'offen' | 'minimiert' | 'geschlossen'} */
  fenster = $state('offen');
  maximiert = $state(true);

  /** laufender Abruf und Zeit des letzten */
  abruf = $state(false);
  zuletzt = $state('10:45');
  neue = $state(structuredClone(NEUE));

  // ---------- Lesen ----------
  ordner = $derived(this.post.postfach(this.postfach));
  /** Nachrichten des Postfachs nach Suche und Filter, neueste zuerst (oder älteste) */
  liste = $derived.by(() => {
    const q = this.suche.trim().toLocaleLowerCase('de-DE');
    const passt = (/** @type {Nachricht} */ m) =>
      !q || [m.von.name, m.von.adresse, m.betreff, m.text, ...m.an.map((a) => a.name)].some((t) => t.toLocaleLowerCase('de-DE').includes(q));
    const filter = {
      alle: () => true,
      ungelesen: (/** @type {Nachricht} */ m) => !m.gelesen,
      markiert: (/** @type {Nachricht} */ m) => m.markiert,
      anhang: (/** @type {Nachricht} */ m) => m.anhaenge.length > 0,
    }[this.filter];
    const dir = this.neuesteZuerst ? -1 : 1;
    return this.post
      .in(this.postfach)
      .filter((m) => passt(m) && filter(m))
      .sort((a, b) => dir * a.zeit.localeCompare(b.zeit));
  });
  gewaehlt = $derived(this.auswahl.map((id) => this.post.get(id)).filter((m) => !!m));
  /** Zeigt das Postfach Empfänger statt Absender (Gesendet, Entwürfe)? */
  zeigtEmpfaenger = $derived(['gesendet', 'entwuerfe'].includes(this.ordner?.art ?? ''));
  imPapierkorb = $derived(this.ordner?.art === 'papierkorb');

  // ---------- Adresse ----------
  /** @param {string} id */
  adresse(id) {
    return id === START_POSTFACH ? href() : href({ seite: 'postfach', id });
  }
  /** Übernimmt Postfach, Nachricht oder Verfassen aus der Adresse @param {{ page: string, id: string }} route */
  zeige(route) {
    if (route.page === 'nachricht' && this.post.get(route.id)) {
      const m = /** @type {Nachricht} */ (this.post.get(route.id));
      this.postfach = m.ordner;
      this.auswahl = [m.id];
      return;
    }
    if (route.page === 'verfassen' && !this.verfassen) this.neu();
    const ziel = route.page === 'postfach' && this.post.postfach(route.id) ? route.id : START_POSTFACH;
    if (ziel === this.postfach && route.page !== 'start') return;
    this.postfach = ziel;
    this.suche = '';
    this.filter = 'alle';
    this.auswahl = ziel === START_POSTFACH && route.page === 'start' ? [START_NACHRICHT] : this.liste[0] ? [this.liste[0].id] : [];
  }
  /** @param {string} id */
  oeffnePostfach(id) {
    navigate(this.adresse(id));
  }
  /** Suche setzen; gewählte Nachrichten, die nicht mehr passen, fallen aus der Auswahl @param {string} text */
  setzeSuche(text) {
    this.suche = text;
    this.#auswahlBereinigen();
  }
  /** @param {Filter} f */
  setzeFilter(f) {
    this.filter = f;
    this.#auswahlBereinigen();
  }
  #auswahlBereinigen() {
    const sichtbar = new Set(this.liste.map((m) => m.id));
    this.auswahl = this.auswahl.filter((id) => sichtbar.has(id));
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

  // ---------- Verfassen ----------
  /** Konto, in dem gerade gearbeitet wird (Postfach oder erste Auswahl) */
  get konto() {
    return this.ordner?.konto ?? (this.gewaehlt[0] ? this.post.kontoVon(this.gewaehlt[0]) : 'privat');
  }
  /** @param {Partial<Entwurf>} [daten] */
  neu(daten = {}) {
    this.verfassen = { entwurf: null, art: 'neu', konto: this.konto, an: '', kopie: '', betreff: '', text: '', anhaenge: [], dateien: [], ...daten };
  }
  /** @param {boolean} alle */
  antworten(alle) {
    const m = this.gewaehlt[0];
    if (!m) return;
    const konto = this.post.kontoVon(m);
    const eigene = this.post.konten.find((k) => k.id === konto)?.adresse ?? ICH.adresse;
    const weitere = alle ? [...m.an, ...m.kopie].filter((k) => k.adresse !== eigene && k.adresse !== m.von.adresse) : [];
    this.neu({
      art: 'antwort',
      konto,
      an: kontaktText(m.von),
      kopie: weitere.map(kontaktText).join(', '),
      betreff: /^(AW|Re):/i.test(m.betreff) ? m.betreff : `AW: ${m.betreff}`,
      text: `\n\nAm ${zeitLang(m.zeit)} schrieb ${m.von.name}:\n${m.text
        .split('\n')
        .map((z) => `> ${z}`)
        .join('\n')}`,
    });
    this.post.gelesen([m.id], true);
  }
  weiterleiten() {
    const m = this.gewaehlt[0];
    if (!m) return;
    this.neu({
      art: 'weiter',
      konto: this.post.kontoVon(m),
      betreff: /^WG:/i.test(m.betreff) ? m.betreff : `WG: ${m.betreff}`,
      text: `\n\n---- Weitergeleitete Nachricht ----\nVon: ${kontaktText(m.von)}\nDatum: ${zeitLang(m.zeit)}\nBetreff: ${m.betreff}\n\n${m.text}`,
      anhaenge: structuredClone($state.snapshot(m.anhaenge)),
    });
  }
  /** Entwurf aus dem Postfach Entwürfe weiter bearbeiten @param {string} id */
  bearbeiteEntwurf(id) {
    const m = this.post.get(id);
    if (!m) return;
    this.verfassen = {
      entwurf: m.id,
      art: 'neu',
      konto: this.post.kontoVon(m),
      an: m.an.map(kontaktText).join(', '),
      kopie: m.kopie.map(kontaktText).join(', '),
      betreff: m.betreff,
      text: m.text,
      anhaenge: structuredClone($state.snapshot(m.anhaenge)),
      dateien: [],
    };
  }
  /** Fehler der Empfänger oder leer @param {Entwurf} e */
  empfaengerFehler(e) {
    if (!e.an.trim()) return 'Mindestens einen Empfänger eintragen';
    const an = leseAdressen(e.an);
    if (an.falsch.length) return `Keine gültige Adresse: ${an.falsch[0]}`;
    const kopie = leseAdressen(e.kopie);
    if (kopie.falsch.length) return `Keine gültige Adresse in Kopie: ${kopie.falsch[0]}`;
    return '';
  }
  /** @param {Entwurf} e */
  #daten(e) {
    const konto = this.post.konten.find((k) => k.id === e.konto);
    return {
      von: { name: konto?.inhaber ?? ICH.name, adresse: konto?.adresse ?? ICH.adresse },
      an: leseAdressen(e.an).gut,
      kopie: leseAdressen(e.kopie).gut,
      betreff: e.betreff.trim() || '(ohne Betreff)',
      text: e.text,
      gelesen: true,
      markiert: false,
      anhaenge: [...e.anhaenge, ...e.dateien.map((f) => ({ id: uid(), name: f.name, groesse: f.size }))],
    };
  }
  senden() {
    const e = this.verfassen;
    if (!e || this.empfaengerFehler(e)) return;
    const gesendet = this.post.postfachVon(e.konto, 'gesendet')?.id ?? 'privat-gesendet';
    this.post.lege({ ...this.#daten(e), ordner: gesendet, zeit: jetzt() }, 'Senden');
    if (e.entwurf) this.post.entferne(e.entwurf);
    this.verfassen = null;
    const an = leseAdressen(e.an).gut;
    this.melde({ tone: 'gut', title: 'Gesendet', text: `An ${an.map((k) => k.name).join(', ')}. Die Nachricht liegt in Gesendet.` });
  }
  /** Schließen ohne Senden: mit Inhalt als Entwurf sichern */
  schliesseVerfassen() {
    const e = this.verfassen;
    if (!e) return;
    this.verfassen = null;
    if (!e.an.trim() && !e.betreff.trim() && !e.text.trim()) return;
    this.post.sichereEntwurf(e.entwurf, this.#daten(e), this.post.postfachVon(e.konto, 'entwuerfe')?.id ?? 'privat-entwuerfe');
    this.melde({ tone: 'info', title: 'Als Entwurf gesichert', text: 'Unter Entwürfe kannst du weiterschreiben.' });
  }
  /** Verwerfen; die Meldung bietet Wiederherstellen an */
  verwirf() {
    const e = this.verfassen;
    if (!e) return;
    this.verworfen = $state.snapshot(e);
    this.verfassen = null;
    // Ein schon gesicherter Entwurf geht in den Papierkorb; Wiederherstellen legt ihn beim Sichern zurück
    if (e.entwurf) this.post.verschiebe([e.entwurf], { art: 'papierkorb', label: 'Entwurf verwerfen' });
    this.melde({
      tone: 'warn',
      title: e.entwurf ? 'Entwurf verworfen' : 'Nachricht verworfen',
      text: e.entwurf ? 'Der Entwurf liegt im Papierkorb. Mit Wiederherstellen geht es weiter.' : 'Mit Wiederherstellen geht es weiter, wo du aufgehört hast.',
      aktion: 'wiederherstellen',
    });
  }
  wiederherstellen() {
    if (this.verworfen) this.verfassen = this.verworfen;
    this.verworfen = null;
  }

  // ---------- Bearbeiten ----------
  /** In den Papierkorb, im Papierkorb mit Rückfrage endgültig */
  loeschen() {
    const ids = [...this.auswahl];
    if (!ids.length) return;
    if (this.imPapierkorb) {
      this.rueckfrage = { art: 'loeschen', ids };
      return;
    }
    const naechste = this.#naechste(ids);
    this.post.verschiebe(ids, { art: 'papierkorb', label: ids.length > 1 ? `${nachrichten(ids.length)} löschen` : 'Löschen' });
    this.auswahl = naechste;
    this.melde({ tone: 'gut', title: `${nachrichten(ids.length)} im Papierkorb`, aktion: 'rueckgaengig' });
  }
  /** Nach dem Entfernen die nächste Nachricht wählen @param {string[]} ids */
  #naechste(ids) {
    const liste = this.liste;
    const letzte = Math.max(...ids.map((id) => liste.findIndex((m) => m.id === id)));
    const rest = liste.filter((m) => !ids.includes(m.id));
    const nach = liste.slice(letzte + 1).find((m) => !ids.includes(m.id)) ?? rest.at(-1);
    return nach ? [nach.id] : [];
  }
  /** @param {string} art @param {string} label @param {string} [ziel] */
  verschiebe(art, label, ziel) {
    const ids = [...this.auswahl];
    const naechste = this.#naechste(ids);
    this.post.verschiebe(ids, ziel ? { ziel, label } : { art, label });
    this.auswahl = naechste;
    this.melde({ tone: 'gut', title: `${nachrichten(ids.length)}: ${label}`, aktion: 'rueckgaengig' });
  }
  markieren() {
    const an = !this.gewaehlt.every((m) => m.markiert);
    this.post.markieren(this.auswahl, an);
  }
  gelesenUmschalten() {
    const an = !this.gewaehlt.every((m) => m.gelesen);
    this.post.gelesen(this.auswahl, an);
  }
  alleGelesen() {
    this.post.gelesen(
      this.post.in(this.postfach).map((m) => m.id),
      true,
    );
  }
  /** @param {string} konto */
  papierkorbLeeren(konto) {
    this.rueckfrage = { art: 'leeren', konto };
  }
  bestaetige() {
    const r = this.rueckfrage;
    this.rueckfrage = null;
    if (!r) return;
    const ids = r.art === 'loeschen' ? r.ids : this.post.in(this.post.postfachVon(r.konto, 'papierkorb')?.id ?? '').map((m) => m.id);
    this.post.loesche(ids);
    this.auswahl = this.auswahl.filter((id) => this.post.get(id));
    this.melde({ tone: 'gut', title: `${nachrichten(ids.length)} endgültig gelöscht` });
  }
  rueckgaengig() {
    const label = this.post.rueckgaengig();
    if (label) this.melde({ tone: 'info', title: `Rückgängig: ${label}` });
  }
  wiederholen() {
    const label = this.post.wiederholen();
    if (label) this.melde({ tone: 'info', title: `Wiederholt: ${label}` });
  }
  alles() {
    this.auswahl = this.liste.map((m) => m.id);
  }

  // ---------- Abrufen ----------
  abrufen() {
    if (!this.abruf) this.abruf = true;
  }
  /** Ende des Abrufs (Zeitgeber in der Statuszeile): je Abruf eine neue Nachricht, solange welche warten */
  abrufEnde() {
    this.abruf = false;
    this.zuletzt = jetzt().slice(11);
    const m = this.neue.shift();
    if (!m) {
      this.melde({ tone: 'info', title: 'Keine neuen Nachrichten', text: `Beide Konten abgerufen um ${this.zuletzt}.` });
      return;
    }
    this.post.lege({ ...m, zeit: jetzt() }, '');
    this.melde({ tone: 'gut', title: '1 neue Nachricht', text: `Von ${m.von.name}: ${m.betreff}` });
  }
}
