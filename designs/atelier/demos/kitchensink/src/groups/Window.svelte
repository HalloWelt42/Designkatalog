<script>
  import {
    WindowFrame,
    MenuBar,
    MenuList,
    ContextMenu,
    DocumentTabs,
    StatusBar,
    StatusItem,
    Splitter,
    PreferencesWindow,
    FileDialog,
    SheetDialog,
    CommandPalette,
    ShortcutList,
    Dialog,
    Button,
    IconButton,
    MenuButton,
    Segmented,
    StatusDot,
    NumberField,
    Progress,
    FormRow,
    TextInput,
    Select,
    Switch,
    Checkbox,
    SliderRow,
    Alert,
    ColumnView,
    IconView,
    DataGrid,
    Icon,
    Tabs,
    HEADLINE,
    STATUS_VALUE,
  } from '@designkatalog/atelier';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-at-status text-at-text-3';

  // ---------- Menüleiste: Menüs der Werkbank (B2, F1) mit Darstellung (F2) ----------
  let lineale = $state(true);
  let raster = $state(false);
  let thema = $state(/** @type {'hell' | 'dunkel' | 'system'} */ ('system'));
  let faktor = $state(1);
  const FAKTOREN = [1, 1.2, 1.4];
  const THEMEN = { hell: 'Hell', dunkel: 'Dunkel', system: 'System' };
  let offen = $state(/** @type {string | null} */ ('Ansicht'));
  let profil = $state('profi');
  let befehl = $state('');
  let leisteNotiz = $state('');
  let leisteDialog = $state(false);
  /** @type {HTMLDivElement | undefined} */
  let leisteBereich = $state();
  // System folgt im Katalog der Darstellung der Werkzeugleiste (die ihrerseits dem Rechner folgen kann)
  const themaKlasse = $derived(thema === 'hell' ? 'at-hell' : thema === 'dunkel' ? 'at-dunkel' : '');
  const schrift = (/** @type {number} */ d) => {
    const i = FAKTOREN.indexOf(faktor);
    faktor = d === 0 ? 1 : FAKTOREN[Math.min(FAKTOREN.length - 1, Math.max(0, i + d))];
  };

  const menues = $derived([
    {
      label: 'Datei',
      items: [
        { id: 'neu', label: 'Neues Projekt …', icon: 'plus', shortcut: '⌘N' },
        { id: 'oeffnen', label: 'Aus ImageVault öffnen …', icon: 'images', shortcut: '⌘O' },
        {
          id: 'zuletzt',
          label: 'Zuletzt geöffnet',
          icon: 'clock-rotate-left',
          items: [
            { id: 'z1', label: 'Offline-Wissen Titelbild' },
            { id: 'z2', label: 'Speicherpreise Grafik' },
            { id: 'z3', label: 'Herbstmarkt Plakat' },
          ],
        },
        { type: 'separator' },
        { id: 'weitergeben', label: 'An ImageVault geben …', icon: 'share-from-square', shortcut: '⇧⌘S' },
        { id: 'export', label: 'Exportieren …', icon: 'download', shortcut: '⌥⇧⌘W' },
        { type: 'separator' },
        { id: 'schliessen', label: 'Schließen', icon: 'xmark', shortcut: '⌘W' },
      ],
    },
    {
      label: 'Bearbeiten',
      items: [
        { id: 'undo', label: 'Rückgängig: Pinsel', icon: 'rotate-left', shortcut: '⌘Z' },
        { id: 'redo', label: 'Wiederholen', icon: 'rotate-right', shortcut: '⇧⌘Z', disabled: true, reason: 'Nichts zum Wiederholen' },
        { type: 'separator' },
        { id: 'cut', label: 'Ausschneiden', icon: 'scissors', shortcut: '⌘X', disabled: true, reason: 'Erst eine Auswahl ziehen' },
        { id: 'copy', label: 'Kopieren', icon: 'copy', shortcut: '⌘C' },
        { id: 'paste', label: 'Einfügen', icon: 'paste', shortcut: '⌘V' },
        { type: 'separator' },
        { id: 'fuellen', label: 'Fläche füllen …', icon: 'fill-drip', shortcut: '⇧F5', inFields: true },
        { id: 'textur', label: 'Mit Textur füllen …', icon: 'wand-magic-sparkles', ort: 'Leitstelle' },
        { id: 'trafo', label: 'Frei transformieren', icon: 'crop-simple', shortcut: '⌘T' },
        { type: 'separator' },
        { id: 'einst', label: 'Einstellungen …', icon: 'gear', shortcut: '⌘,' },
      ],
    },
    {
      label: 'Bild',
      items: [
        { id: 'groesse', label: 'Bildgröße …', icon: 'up-right-and-down-left-from-center', shortcut: '⌥⌘I' },
        { id: 'arbeit', label: 'Arbeitsfläche …', icon: 'crop-simple', shortcut: '⌥⌘C' },
        { id: 'freistellen', label: 'Hintergrund entfernen …', icon: 'scissors', ort: 'Leitstelle' },
      ],
    },
    {
      label: 'Ebene',
      items: [
        { id: 'neue-ebene', label: 'Neue Ebene', icon: 'square-plus', iconVariant: 'regular', shortcut: '⌘⇧N' },
        { id: 'dup', label: 'Ebene duplizieren', icon: 'copy', shortcut: '⌘J' },
        { id: 'gruppe', label: 'Gruppe aus Ebenen', icon: 'folder', iconVariant: 'regular', shortcut: '⌘G' },
        { type: 'separator' },
        { id: 'reduzieren', label: 'Auf eine Ebene reduzieren', icon: 'layer-group', shortcut: '⌘E' },
        { id: 'sichtbare', label: 'Sichtbare auf eine Ebene', icon: 'layer-group', shortcut: '⇧⌘E' },
      ],
    },
    {
      label: 'Auswahl',
      items: [
        { id: 'alles', label: 'Alles auswählen', shortcut: '⌘A' },
        { id: 'aufheben', label: 'Auswahl aufheben', shortcut: '⌘D', disabled: true, reason: 'Es ist nichts ausgewählt' },
        { id: 'umkehren', label: 'Auswahl umkehren', shortcut: '⇧⌘I' },
        { id: 'kante', label: 'Weiche Kante …', shortcut: '⇧F6' },
      ],
    },
    {
      label: 'Korrekturen',
      items: [
        { id: 'licht', label: 'Licht …', icon: 'sun' },
        { id: 'farbe', label: 'Farbe …', icon: 'droplet' },
        { id: 'kurve', label: 'Gradationskurve …', icon: 'chart-line', shortcut: '⌘M' },
        { id: 'tonwerte', label: 'Tonwertkorrektur …', icon: 'chart-column', shortcut: '⌘L' },
      ],
    },
    {
      label: 'Ansicht',
      items: [
        { id: 'gross', label: 'Vergrößern', icon: 'magnifying-glass-plus', shortcut: '⌘+' },
        { id: 'klein', label: 'Verkleinern', icon: 'magnifying-glass-minus', shortcut: '⌘-' },
        { id: 'ganz', label: 'Ganzes Bild', icon: 'expand', shortcut: '⌘0' },
        { type: 'separator' },
        { id: 'lineale', label: 'Lineale', checked: lineale, shortcut: '⌘R' },
        { id: 'raster', label: 'Raster', checked: raster, shortcut: "⌘'" },
        { type: 'separator' },
        { type: 'header', label: 'Darstellung' },
        { id: 'thema-hell', label: 'Hell', radio: true, checked: thema === 'hell' },
        { id: 'thema-dunkel', label: 'Dunkel', radio: true, checked: thema === 'dunkel' },
        { id: 'thema-system', label: 'System', radio: true, checked: thema === 'system' },
        { id: 'schrift-gross', label: 'Schrift größer', shortcut: '⌥⌘+', disabled: faktor === 1.4, reason: 'Größte Stufe erreicht' },
        { id: 'schrift-klein', label: 'Schrift kleiner', shortcut: '⌥⌘-', disabled: faktor === 1, reason: 'Kleinste Stufe erreicht' },
        { id: 'schrift-normal', label: 'Schrift normal', shortcut: '⌥⌘0' },
      ],
    },
    {
      label: 'Fenster',
      items: [
        { id: 'w-ebenen', label: 'Ebenen', checked: true, shortcut: 'F7' },
        { id: 'w-eig', label: 'Eigenschaften', checked: true },
        { id: 'w-verlauf', label: 'Verlauf', checked: false },
        { type: 'separator' },
        { id: 'w-zurueck', label: 'Anordnung des Profils', icon: 'rotate-left' },
      ],
    },
    {
      label: 'Hilfe',
      items: [
        { id: 'h-hilfe', label: 'Hilfe', icon: 'circle-question', shortcut: 'F1' },
        { id: 'h-kuerzel', label: 'Tastenkürzel', icon: 'keyboard', shortcut: '⌘/' },
      ],
    },
  ]);

  /** @param {string} menu @param {any} entry */
  function waehle(menu, entry) {
    befehl = `${menu}: ${entry.label}`;
    if (entry.id === 'lineale') lineale = !lineale;
    if (entry.id === 'raster') raster = !raster;
    if (entry.id?.startsWith('thema-')) thema = entry.id.slice(6);
    if (entry.id === 'schrift-gross') schrift(1);
    if (entry.id === 'schrift-klein') schrift(-1);
    if (entry.id === 'schrift-normal') schrift(0);
  }
  /** ⌥⌘+ und ⌥⌘- (auch auf Tastaturen, auf denen die Wahltaste das Zeichen ändert), ⌥⌘0 */
  /** @param {KeyboardEvent} e */
  function darstellungsTasten(e) {
    if (!(e.altKey && (e.metaKey || e.ctrlKey))) return;
    if (/** @type {HTMLElement} */ (e.target).closest('[aria-modal="true"]')) return;
    const plus = ['Equal', 'BracketRight', 'NumpadAdd'].includes(e.code) || e.key === '+';
    const minus = ['Minus', 'Slash', 'NumpadSubtract'].includes(e.code) || e.key === '-';
    const null0 = e.code === 'Digit0' || e.code === 'Numpad0';
    if (!plus && !minus && !null0) return;
    e.preventDefault();
    schrift(plus ? 1 : minus ? -1 : 0);
  }
  const profile = [
    { value: 'profi', label: 'Profi', icon: 'sliders' },
    { value: 'redaktion', label: 'Redaktion', icon: 'newspaper' },
  ];

  // ---------- Fensterrahmen ----------
  let gross = $state(false);
  let rahmenText = $state('');

  // ---------- Kontextmenü ----------
  let kontextWahl = $state('');
  /** @type {ContextMenu | undefined} */
  let flaecheMenue = $state();
  const ebenenKontext = [
    { type: 'header', label: 'Ebene: Buch' },
    { id: 'eig', label: 'Ebeneneigenschaften …', icon: 'sliders' },
    { id: 'fuell', label: 'Fülloptionen …', icon: 'paintbrush' },
    { type: 'separator' },
    { id: 'dup', label: 'Ebene duplizieren', icon: 'copy', shortcut: '⌘J' },
    { id: 'del', label: 'Ebene löschen', icon: 'trash-can', iconVariant: 'regular', disabled: true, reason: 'Die Hintergrundebene ist gesperrt' },
    { id: 'grp', label: 'Gruppe aus Ebenen', icon: 'folder', iconVariant: 'regular', shortcut: '⌘G' },
    { type: 'separator' },
    { id: 'frei', label: 'Hintergrund entfernen', icon: 'scissors', ort: 'Leitstelle' },
    {
      id: 'farbe',
      label: 'Farbe der Ebene',
      icon: 'palette',
      items: [
        { id: 'f-keine', label: 'Keine', checked: true },
        { id: 'f-rot', label: 'Rot', checked: false },
        { id: 'f-gruen', label: 'Grün', checked: false },
      ],
    },
    {
      id: 'mini',
      label: 'Miniaturgröße',
      icon: 'image',
      items: [
        { id: 'm-klein', label: 'Klein', radio: true, checked: false },
        { id: 'm-mittel', label: 'Mittel', radio: true, checked: true },
        { id: 'm-gross', label: 'Groß', radio: true, checked: false },
      ],
    },
  ];
  /** Öffnet das Ebenenmenü 12 px rechts neben dem Knopf (Punkt im Fenster) @param {MouseEvent} e */
  function ebenenAmPunkt(e) {
    const r = /** @type {HTMLElement} */ (e.currentTarget).getBoundingClientRect();
    flaecheMenue?.openAt({ x: r.right + 12, y: r.top }, { items: ebenenKontext, keyboard: e.detail === 0 });
  }
  const flaecheKontext = [
    { type: 'header', label: 'Fläche mit Auswahl' },
    { id: 'aufheben', label: 'Auswahl aufheben', shortcut: '⌘D' },
    { id: 'umkehren', label: 'Auswahl umkehren', shortcut: '⇧⌘I' },
    { id: 'kante', label: 'Weiche Kante …', shortcut: '⇧F6' },
    { type: 'separator' },
    { id: 'kopie', label: 'Ebene durch Kopie', icon: 'copy', shortcut: '⌘J' },
    { id: 'fuellen', label: 'Fläche füllen …', icon: 'fill-drip', shortcut: '⇧F5' },
    { id: 'ki', label: 'Bereich neu malen …', icon: 'wand-magic-sparkles', ort: 'Leitstelle' },
  ];

  // ---------- Dokumentreiter ----------
  const alleDokumente = [
    { id: 'd1', name: 'Offline-Wissen Titelbild', zoom: '62 %', detail: 'Buch, RGB/8', path: 'Kellerwolke/Atelier/Projekte/offline-wissen-titelbild.atl' },
    { id: 'd2', name: 'Speicherpreise Grafik', zoom: '100 %', detail: 'Balken, RGB/8', path: 'Kellerwolke/Atelier/Projekte/speicherpreise-grafik.atl', modified: true },
    { id: 'd3', name: 'Herbstmarkt Plakat mit sehr langem Namen für den Überlauf', zoom: '33 %', detail: 'Text, RGB/8', path: 'Kellerwolke/Atelier/Projekte/herbstmarkt-plakat.atl' },
    { id: 'd4', name: 'Fassade Nordseite', zoom: '50 %', detail: 'Himmel, RGB/16', path: 'Kellerwolke/Atelier/Projekte/fassade-nord.atl', modified: true },
    { id: 'd5', name: 'Logo Entwurf 3', zoom: '200 %', detail: 'Form, RGB/8', path: 'Kellerwolke/Atelier/Projekte/logo-entwurf-3.atl' },
  ];
  let dokumente = $state([...alleDokumente]);
  let dokument = $state('d1');
  /** @param {string} id */
  function schliesse(id) {
    const i = dokumente.findIndex((d) => d.id === id);
    dokumente = dokumente.filter((d) => d.id !== id);
    if (dokument === id) dokument = dokumente[Math.min(i, dokumente.length - 1)]?.id ?? '';
  }
  let blatt = $state('b1');
  const blaetter = [
    { id: 'b1', name: 'Tabelle 1', closable: false },
    { id: 'b2', name: 'Umsatz je Monat' },
    { id: 'b3', name: 'Rohdaten', modified: true },
  ];

  // ---------- Statuszeile ----------
  let zoom = $state(62);
  let meldung = $state('');
  let meldungTon = $state(/** @type {'normal' | 'hinweis' | 'warn' | 'gefahr'} */ ('warn'));
  const MELDUNGEN = {
    normal: 'Gesichert in der Kellerwolke, 14:32',
    hinweis: 'Tipp: Leertaste halten verschiebt die Ansicht',
    warn: 'Hintergrund entfernen geht erst mit Verbindung zur Leitstelle',
    gefahr: 'Export fehlgeschlagen: Ordner Export ist schreibgeschützt',
  };
  const MELDUNG_TOENE = [
    { value: 'normal', label: 'Normal' },
    { value: 'hinweis', label: 'Hinweis', icon: 'circle-info' },
    { value: 'warn', label: 'Warnung', icon: 'triangle-exclamation' },
    { value: 'gefahr', label: 'Fehler', icon: 'circle-exclamation' },
  ];

  // ---------- Teiler ----------
  let tafelBreite = $state(280);
  let gruppeHoehe = $state(140);

  // ---------- Einstellungsfenster ----------
  let einstellungen = $state(true);
  let einstellungenEcht = $state(false);
  let einstBereich = $state('darstellung');
  const einstBereiche = [
    { value: 'darstellung', label: 'Darstellung', icon: 'circle-half-stroke', keywords: 'hell dunkel system schrift größe' },
    { value: 'ablage', label: 'Ablage', icon: 'folder-open', keywords: 'kellerwolke ordner pfad speicher' },
    { value: 'leitstelle', label: 'Leitstelle', icon: 'server', keywords: 'ki rechner verbindung' },
    { value: 'verlauf', label: 'Verlauf', icon: 'clock-rotate-left', keywords: 'schritte rückgängig' },
    { value: 'tastatur', label: 'Tastatur', icon: 'keyboard', keywords: 'kürzel tasten' },
  ];
  let einstThema = $state('system');
  let einstFaktor = $state(1);
  let nutzung = $state(true);
  let schritte = $state(50);
  let ablageOrt = $state('Kellerwolke/Atelier/Projekte');
  let sicherung = $state('5');
  let leitstelle = $state(false);

  // ---------- Dateidialog ----------
  let dateiMuster = $state(true);
  let dateiEcht = $state(false);
  let dateiAnsicht = $state('spalten');
  let ort = $state('kellerwolke');
  let dateiname = $state('offline-wissen-titelbild');
  let dateiformat = $state('atl');
  let dateiPfad = $state(['atelier', 'projekte']);
  let dateiWahl = $state(/** @type {string[]} */ ([]));
  let gesichert = $state('');
  const orte = [
    {
      title: 'Orte',
      items: [
        { value: 'kellerwolke', label: 'Kellerwolke', icon: 'cloud' },
        { value: 'vault', label: 'ImageVault', icon: 'images' },
        { value: 'rechner', label: 'Dieser Rechner', icon: 'display' },
      ],
    },
    {
      title: 'Zuletzt',
      items: [
        { value: 'projekte', label: 'Projekte', icon: 'folder', iconVariant: 'regular' },
        { value: 'usb', label: 'Datenträger', icon: 'hard-drive', disabled: true, reason: 'Kein Datenträger angeschlossen' },
      ],
    },
  ];
  const baum = [
    {
      id: 'atelier',
      label: 'Atelier',
      art: 'ordner',
      children: [
        {
          id: 'projekte',
          label: 'Projekte',
          art: 'ordner',
          children: [
            { id: 'p1', label: 'offline-wissen-titelbild.atl' },
            { id: 'p2', label: 'speicherpreise-grafik.atl' },
            { id: 'p3', label: 'herbstmarkt-plakat.atl' },
            { id: 'p4', label: 'farbtafel.csv' },
          ],
        },
        { id: 'vorlagen', label: 'Vorlagen', art: 'ordner', children: [{ id: 'v1', label: 'titelbild-1200x630.atl' }] },
        { id: 'export', label: 'Export', art: 'ordner', children: [{ id: 'e1', label: 'titelbild.webp' }] },
      ],
    },
    { id: 'bilder', label: 'Bilder', art: 'ordner', children: [{ id: 'b1', label: 'fassade-nord.jpg' }] },
  ];
  const projekte = baum[0].children?.[0].children ?? [];
  const spalten = [
    { key: 'name', label: 'Name', width: 220 },
    { key: 'groesse', label: 'Größe', width: 80, numeric: true },
    { key: 'datum', label: 'Geändert', width: 120 },
  ];
  const zeilen = [
    { name: 'offline-wissen-titelbild.atl', groesse: '8,4 MB', datum: '28.11.2026' },
    { name: 'speicherpreise-grafik.atl', groesse: '2,1 MB', datum: '26.11.2026' },
    { name: 'herbstmarkt-plakat.atl', groesse: '14,9 MB', datum: '19.11.2026' },
    { name: 'farbtafel.csv', groesse: '3 KB', datum: '02.11.2026' },
  ];
  const dateiformate = [
    { value: 'atl', label: 'Atelier-Projekt (ATL)' },
    { value: 'webp', label: 'WebP' },
    { value: 'png', label: 'PNG' },
  ];

  // ---------- Rückfrage ----------
  let rueckfrage = $state(true);
  let rueckfrageEcht = $state(false);
  let rueckfrageText = $state('');

  // ---------- Befehlssuche ----------
  let suche = $state(true);
  let sucheText = $state('');
  let ausgefuehrt = $state('');
  const befehle = [
    { id: 'neu', label: 'Neues Projekt', group: 'Datei', icon: 'plus', shortcut: '⌘N' },
    { id: 'weiter', label: 'An ImageVault geben', group: 'Datei', icon: 'share-from-square', shortcut: '⇧⌘S' },
    { id: 'export', label: 'Exportieren', group: 'Datei', icon: 'download', shortcut: '⌥⇧⌘W' },
    { id: 'ebene', label: 'Neue Ebene', group: 'Ebene', icon: 'square-plus', shortcut: '⇧⌘N' },
    { id: 'dup', label: 'Ebene duplizieren', group: 'Ebene', icon: 'copy', shortcut: '⌘J' },
    { id: 'red', label: 'Auf eine Ebene reduzieren', group: 'Ebene', icon: 'layer-group', shortcut: '⌘E' },
    { id: 'frei', label: 'Hintergrund entfernen', group: 'Bild', icon: 'scissors', ort: 'Leitstelle', keywords: 'freistellen' },
    { id: 'aufheben', label: 'Auswahl aufheben', group: 'Auswahl', shortcut: '⌘D', disabled: true, reason: 'Es ist nichts ausgewählt' },
    { id: 'lineale', label: 'Lineale ein und aus', group: 'Ansicht', icon: 'ruler', shortcut: '⌘R' },
    { id: 'dunkel', label: 'Darstellung Dunkel', group: 'Ansicht', icon: 'moon', keywords: 'thema' },
    { id: 'schrift', label: 'Schrift größer', group: 'Ansicht', icon: 'text-height', shortcut: '⌥⌘+' },
  ];

  // ---------- Tastenkürzel ----------
  let kuerzel = $state(true);
  const kuerzelGruppen = [
    {
      title: 'Datei',
      items: [
        { label: 'Neues Projekt', keys: '⌘N' },
        { label: 'Aus ImageVault öffnen', keys: '⌘O' },
        { label: 'An ImageVault geben', keys: '⇧⌘S' },
        { label: 'Exportieren', keys: '⌥⇧⌘W' },
        { label: 'Schließen', keys: '⌘W' },
      ],
    },
    {
      title: 'Ebene',
      items: [
        { label: 'Neue Ebene', keys: '⇧⌘N' },
        { label: 'Duplizieren', keys: '⌘J' },
        { label: 'Gruppe', keys: '⌘G' },
        { label: 'Auf eine Ebene reduzieren', keys: '⌘E' },
        { label: 'Deckkraft 10 bis 100 %', keys: ['1', '…', '0'] },
      ],
    },
    {
      title: 'Auswahl',
      items: [
        { label: 'Alles', keys: '⌘A' },
        { label: 'Aufheben', keys: '⌘D' },
        { label: 'Umkehren', keys: '⇧⌘I' },
        { label: 'Weiche Kante', keys: '⇧F6' },
      ],
    },
    {
      title: 'Ansicht',
      items: [
        { label: 'Vergrößern', keys: '⌘+' },
        { label: 'Verkleinern', keys: '⌘-' },
        { label: 'Lineale', keys: '⌘R' },
        { label: 'Schrift größer', keys: ['⌥', '⌘', '+'] },
        { label: 'Schrift kleiner', keys: ['⌥', '⌘', '-'] },
      ],
    },
  ];
