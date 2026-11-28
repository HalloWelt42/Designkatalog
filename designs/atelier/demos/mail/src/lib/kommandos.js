// Befehle der Mail und ihre Menüs. Jeder Befehl sagt, ob er gerade geht, und nennt sonst den Grund.
import { darstellungsBefehle, DARSTELLUNG } from './darstellung.svelte.js';
import { FILTER_NAMEN } from './zustand.svelte.js';
import { POSTFAECHER } from '../data.js';

/** @typedef {import('./befehle.js').Befehl} Befehl */

/** Postfächer, in die man Nachrichten von Hand legen kann (je Konto) */
export const ZIELE = POSTFAECHER.filter((p) => p.konto && !['entwuerfe', 'gesendet'].includes(p.art));

/** @param {import('./zustand.svelte.js').Mail} z @returns {Map<string, Befehl>} */
export function befehleFuer(z) {
  const p = z.post;
  const wahl = () => (z.auswahl.length ? true : 'Erst eine Nachricht wählen');
  const einzeln = () => (z.auswahl.length === 1 ? true : z.auswahl.length ? 'Nur eine Nachricht zugleich' : 'Erst eine Nachricht wählen');
  const keinEntwurf = () => (z.gewaehlt.some((m) => p.postfach(m.ordner)?.art === 'entwuerfe') ? 'Entwürfe erst fertig schreiben' : true);
  const und = (...pruefe) => () => {
    for (const f of pruefe) {
      const r = f();
      if (r !== true) return r;
    }
    return true;
  };
  /** Liegt die Auswahl schon in einem Postfach dieser Art? @param {string} art */
  const nichtSchon = (art) => () => (z.gewaehlt.length && z.gewaehlt.every((m) => p.postfach(m.ordner)?.art === art) ? 'Liegt schon dort' : true);
  const gehe = (id, shortcut) => {
    const pf = /** @type {import('../data.js').Postfach} */ (p.postfach(id));
    const konto = p.konten.find((k) => k.id === pf.konto)?.name;
    return {
      id: `gehe-${id}`,
      label: konto ? `${pf.name} (${konto})` : pf.name,
      icon: pf.icon,
      iconVariant: pf.iconVariant,
      shortcut,
      bereit: () => (z.postfach === id ? 'Dieses Postfach ist schon offen' : true),
      run: () => z.oeffnePostfach(id),
    };
  };
  const papierkorbVoll = (konto) => () => (p.in(`${konto}-papierkorb`).length ? true : 'Der Papierkorb ist leer');

  /** @type {Befehl[]} */
  const liste = [
    // Ablage
    { id: 'neu', label: 'Neue Nachricht', icon: 'pen-to-square', iconVariant: 'regular', shortcut: '⌥⌘N', bereit: () => (z.verfassen ? 'Es ist schon eine Nachricht offen' : true), run: () => z.neu() },
    { id: 'abrufen', label: 'Post abrufen', icon: 'rotate', shortcut: '⌥⌘A', bereit: () => (z.abruf ? 'Der Abruf läuft schon' : true), run: () => z.abrufen() },
    {
      id: 'anhaenge-sichern',
      label: 'Anhänge sichern',
      icon: 'download',
      bereit: und(einzeln, () => (z.gewaehlt[0]?.anhaenge.length ? true : 'Die Nachricht hat keine Anhänge')),
      run: () => z.melde({ tone: 'gut', title: 'Anhänge gesichert', text: `${z.gewaehlt[0]?.anhaenge.length} Dateien liegen jetzt in Downloads.` }),
    },
    { id: 'leeren-privat', label: 'Papierkorb Privat leeren …', icon: 'dumpster', bereit: papierkorbVoll('privat'), run: () => z.papierkorbLeeren('privat') },
    { id: 'leeren-verein', label: 'Papierkorb Verein leeren …', icon: 'dumpster', bereit: papierkorbVoll('verein'), run: () => z.papierkorbLeeren('verein') },
    // Bearbeiten
    {
      id: 'rueckgaengig',
      label: () => (p.rueckgaengigName ? `Rückgängig: ${p.rueckgaengigName}` : 'Rückgängig'),
      icon: 'rotate-left',
      shortcut: '⌘Z',
      bereit: () => (p.rueck.length ? true : 'Noch nichts zum Zurücknehmen'),
      run: () => z.rueckgaengig(),
    },
    {
      id: 'wiederholen',
      label: () => (p.wiederholenName ? `Wiederholen: ${p.wiederholenName}` : 'Wiederholen'),
      icon: 'rotate-right',
      shortcut: '⇧⌘Z',
      bereit: () => (p.vor.length ? true : 'Nichts zum Wiederholen'),
      run: () => z.wiederholen(),
    },
    { id: 'alles', label: 'Alle auswählen', icon: 'object-group', iconVariant: 'regular', shortcut: '⌘A', bereit: () => (z.liste.length ? true : 'Die Liste ist leer'), run: () => z.alles() },
    { id: 'suchen', label: 'Suchen', icon: 'magnifying-glass', shortcut: '⌘F', run: () => document.getElementById('mail-suche')?.focus() },
    {
      id: 'loeschen',
      label: () => (z.imPapierkorb ? 'Endgültig löschen …' : 'Löschen'),
      icon: 'trash-can',
      iconVariant: 'regular',
      shortcut: '⌫',
      bereit: wahl,
      run: () => z.loeschen(),
    },
    // Ansicht
    ...(/** @type {const} */ (['alle', 'ungelesen', 'markiert', 'anhang'])).map((f, i) => ({
      id: `filter-${f}`,
      label: f === 'alle' ? 'Alle Nachrichten' : FILTER_NAMEN[f],
      shortcut: `⌥⌘${i + 1}`,
      radio: true,
      checked: () => z.filter === f,
      run: () => z.setzeFilter(f),
    })),
    { id: 'neueste', label: 'Neueste zuerst', radio: true, checked: () => z.neuesteZuerst, run: () => (z.neuesteZuerst = true) },
    { id: 'aelteste', label: 'Älteste zuerst', radio: true, checked: () => !z.neuesteZuerst, run: () => (z.neuesteZuerst = false) },
    { id: 'tafel-postfaecher', label: 'Postfächer', shortcut: '⌥⌘S', checked: () => z.zeigePostfaecher, run: () => (z.zeigePostfaecher = !z.zeigePostfaecher) },
    { id: 'tafel-lesen', label: 'Lesebereich', shortcut: '⌥⌘P', checked: () => z.zeigeLesen, run: () => (z.zeigeLesen = !z.zeigeLesen) },
    ...darstellungsBefehle(),
    // Postfach
    gehe('alle', '⌃⌘1'),
    gehe('markiert', '⌃⌘2'),
    gehe('privat-eingang', '⌃⌘3'),
    gehe('privat-entwuerfe'),
    gehe('privat-gesendet'),
    gehe('verein-eingang', '⌃⌘4'),
    {
      id: 'alle-gelesen',
      label: 'Alle als gelesen markieren',
      icon: 'envelope-open',
      iconVariant: 'regular',
      bereit: () => (p.ungelesen(z.postfach) ? true : 'Hier ist alles gelesen'),
      run: () => z.alleGelesen(),
    },
    // Nachricht
    { id: 'antworten', label: 'Antworten', icon: 'reply', shortcut: '⌥⌘R', bereit: und(einzeln, keinEntwurf), run: () => z.antworten(false) },
    { id: 'allen', label: 'Allen antworten', icon: 'reply-all', shortcut: '⌥⇧⌘R', bereit: und(einzeln, keinEntwurf), run: () => z.antworten(true) },
    { id: 'weiterleiten', label: 'Weiterleiten', icon: 'share', shortcut: '⌥⌘F', bereit: und(einzeln, keinEntwurf), run: () => z.weiterleiten() },
    {
      id: 'entwurf',
      label: 'Entwurf weiter bearbeiten',
      icon: 'file-pen',
      bereit: und(einzeln, () => (p.postfach(z.gewaehlt[0]?.ordner)?.art === 'entwuerfe' ? true : 'Nur für Entwürfe')),
      run: () => z.bearbeiteEntwurf(z.auswahl[0]),
    },
    {
      id: 'gelesen',
      label: () => (z.gewaehlt.length && z.gewaehlt.every((m) => m.gelesen) ? 'Als ungelesen markieren' : 'Als gelesen markieren'),
      icon: 'envelope-open',
      iconVariant: 'regular',
      shortcut: '⇧⌘U',
      bereit: wahl,
      run: () => z.gelesenUmschalten(),
    },
    {
      id: 'markieren',
      label: () => (z.gewaehlt.length && z.gewaehlt.every((m) => m.markiert) ? 'Markierung entfernen' : 'Markieren'),
      icon: 'flag',
      shortcut: '⇧⌘L',
      bereit: wahl,
      run: () => z.markieren(),
    },
    { id: 'archivieren', label: 'Archivieren', icon: 'box-archive', shortcut: '⌃⌘A', bereit: und(wahl, nichtSchon('archiv')), run: () => z.verschiebe('archiv', 'Archiviert') },
    { id: 'unerwuenscht', label: 'Als unerwünscht', icon: 'ban', shortcut: '⇧⌘J', bereit: und(wahl, nichtSchon('unerwuenscht'), () => (z.gewaehlt.some((m) => !p.postfachVon(p.kontoVon(m), 'unerwuenscht')) ? 'Für das Konto Verein gibt es kein Postfach Unerwünscht' : true)), run: () => z.verschiebe('unerwuenscht', 'Als unerwünscht abgelegt') },
    { id: 'erwuenscht', label: 'Doch erwünscht', icon: 'inbox', bereit: und(wahl, () => (z.gewaehlt.every((m) => p.postfach(m.ordner)?.art === 'unerwuenscht') ? true : 'Nur im Postfach Unerwünscht')), run: () => z.verschiebe('eingang', 'Zurück im Eingang') },
    ...ZIELE.map((ziel) => ({
      id: `nach-${ziel.id}`,
      label: ziel.name,
      icon: ziel.icon,
      iconVariant: ziel.iconVariant,
      bereit: und(wahl, () => {
        if (z.gewaehlt.some((m) => p.kontoVon(m) !== ziel.konto)) return 'Nur innerhalb des eigenen Kontos';
        if (z.gewaehlt.every((m) => m.ordner === ziel.id)) return 'Liegt schon dort';
        return true;
      }),
      run: () => z.verschiebe(ziel.art, `Verschoben nach ${ziel.name}`, ziel.id),
    })),
    // Fenster
    { id: 'minimieren', label: 'Minimieren', icon: 'minus', run: () => (z.fenster = 'minimiert') },
    { id: 'maximieren', label: () => (z.maximiert ? 'Fenster verkleinern' : 'Maximieren'), icon: 'expand', run: () => (z.maximiert = !z.maximiert) },
    // Hilfe
    { id: 'kuerzel', label: 'Tastenkürzel …', icon: 'keyboard', iconVariant: 'regular', shortcut: '⌘/', run: () => (z.dialog = 'kuerzel') },
    { id: 'ueber', label: 'Über die Mail …', icon: 'circle-info', run: () => (z.dialog = 'ueber') },
  ];
  return new Map(liste.map((b) => [b.id, b]));
}

