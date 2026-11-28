// Befehle der Dateiverwaltung und ihre Menüs. Jeder Befehl sagt, ob er gerade geht, und nennt sonst den Grund.
import { darstellungsBefehle, DARSTELLUNG } from './darstellung.svelte.js';
import { verlauf, zurueck, vor } from './router.svelte.js';
import { objekte, ANSICHT_NAMEN, KACHEL } from './zustand.svelte.js';
import { KOPIERZIELE } from '../data.js';

/** @typedef {import('./befehle.js').Befehl} Befehl */

/** @param {import('./zustand.svelte.js').Dateiverwaltung} z @returns {Map<string, Befehl>} */
export function befehleFuer(z) {
  const a = z.ablage;
  const wahl = () => (z.auswahl.length ? true : 'Erst ein Objekt wählen');
  const einzeln = () => (z.auswahl.length === 1 ? true : z.auswahl.length ? 'Nur ein Objekt zugleich' : 'Erst ein Objekt wählen');
  const nichtImKorb = () => (z.imPapierkorb ? 'Im Papierkorb geht das nicht' : true);
  const und = (...pruefe) => () => {
    for (const p of pruefe) {
      const r = p();
      if (r !== true) return r;
    }
    return true;
  };
  const gehe = (id, label, icon, shortcut) => ({
    id: `gehe-${id}`,
    label,
    icon,
    shortcut,
    bereit: () => (a.get(id) ? (z.ordner === id ? 'Dieser Ordner ist schon offen' : true) : 'Ordner nicht vorhanden'),
    run: () => z.oeffneOrdner(id),
  });

  /** @type {Befehl[]} */
  const liste = [
    // Ablage
    { id: 'neuer-ordner', label: 'Neuer Ordner', icon: 'folder-plus', shortcut: '⌥⌘N', bereit: nichtImKorb, run: () => z.neuerOrdner() },
    { id: 'neuer-reiter', label: 'Neuer Reiter', icon: 'plus', shortcut: '⌥⌘T', run: () => z.neuerReiter() },
    {
      id: 'reiter-schliessen',
      label: 'Reiter schließen',
      icon: 'xmark',
      shortcut: '⌥⌘W',
      bereit: () => (z.reiter.length > 1 ? true : 'Der letzte Reiter bleibt offen'),
      run: () => z.schliesseReiter(z.aktiverReiter),
    },
    { id: 'oeffnen', label: 'Öffnen', icon: 'folder-open', iconVariant: 'regular', shortcut: '⌘O', bereit: einzeln, run: () => z.oeffne(z.auswahl[0]) },
    {
      id: 'schnellansicht',
      label: 'Schnellansicht',
      icon: 'eye',
      shortcut: '⌘Y',
      bereit: und(einzeln, () => (z.gewaehlt[0]?.ordner ? 'Ordner öffnen statt ansehen' : true)),
      run: () => (z.dialog = 'schnellansicht'),
    },
    { id: 'umbenennen', label: 'Umbenennen …', icon: 'i-cursor', bereit: und(einzeln, nichtImKorb), run: () => (z.dialog = 'umbenennen') },
    { id: 'duplizieren', label: 'Duplizieren', icon: 'clone', iconVariant: 'regular', shortcut: '⌘D', bereit: und(wahl, nichtImKorb), run: () => z.duplizieren() },
    ...KOPIERZIELE.map((ziel) => ({
      id: `kopieren-nach-${ziel}`,
      label: a.pfadText(ziel),
      icon: a.ort(ziel)?.icon ?? 'folder',
      bereit: () => {
        const r = z.kopierbar(ziel);
        return r === true && z.ordner === ziel ? 'Die Auswahl liegt schon hier' : r;
      },
      run: () => z.kopiereNach(ziel),
    })),
    { id: 'papierkorb', label: 'In den Papierkorb …', icon: 'trash-can', iconVariant: 'regular', shortcut: '⌘⌫', bereit: und(wahl, nichtImKorb), run: () => z.inPapierkorb() },
    {
      id: 'papierkorb-leeren',
      label: 'Papierkorb leeren …',
      icon: 'dumpster',
      shortcut: '⇧⌘⌫',
      bereit: () => (a.kinder('papierkorb').length ? true : 'Der Papierkorb ist leer'),
      run: () => z.papierkorbLeeren(),
    },
    // Bearbeiten
    {
      id: 'rueckgaengig',
      label: () => (a.rueckgaengigName ? `Rückgängig: ${a.rueckgaengigName}` : 'Rückgängig'),
      icon: 'rotate-left',
      shortcut: '⌘Z',
      bereit: () => (a.rueck.length ? true : 'Noch nichts zum Zurücknehmen'),
      run: () => z.rueckgaengig(),
    },
    {
      id: 'wiederholen',
      label: () => (a.wiederholenName ? `Wiederholen: ${a.wiederholenName}` : 'Wiederholen'),
      icon: 'rotate-right',
      shortcut: '⇧⌘Z',
      bereit: () => (a.vor.length ? true : 'Nichts zum Wiederholen'),
      run: () => z.wiederholen(),
    },
    { id: 'kopieren', label: 'Kopieren', icon: 'copy', iconVariant: 'regular', shortcut: '⌘C', bereit: und(wahl, nichtImKorb), run: () => z.kopieren() },
    {
      id: 'einfuegen',
      label: () => (z.zwischenablage.length ? `${objekte(z.zwischenablage.length)} einfügen` : 'Einfügen'),
      icon: 'paste',
      shortcut: '⌘V',
      bereit: () => (z.zwischenablage.length ? (z.imPapierkorb ? 'Im Papierkorb geht das nicht' : z.kopierbar(z.ordner, z.zwischenablage)) : 'Die Zwischenablage ist leer'),
      run: () => z.einfuegen(),
    },
    { id: 'alles', label: 'Alles auswählen', icon: 'object-group', iconVariant: 'regular', shortcut: '⌘A', bereit: () => (z.inhalt.length ? true : 'Der Ordner ist leer'), run: () => z.alles() },
    { id: 'keine', label: 'Auswahl aufheben', shortcut: '⌥⌘A', bereit: wahl, run: () => (z.auswahl = []) },
    {
      id: 'suchen',
      label: 'Suchen',
      icon: 'magnifying-glass',
      shortcut: '⌘F',
      bereit: () => (z.ansicht === 'spalten' ? 'Die Suche zeigt Treffer als Symbole oder Liste' : true),
      run: () => document.getElementById('dateien-suche')?.focus(),
    },
    // Ansicht
    ...(/** @type {const} */ (['symbole', 'liste', 'spalten'])).map((ansicht, i) => ({
      id: `als-${ansicht}`,
      label: `Als ${ANSICHT_NAMEN[ansicht]}`,
      shortcut: `⌥⌘${i + 1}`,
      radio: true,
      checked: () => z.ansicht === ansicht,
      run: () => z.setzeAnsicht(ansicht),
    })),
    ...(/** @type {const} */ ([
      ['name', 'Name'],
      ['geaendert', 'Änderungsdatum'],
      ['groesse', 'Größe'],
      ['art', 'Art'],
    ])).map(([nach, label]) => ({ id: `sort-${nach}`, label, radio: true, checked: () => z.sortierung.nach === nach, run: () => (z.sortierung.nach = nach) })),
    {
      id: 'kacheln-groesser',
      label: 'Größere Symbole',
      icon: 'up-right-and-down-left-from-center',
      bereit: () => (z.ansicht !== 'symbole' ? 'Nur in der Ansicht Symbole' : z.kachel < KACHEL.max ? true : 'Die Symbole haben schon die größte Stufe'),
      run: () => (z.kachel = Math.min(KACHEL.max, z.kachel + KACHEL.stufe)),
    },
    {
      id: 'kacheln-kleiner',
      label: 'Kleinere Symbole',
      icon: 'down-left-and-up-right-to-center',
      bereit: () => (z.ansicht !== 'symbole' ? 'Nur in der Ansicht Symbole' : z.kachel > KACHEL.min ? true : 'Die Symbole haben schon die kleinste Stufe'),
      run: () => (z.kachel = Math.max(KACHEL.min, z.kachel - KACHEL.stufe)),
    },
    { id: 'sort-ab', label: 'Absteigend', checked: () => z.sortierung.ab, run: () => (z.sortierung.ab = !z.sortierung.ab) },
    { id: 'orte', label: 'Orte', shortcut: '⌥⌘S', checked: () => z.zeigeOrte, run: () => (z.zeigeOrte = !z.zeigeOrte) },
    { id: 'vorschau', label: 'Vorschau und Eigenschaften', shortcut: '⌥⌘P', checked: () => z.zeigeVorschau, run: () => (z.zeigeVorschau = !z.zeigeVorschau) },
    ...darstellungsBefehle(),
    // Gehe zu
    { id: 'zurueck', label: 'Zurück', icon: 'chevron-left', shortcut: '⌘[', bereit: () => (verlauf.n > 0 ? true : 'Noch kein vorheriger Ordner'), run: zurueck },
    { id: 'vor', label: 'Vor', icon: 'chevron-right', shortcut: '⌘]', bereit: () => (verlauf.n < verlauf.max ? true : 'Kein nächster Ordner'), run: vor },
    {
      id: 'hoch',
      label: 'Übergeordneter Ordner',
      icon: 'arrow-turn-up',
      shortcut: '⌘↑',
      bereit: () => (z.ordnerKnoten?.eltern ? true : 'Das ist schon die oberste Ebene'),
      run: () => z.oeffneOrdner(/** @type {string} */ (z.ordnerKnoten?.eltern)),
    },
    gehe('persoenlich', 'Persönlich', 'house', '⇧⌘H'),
    gehe('persoenlich-schreibtisch', 'Schreibtisch', 'desktop', '⇧⌘D'),
    gehe('persoenlich-dokumente', 'Dokumente', 'file-lines', '⇧⌘O'),
    gehe('persoenlich-bilder', 'Bilder', 'image'),
    gehe('persoenlich-downloads', 'Downloads', 'circle-down', '⌥⌘L'),
    gehe('netzablage', 'Netzablage', 'server', '⇧⌘K'),
    gehe('speicherkarte', 'Speicherkarte', 'sd-card'),
    gehe('papierkorb', 'Papierkorb', 'trash-can'),
    // Fenster
    { id: 'minimieren', label: 'Minimieren', icon: 'minus', run: () => (z.fenster = 'minimiert') },
    { id: 'maximieren', label: () => (z.maximiert ? 'Fenster verkleinern' : 'Maximieren'), icon: 'expand', run: () => (z.maximiert = !z.maximiert) },
    // Hilfe
    { id: 'kuerzel', label: 'Tastenkürzel …', icon: 'keyboard', iconVariant: 'regular', shortcut: '⌘/', run: () => (z.dialog = 'kuerzel') },
    { id: 'ueber', label: 'Über die Dateiverwaltung …', icon: 'circle-info', run: () => (z.dialog = 'ueber') },
  ];
  return new Map(liste.map((b) => [b.id, b]));
}