</script>

<Specimen id="atelier/window-frame">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l12">
    <WindowFrame title="Offline-Wissen Titelbild bei 62 % (Buch, RGB/8)" app="Atelier" bind:maximized={gross} onminimize={() => (rahmenText = 'Minimiert')} onclose={() => (rahmenText = 'Schließen gedrückt')} class="h-[13rem]">
      <MenuBar menus={menues.slice(0, 4)} hotkeys={false} label="Menüleiste im Rahmen" />
      <div class="grid grid-cols-[minmax(0,1fr)] flex-1 place-items-center text-at-text-3">Arbeitsfläche</div>
    </WindowFrame>
    <div class="flex flex-wrap items-start gap-at-l12">
      <WindowFrame title="Einstellungen" app="Atelier" active={false} class="h-[6rem] w-[min(26rem,100%)]">
        <div class="grid grid-cols-[minmax(0,1fr)] flex-1 place-items-center text-at-text-3">inaktives Fenster</div>
      </WindowFrame>
      <p class={caption}>{gross ? 'Maximiert' : 'Normal'}{rahmenText ? ` · ${rahmenText}` : ''} · Doppelklick auf die Titelleiste maximiert</p>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/menu-bar" bleed>
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div bind:this={leisteBereich} tabindex="-1" class={[themaKlasse, 'h-[42rem] bg-at-grund text-at-text outline-none @container']} data-at-faktor={String(faktor)} onkeydown={darstellungsTasten}>
    <MenuBar
      menus={menues}
      bind:open={offen}
      shortcuts
      shortcutScope={leisteBereich}
      onblocked={(menu, entry) => (befehl = `${menu}: ${entry.label} gesperrt (${entry.reason})`)}
      appName="Atelier"
      appHref="#el-atelier-menu-bar"
      appTitle="Zu den Projekten"
      onselect={waehle}
    >
      {#snippet start()}
        <IconButton label="Rückgängig" icon="rotate-left" shortcut="⌘Z" />
        <IconButton label="Wiederholen" icon="rotate-right" shortcut="⇧⌘Z" disabled reason="Nichts zum Wiederholen" />
      {/snippet}
      {#snippet end()}
        <span class="inline-flex items-center gap-at-l5 whitespace-nowrap text-at-text-2" title="Absicht des Projekts: Artikelbild Redaktion"><Icon name="newspaper" class="text-at-koralle" /><span class="@max-[75rem]:hidden">Artikelbild Redaktion</span></span>
        <Segmented options={profile} bind:value={profil} label="Profil" />
        <span class="inline-flex items-center gap-at-l5 whitespace-nowrap text-at-text-3" title="Selbsttätig in der Kellerwolke gesichert, 14:32"><Icon name="cloud-arrow-up" class="text-at-gut" /><span class="@max-[75rem]:hidden">Gesichert <span class="font-at-zahl">14:32</span></span></span>
        <Button variant="primary" icon="share-from-square">An ImageVault</Button>
      {/snippet}
    </MenuBar>
    <p class="px-at-l12 pt-[24rem] {caption}">
      Darstellung: {THEMEN[thema]}{thema === 'system' ? ' (wie der Katalog)' : ''} · Schrift <span class="font-at-zahl">{String(faktor).replace('.', ',')}</span> (⌥⌘+ und ⌥⌘- im Muster) ·
      Zuletzt: {befehl || 'noch nichts'} · F10 oder Wahltaste holen den Fokus in die Leiste
    </p>
    <p class="px-at-l12 pt-at-l4 {caption}">
      Kürzel führt die Leiste selbst aus (shortcuts, hier nur im Muster): ins Muster klicken, dann etwa ⌘R für Lineale
      (<span class="font-at-zahl">{lineale ? 'an' : 'aus'}</span>), ⇧⌘N, ⇧F5; gesperrte wie ⇧⌘Z oder ⌘D melden nur ihren Grund.
    </p>
    <div class="flex flex-wrap items-end gap-at-l12 px-at-l12 pt-at-l8">
      <TextInput label="Notiz zum Projekt" bind:value={leisteNotiz} placeholder="hier tippen, dann ⇧F5 oder ⌘R" width="b240" />
      <Button size="sm" icon="window-maximize" iconVariant="regular" onclick={() => (leisteDialog = true)}>Modalen Dialog öffnen</Button>
      <p class={caption}>Im Feld gilt ⇧F5 (inFields), Buchstaben bleiben dem Feld; bei offenem Dialog ruhen alle Kürzel der Leiste. Neue Ebene ist als ⌘⇧N geschrieben und gilt als ⇧⌘N.</p>
    </div>
    <Dialog bind:open={leisteDialog} title="Exportieren" size="rueckfrage">
      <p class="text-at-text-2">Kürzel der Menüleiste lösen jetzt nicht aus, etwa ⌘R oder ⇧F5. Esc schließt.</p>
      {#snippet footer()}<Button variant="primary" onclick={() => (leisteDialog = false)}>Fertig</Button>{/snippet}
    </Dialog>
  </div>
</Specimen>

<Specimen id="atelier/context-menu">
  <div class="flex flex-wrap items-start gap-8">
    <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
      <span class={caption}>Rechtsklick auf das Bild, mit Tastatur Umschalt+F10</span>
      <ContextMenu bind:this={flaecheMenue} items={flaecheKontext} label="Arbeitsfläche" onselect={(e) => (kontextWahl = e.label ?? '')} class="block w-[min(24rem,100%)]">
        <div class="aspect-[1200/630] overflow-hidden shadow-at-leinwand"><Bild bild={bildFuer('b3')} class="size-full object-cover" /></div>
      </ContextMenu>
      <span class="flex flex-wrap items-center gap-at-l6">
        <IconButton label="Mehr zur Fläche" icon="ellipsis" onclick={(e) => flaecheMenue?.openAt(/** @type {HTMLElement} */ (e.currentTarget), { keyboard: e.detail === 0 })} />
        <Button size="sm" onclick={ebenenAmPunkt}>Ebenenmenü am Punkt</Button>
        <span class={caption}>aus dem Programm: unter einem Element oder an einem Punkt</span>
      </span>
      <span class={caption}>Gewählt: {kontextWahl || 'noch nichts'}</span>
    </span>
    <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
      <span class={caption}>offen: Ebene, gesperrt mit Grund, Leitstelle, Untermenüs</span>
      <MenuList variant="kontext" items={ebenenKontext} label="Ebene" onselect={(e) => (kontextWahl = e.label ?? '')} />
    </span>
  </div>
</Specimen>

<Specimen id="atelier/document-tabs" bleed>
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l12 p-6">
    <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
      <span class={caption}>aktiv, hintere, geändert (Punkt), Schließen; schmal rollt der Überlauf waagrecht</span>
      <div class="w-[min(44rem,100%)] bg-at-grund">
        <DocumentTabs tabs={dokumente} bind:value={dokument} onclose={schliesse}>
          {#snippet end()}
            <MenuButton
              label="Alle Dokumente"
              icon="chevron-down"
              iconOnly
              iconSize="xs"
              align="end"
              items={dokumente.map((d) => ({ id: d.id, label: d.name, checked: d.id === dokument }))}
              onselect={(e) => (dokument = e.id ?? dokument)}
            />
          {/snippet}
        </DocumentTabs>
        <div class="grid grid-cols-[minmax(0,1fr)] h-[5rem] place-items-center text-at-text-3">
          {dokumente.find((d) => d.id === dokument)?.name ?? 'Kein Dokument offen'}
        </div>
      </div>
      <span class="flex items-center gap-at-l8">
        <Button size="sm" icon="rotate-left" disabled={dokumente.length === alleDokumente.length} reason="Alle Dokumente sind offen" onclick={() => (dokumente = [...alleDokumente])}>Alle wieder öffnen</Button>
        <span class={caption}>Pfeile wechseln, Entf schließt, Mittelklick schließt</span>
      </span>
    </span>
    <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
      <span class={caption}>gespiegelt als Blattreiter unter einer Tabelle (erstes Blatt ohne Schließen)</span>
      <div class="w-[min(30rem,100%)] bg-at-grund">
        <div class="grid grid-cols-[minmax(0,1fr)] h-[3rem] place-items-center text-at-text-3">Tabelle</div>
        <DocumentTabs tabs={blaetter} bind:value={blatt} placement="bottom" label="Blätter">
          {#snippet end()}<IconButton size="xs" label="Neues Blatt" icon="plus" />{/snippet}
        </DocumentTabs>
      </div>
    </span>
  </div>
</Specimen>

<Specimen id="atelier/status-bar" bleed>
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l12 p-6">
    <StatusBar message={meldung} messageTone={meldungTon} onmessageend={() => (meldung = '')}>
      <StatusItem><NumberField label="Zoom" showLabel={false} bind:value={zoom} unit="%" min={1} max={3200} width="b54" /></StatusItem>
      <StatusItem prio="mittel">Dokument: <span class={STATUS_VALUE}>1200 x 630 px</span></StatusItem>
      <StatusItem prio="nebensache">Ebene: Buch</StatusItem>
      <StatusItem prio="nebensache">X <span class={STATUS_VALUE}>512</span> Y <span class={STATUS_VALUE}>288</span></StatusItem>
      <StatusItem tone="lauf" icon="server"><Progress label="Leitstelle: bild_bearbeiten" value={45} layout="zeile" /></StatusItem>
      {#snippet end()}
        <StatusItem><StatusDot tone="gut">Kellerwolke</StatusDot><StatusDot tone="gut">ImageVault</StatusDot><StatusDot tone="warn">Leitstelle gestört</StatusDot></StatusItem>
        <StatusItem prio="nebensache" icon="chart-simple">Profil Profi</StatusItem>
      {/snippet}
    </StatusBar>
    <span class="flex flex-wrap items-center gap-at-l8">
      <Segmented options={MELDUNG_TOENE} bind:value={meldungTon} label="Ton der Meldung" size="sm" />
      <Button size="sm" onclick={() => (meldung = MELDUNGEN[meldungTon])}>Meldung zeigen</Button>
      <span class={caption}>Ton: {MELDUNG_TOENE.find((t) => t.value === meldungTon)?.label} · die Meldung steht 6 s lang links neben den Verbindungen, normal ohne Symbol.</span>
    </span>
    <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
      <span class={caption}>schmale Statuszeile: erst fallen Nebensachen, dann mittlere Teile weg</span>
      <StatusBar class="w-[min(34rem,100%)]">
        <StatusItem>Zoom <span class={STATUS_VALUE}>62 %</span></StatusItem>
        <StatusItem prio="mittel">Dokument: <span class={STATUS_VALUE}>1200 x 630 px</span></StatusItem>
        <StatusItem prio="nebensache">Ebene: Buch</StatusItem>
        <StatusItem prio="nebensache">R <span class={STATUS_VALUE}>214</span> G <span class={STATUS_VALUE}>132</span> B <span class={STATUS_VALUE}>58</span></StatusItem>
        {#snippet end()}<StatusItem><StatusDot tone="gut">Kellerwolke</StatusDot><StatusDot tone="gefahr">Leitstelle nicht erreichbar</StatusDot></StatusItem>{/snippet}
      </StatusBar>
    </span>
  </div>
</Specimen>

<Specimen id="atelier/status-item" bleed>
  <div class="p-6">
    <StatusBar label="Teile der Statuszeile">
      <StatusItem>Normal <span class={STATUS_VALUE}>1200 x 630 px</span></StatusItem>
      <StatusItem tone="lauf" icon="server">Läuft über die Leitstelle</StatusItem>
      <StatusItem tone="warn" icon="triangle-exclamation">Warnung: Verbindung gestört</StatusItem>
      <StatusItem tone="gefahr" icon="circle-exclamation">Gefahr: nicht erreichbar</StatusItem>
      <StatusItem prio="nebensache">Nebensache, fällt zuerst weg</StatusItem>
    </StatusBar>
  </div>
</Specimen>

<Specimen id="atelier/splitter" bleed>
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l4 p-6">
    <div class="flex h-[18rem] min-w-0 bg-at-grund shadow-[0_0_0_1px_var(--at-rand)]">
      <div class="w-at-spalte flex-none bg-at-leiste shadow-[1px_0_0_var(--at-rand)]"></div>
      <div class="grid grid-cols-[minmax(0,1fr)] min-w-0 flex-1 place-items-center text-at-text-3">Arbeitsfläche</div>
      <Splitter label="Breite der Tafelspalte" bind:size={tafelBreite} min={220} max={420} vorgabe={280} reverse controls="teiler-tafeln" />
      <div id="teiler-tafeln" class="flex min-w-0 flex-none flex-col bg-at-flaeche" style:width="{tafelBreite}px">
        <div class="flex-none overflow-hidden" style:height="{gruppeHoehe}px">
          <Tabs options={[{ value: 'n', label: 'Navigator' }]} value="n" label="Obere Gruppe" />
        </div>
        <Splitter label="Höhe der oberen Tafelgruppe" orientation="horizontal" bind:size={gruppeHoehe} min={60} max={220} vorgabe={140} />
        <div class="min-h-0 flex-1"><Tabs options={[{ value: 'e', label: 'Ebenen' }]} value="e" label="Untere Gruppe" /></div>
      </div>
    </div>
    <p class={caption}>
      Tafelspalte <span class="font-at-zahl">{tafelBreite} px</span> (220 bis 420) · obere Gruppe <span class="font-at-zahl">{gruppeHoehe} px</span> · ziehen,
      Pfeile ±8 px, Umschalt ±32 px, Doppelklick oder Enter setzt zurück
    </p>
  </div>
</Specimen>

{#snippet bereichInhalt(/** @type {string} */ v)}
  {#if v === 'darstellung'}
    <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l8">
      <p class={HEADLINE}>Darstellung</p>
      <FormRow label="Thema">{#snippet children()}<Segmented options={[{ value: 'hell', label: 'Hell' }, { value: 'dunkel', label: 'Dunkel' }, { value: 'system', label: 'System' }]} bind:value={einstThema} label="Thema" />{/snippet}</FormRow>
      <FormRow label="Schrift" help="Gilt für Werkbank und Seiten, ⌥⌘+ und ⌥⌘-">
        {#snippet children()}
          <span class="flex flex-wrap items-center gap-at-l4">
            <Button size="sm" disabled={einstFaktor === 1} reason="Kleinste Stufe" onclick={() => (einstFaktor = einstFaktor === 1.4 ? 1.2 : 1)}>A-</Button>
            <Button size="sm" disabled={einstFaktor === 1.4} reason="Größte Stufe" onclick={() => (einstFaktor = einstFaktor === 1 ? 1.2 : 1.4)}>A+</Button>
            <Button size="sm" onclick={() => (einstFaktor = 1)}>Normal</Button>
            <span class="font-at-zahl">{String(einstFaktor).replace('.', ',')}</span>
          </span>
        {/snippet}
      </FormRow>
      <p class={[HEADLINE, 'pt-at-l6']}>Erfahrung</p>
      <Switch bind:checked={nutzung} label="Nutzung erfassen" state />
    </div>
  {:else if v === 'ablage'}
    <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l8">
      <p class={HEADLINE}>Ablage</p>
      <FormRow label="Ort der Projekte">{#snippet children(f)}<TextInput id={f.id} bind:value={ablageOrt} />{/snippet}</FormRow>
      <FormRow label="Sicherung alle">{#snippet children(f)}<Select id={f.id} bind:value={sicherung} options={[{ value: '1', label: '1 Minute' }, { value: '5', label: '5 Minuten' }, { value: '15', label: '15 Minuten' }]} width="b150" />{/snippet}</FormRow>
      <Alert tone="info">Eine Änderung des Orts verschiebt keine Projekte; neue Projekte landen am neuen Ort.</Alert>
    </div>
  {:else if v === 'leitstelle'}
    <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l8">
      <p class={HEADLINE}>Leitstelle</p>
      <FormRow label="Aufträge senden">{#snippet children()}<Switch bind:checked={leitstelle} label="Aufträge senden" hideLabel disabled reason="Nur für Besitzer des Hauses" />{/snippet}</FormRow>
      <FormRow label="Rechner">{#snippet children(f)}<Select id={f.id} value="auto" options={[{ value: 'auto', label: 'Vorgabe der Leitstelle' }]} disabled reason="Nur für Besitzer des Hauses" />{/snippet}</FormRow>
    </div>
  {:else if v === 'verlauf'}
    <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l8">
      <p class={HEADLINE}>Verlauf</p>
      <SliderRow label="Schritte" bind:value={schritte} min={10} max={200} vorgabe={50} />
      <Checkbox label="Schnappschuss beim Öffnen" checked />
    </div>
  {:else}
    <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l8">
      <p class={HEADLINE}>Tastatur</p>
      <p class="text-at-text-2">Die Übersicht der Kürzel öffnet ⌘/ im Menü Hilfe.</p>
    </div>
  {/if}
{/snippet}

<Specimen id="atelier/preferences-window">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-at-l12">
      <Button icon="gear" onclick={() => (einstellungenEcht = true)}>Einstellungen öffnen …</Button>
      <Button onclick={() => (einstellungen = !einstellungen)}>{einstellungen ? 'Muster schließen' : 'Muster zeigen'}</Button>
      <span class={caption}>Bereich: {einstBereiche.find((b) => b.value === einstBereich)?.label} · suche etwa "dunkel" oder "kürzel"</span>
    </div>
    <div class="relative h-[34rem] overflow-hidden bg-at-grund shadow-[0_0_0_1px_var(--at-rand)]">
      <PreferencesWindow bind:open={einstellungen} areas={einstBereiche} bind:value={einstBereich} preview section={bereichInhalt} />
    </div>
    <PreferencesWindow bind:open={einstellungenEcht} areas={einstBereiche} bind:value={einstBereich} section={bereichInhalt} />
    <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
      <span class={caption}>eingebettet (embedded): ohne Dialog und Fuß, füllt den Platz einer Einstellungsseite</span>
      <div class="h-[26rem] overflow-hidden shadow-[0_0_0_1px_var(--at-rand)]">
        <PreferencesWindow embedded areas={einstBereiche} bind:value={einstBereich} section={bereichInhalt} />
      </div>
    </span>
  </div>
</Specimen>

{#snippet ordner(/** @type {string} */ v)}
  {#if v === 'spalten'}
    <ColumnView root={baum} bind:path={dateiPfad} label="Ordner" class="h-full border-0" />
  {:else if v === 'symbole'}
    <IconView items={projekte} bind:selected={dateiWahl} label="Projekte" class="h-full border-0" />
  {:else}
    <DataGrid columns={spalten} rows={zeilen} label="Projekte" rowNumbers={false} class="h-full" />
  {/if}
{/snippet}
{#snippet dateiFelder()}
  <div class="grid gap-at-l6 @[36rem]:grid-cols-2">
    <FormRow label="Name" error={dateiname.trim() ? undefined : 'Ohne Namen lässt sich nichts sichern'}>{#snippet children(f)}<TextInput id={f.id} describedby={f.describedby} error={f.invalid} bind:value={dateiname} />{/snippet}</FormRow>
    <FormRow label="Format">{#snippet children(f)}<Select id={f.id} bind:value={dateiformat} options={dateiformate} />{/snippet}</FormRow>
  </div>
{/snippet}

<Specimen id="atelier/file-dialog">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-at-l12">
      <Button icon="folder-open" iconVariant="regular" onclick={() => (dateiEcht = true)}>Öffnen …</Button>
      <Button onclick={() => (dateiMuster = !dateiMuster)}>{dateiMuster ? 'Muster schließen' : 'Muster zeigen'}</Button>
      <span class={caption}>{gesichert ? `Gesichert als ${gesichert}` : 'Name leeren sperrt Sichern mit Grund'}</span>
    </div>
    <div class="relative h-[37rem] overflow-hidden bg-at-grund shadow-[0_0_0_1px_var(--at-rand)]">
      <FileDialog
        bind:open={dateiMuster}
        mode="save"
        preview
        path={[{ label: 'Kellerwolke', icon: 'cloud' }, { label: 'Atelier' }, { label: 'Projekte' }]}
        places={orte}
        bind:place={ort}
        bind:view={dateiAnsicht}
        canBack
        confirmDisabled={!dateiname.trim()}
        confirmReason="Erst einen Namen eingeben"
        onconfirm={() => (gesichert = `${dateiname}.${dateiformat}`)}
        browser={ordner}
        fields={dateiFelder}
      />
    </div>
    <FileDialog
      bind:open={dateiEcht}
      mode="open"
      path={[{ label: 'Kellerwolke', icon: 'cloud' }, { label: 'Atelier' }, { label: 'Projekte' }]}
      places={orte}
      bind:place={ort}
      bind:view={dateiAnsicht}
      confirmDisabled={!dateiWahl.length && dateiAnsicht === 'symbole'}
      confirmReason="Erst eine Datei wählen"
      onconfirm={() => ((gesichert = 'geöffnet'), (dateiEcht = false))}
      browser={ordner}
    />
  </div>
</Specimen>

<Specimen id="atelier/sheet-dialog">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-at-l12">
      <Button variant="danger" icon="trash-can" iconVariant="regular" onclick={() => (rueckfrageEcht = true)}>3 Ebenen löschen …</Button>
      <Button onclick={() => (rueckfrage = !rueckfrage)}>{rueckfrage ? 'Muster schließen' : 'Muster zeigen'}</Button>
      <span class={caption}>{rueckfrageText || 'Der Fokus steht zuerst auf Abbrechen; Esc bricht ab.'}</span>
    </div>
    <div class="relative h-[19rem] overflow-hidden bg-at-grund shadow-[0_0_0_1px_var(--at-rand)]">
      <div class="absolute inset-x-8 top-12 bottom-8 overflow-hidden shadow-at-leinwand"><Bild bild={bildFuer('b4')} class="size-full object-cover" /></div>
      <SheetDialog
        bind:open={rueckfrage}
        preview
        tone="danger"
        title="Ebenen löschen?"
        message="4 Ebenen werden gelöscht: Licht, Farbe und zweimal Pfeil (gleicher Pfad, eigene Schlüssel). Rückgängig geht danach noch im Verlauf."
        items={[
          { key: 'ebene-12', label: 'Licht', path: 'Offline-Wissen Titelbild/Korrekturen/Licht', icon: 'sun' },
          { key: 'ebene-13', label: 'Farbe', path: 'Offline-Wissen Titelbild/Korrekturen/Farbe', icon: 'droplet' },
          { key: 'ebene-17', label: 'Pfeil', path: 'Offline-Wissen Titelbild/Formen/Pfeil', icon: 'arrow-right-long' },
          { key: 'ebene-18', label: 'Pfeil', path: 'Offline-Wissen Titelbild/Formen/Pfeil', icon: 'arrow-right-long' },
        ]}
        confirmLabel="4 Ebenen löschen"
        onconfirm={() => (rueckfrageText = 'Gelöscht (Muster)')}
        oncancel={() => (rueckfrageText = 'Abgebrochen')}
      />
      <SheetDialog
        bind:open={rueckfrageEcht}
        title="Datei ersetzen?"
        message="Im Ordner Export liegt schon titelbild.webp. Ersetzen überschreibt sie."
        items={[{ label: 'titelbild.webp', path: 'Kellerwolke/Atelier/Export/titelbild.webp', icon: 'file-image' }]}
        confirmLabel="Ersetzen"
        onconfirm={() => (rueckfrageText = 'Ersetzt')}
        oncancel={() => (rueckfrageText = 'Abgebrochen')}
      />
    </div>
  </div>
</Specimen>

<Specimen id="atelier/command-palette">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-at-l12">
      <Button onclick={() => (suche = !suche)}>{suche ? 'Befehlssuche schließen' : 'Befehlssuche öffnen'}</Button>
      <span class={caption}>{ausgefuehrt ? `Ausgeführt: ${ausgefuehrt}` : 'Tippen, etwa "ebene", dann Pfeile und Enter'}</span>
    </div>
    <div class="relative h-[37rem] overflow-hidden bg-at-grund shadow-[0_0_0_1px_var(--at-rand)]">
      <CommandPalette bind:open={suche} bind:query={sucheText} commands={befehle} preview onrun={(c) => (ausgefuehrt = c.label)} onclose={() => {}} />
    </div>
  </div>
</Specimen>

<Specimen id="atelier/shortcut-list">
  <div class="relative h-[33rem] overflow-hidden bg-at-grund shadow-[0_0_0_1px_var(--at-rand)]">
    <Dialog bind:open={kuerzel} title="Tastenkürzel" size="kuerzel" preview>
      <ShortcutList groups={kuerzelGruppen} />
    </Dialog>
    {#if !kuerzel}<p class="grid h-full place-items-center {caption}"><Button onclick={() => (kuerzel = true)}>Tastenkürzel zeigen</Button></p>{/if}
  </div>
</Specimen>