/** Untermenü Verschieben nach, nach Konto gegliedert */
export const VERSCHIEBEN = {
  label: 'Verschieben nach',
  icon: 'folder-tree',
  items: [{ kopf: 'Privat' }, ...ZIELE.filter((z) => z.konto === 'privat').map((z) => `nach-${z.id}`), { kopf: 'Verein' }, ...ZIELE.filter((z) => z.konto === 'verein').map((z) => `nach-${z.id}`)],
};

export const MENUES = [
  { label: 'Ablage', eintraege: ['neu', 'abrufen', { sep: true }, 'anhaenge-sichern', { sep: true }, 'leeren-privat', 'leeren-verein'] },
  { label: 'Bearbeiten', eintraege: ['rueckgaengig', 'wiederholen', { sep: true }, 'alles', 'suchen', { sep: true }, 'loeschen'] },
  {
    label: 'Ansicht',
    eintraege: [
      { kopf: 'Filter' },
      'filter-alle',
      'filter-ungelesen',
      'filter-markiert',
      'filter-anhang',
      { sep: true },
      'neueste',
      'aelteste',
      { sep: true },
      { kopf: 'Tafeln' },
      'tafel-postfaecher',
      'tafel-lesen',
      { sep: true },
      ...DARSTELLUNG,
    ],
  },
  {
    label: 'Postfach',
    eintraege: ['gehe-alle', 'gehe-markiert', { sep: true }, 'gehe-privat-eingang', 'gehe-privat-entwuerfe', 'gehe-privat-gesendet', 'gehe-verein-eingang', { sep: true }, 'alle-gelesen'],
  },
  {
    label: 'Nachricht',
    eintraege: ['antworten', 'allen', 'weiterleiten', 'entwurf', { sep: true }, 'gelesen', 'markieren', { sep: true }, 'archivieren', VERSCHIEBEN, 'unerwuenscht', 'erwuenscht', { sep: true }, 'loeschen'],
  },
  { label: 'Fenster', eintraege: ['minimieren', 'maximieren'] },
  { label: 'Hilfe', eintraege: ['kuerzel', 'ueber'] },
];

export const KONTEXT_NACHRICHT = ['antworten', 'allen', 'weiterleiten', { sep: true }, 'gelesen', 'markieren', { sep: true }, 'archivieren', VERSCHIEBEN, 'unerwuenscht', { sep: true }, 'loeschen'];
export const KONTEXT_LISTE = ['abrufen', 'neu', 'alle-gelesen', { sep: true }, 'filter-alle', 'filter-ungelesen', 'filter-markiert', 'filter-anhang'];