/** Menüs der Menüleiste in fester Reihenfolge (Fenster ergänzt App um die offenen Reiter) */
export const MENUES = [
  {
    label: 'Ablage',
    eintraege: [
      'neuer-ordner',
      'neuer-reiter',
      'reiter-schliessen',
      { sep: true },
      'oeffnen',
      'schnellansicht',
      'umbenennen',
      'duplizieren',
      { label: 'Kopieren nach', icon: 'copy', items: KOPIERZIELE.map((z) => `kopieren-nach-${z}`) },
      { sep: true },
      'papierkorb',
      'papierkorb-leeren',
    ],
  },
  { label: 'Bearbeiten', eintraege: ['rueckgaengig', 'wiederholen', { sep: true }, 'kopieren', 'einfuegen', { sep: true }, 'alles', 'keine', { sep: true }, 'suchen'] },
  {
    label: 'Ansicht',
    eintraege: [
      'als-symbole',
      'als-liste',
      'als-spalten',
      { sep: true },
      'kacheln-groesser',
      'kacheln-kleiner',
      { sep: true },
      { label: 'Sortieren nach', icon: 'arrow-down-wide-short', items: ['sort-name', 'sort-geaendert', 'sort-groesse', 'sort-art', { sep: true }, 'sort-ab'] },
      { sep: true },
      { kopf: 'Tafeln' },
      'orte',
      'vorschau',
      { sep: true },
      ...DARSTELLUNG,
    ],
  },
  {
    label: 'Gehe zu',
    eintraege: [
      'zurueck',
      'vor',
      'hoch',
      { sep: true },
      'gehe-persoenlich',
      'gehe-persoenlich-schreibtisch',
      'gehe-persoenlich-dokumente',
      'gehe-persoenlich-bilder',
      'gehe-persoenlich-downloads',
      { sep: true },
      'gehe-netzablage',
      'gehe-speicherkarte',
      'gehe-papierkorb',
    ],
  },
  { label: 'Fenster', eintraege: ['minimieren', 'maximieren'] },
  { label: 'Hilfe', eintraege: ['kuerzel', 'ueber'] },
];

/** Kontextmenü: auf Objekten die Befehle für die Auswahl, auf freier Fläche die für den Ordner */
export const KONTEXT_OBJEKT = [
  'oeffnen',
  'schnellansicht',
  { sep: true },
  'umbenennen',
  'duplizieren',
  'kopieren',
  { label: 'Kopieren nach', icon: 'copy', items: KOPIERZIELE.map((z) => `kopieren-nach-${z}`) },
  { sep: true },
  'papierkorb',
];
export const KONTEXT_FLAECHE = [
  'neuer-ordner',
  'einfuegen',
  'alles',
  { sep: true },
  { label: 'Ansicht', icon: 'eye', items: ['als-symbole', 'als-liste', 'als-spalten'] },
  { label: 'Sortieren nach', icon: 'arrow-down-wide-short', items: ['sort-name', 'sort-geaendert', 'sort-groesse', 'sort-art', { sep: true }, 'sort-ab'] },
];
