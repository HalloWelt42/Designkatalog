<script>
  // Muster der Gruppe Navigation: je Kennung ein Specimen-Block, alle Zustände sofort sichtbar und bedienbar.
  // Werte im Muster stehen auf Deutsch (Lehre 4); Beispielinhalte wie in den Entwürfen (Dokumente, Pfade, Dienste).
  import {
    Navbar,
    DocumentTabs,
    HistoryButtons,
    CommandField,
    NavDropdown,
    Sidebar,
    SidebarSection,
    SidebarItem,
    ViewTabs,
    Breadcrumb,
    StatusBar,
    Tabs,
    Pagination,
    PaginationPages,
    Stepper,
    Toc,
    PhoneHeader,
    PhoneTabBar,
    PhoneMenu,
    Shell,
    IconButton,
    Button,
    Segmented,
    Badge,
    Card,
    ValueField,
    CodeBlock,
    Menu,
    CommandPalette,
    Icon,
  } from '@designkatalog/strukturblick';
  import Specimen from '../Specimen.svelte';

  const note = 'm-0 text-sb-marke text-sb-text-2';
  const caption = 'mb-2 text-sb-klein text-sb-text-2';
  const phoneFrame = 'relative flex w-[24.375rem] max-w-full flex-col overflow-hidden bg-sb-panel sb-lichtkante';

  // ---------- Dokumente ----------
  let docs = $state([
    { id: 'bestellungen', name: 'bestellungen.json', format: 'json' },
    { id: 'kunden', name: 'kunden.csv', format: 'csv', saving: true },
    { id: 'dienste', name: 'dienste.yaml', format: 'yaml' },
  ]);
  let doc = $state('bestellungen');
  const docName = $derived(docs.find((d) => d.id === doc)?.name ?? 'keins');
  let added = 0;
  function addDoc() {
    added += 1;
    const id = `neu-${added}`;
    docs.push({ id, name: `unbenannt-${added}.json`, format: 'json' });
    doc = id;
  }
  /** @param {string} id */
  function closeDoc(id) {
    const index = docs.findIndex((d) => d.id === id);
    docs.splice(index, 1);
    if (doc === id) doc = docs[Math.max(0, index - 1)]?.id ?? '';
  }

  const manyDocs = [
    { id: 'a', name: 'bestellungen.json', format: 'json' },
    { id: 'b', name: 'kunden.csv', format: 'csv' },
    { id: 'c', name: 'dienste.yaml', format: 'yaml' },
    { id: 'd', name: 'tarife-tabelle.json', format: 'json' },
    { id: 'e', name: 'adressen-tab-getrennt.tsv', format: 'tsv' },
    { id: 'f', name: 'katalog.xml', format: 'xml' },
    { id: 'g', name: 'ereignisse.ndjson', format: 'ndjson' },
  ];
  const compareDocs = [
    { id: 'jetzt', name: 'bestellungen.json', format: 'json', involved: /** @type {'now'} */ ('now') },
    { id: 'vorher', name: 'bestellungen-alt.json', icon: 'code-compare', involved: /** @type {'before'} */ ('before') },
    { id: 'kunden', name: 'kunden.csv', format: 'csv' },
  ];

  // Kontextmenü am Reiter (Rechtsklick)
  /** @type {{ x: number, y: number } | null} */
  let tabMenuAt = $state(null);
  let tabMenuFor = $state('');
  let tabMenuOpen = $state(false);
  let tabMenuLast = $state('noch keine');
  /** @param {MouseEvent} event @param {string} id */
  function openTabMenu(event, id) {
    event.preventDefault();
    tabMenuAt = { x: event.clientX, y: event.clientY };
    tabMenuFor = docs.find((d) => d.id === id)?.name ?? '';
    tabMenuOpen = true;
  }
  const tabMenuItems = $derived([
    { label: 'Umbenennen', icon: 'pen', shortcut: 'F2', onselect: () => (tabMenuLast = `${tabMenuFor} umbenennen`) },
    { label: 'Pfad kopieren', icon: 'copy', onselect: () => (tabMenuLast = `Pfad von ${tabMenuFor} kopiert`) },
    { label: 'Herunterladen', icon: 'download', shortcut: '⇧ ⌘ S', onselect: () => (tabMenuLast = `${tabMenuFor} herunterladen`) },
    { separator: true },
    { label: 'Andere schließen', icon: 'xmark', onselect: () => (tabMenuLast = 'Andere Reiter schließen') },
  ]);

  // ---------- Kopfleiste und Palette ----------
  let paletteOpen = $state(false);
  let paletteRan = $state('noch keiner');
  const commands = [
    { id: 'ergebnis', group: 'Zuletzt benutzt', label: 'Ergebnis als Tabelle', description: 'Abfrage: aktuelles Ergebnis in der Tabelle öffnen', icon: 'table', keys: ['⌥', '⌘', 'T'], badge: 'Befehl' },
    { id: 'spalte', group: 'Befehle', label: 'Tabellenspalte einfügen', description: 'Neue Spalte rechts der gewählten', icon: 'table-columns', keys: ['⌥', '⌘', '→'], badge: 'Befehl' },
    { id: 'laden', group: 'Befehle', label: 'Tabelle herunterladen', description: 'Als CSV mit Semikolon, UTF-8', icon: 'file-arrow-down', keys: ['⇧', '⌘', 'S'] },
    { id: 'tarife', group: 'Dokumente', label: 'tarife-tabelle.json', description: 'Schnittstellen, Ablage auf dem Server', icon: 'file-code', badge: 'JSON' },
    { id: 'ansicht', group: 'Ansichten', label: 'Tabelle', description: 'Gleich aufgebaute Listen als Zeilen und Spalten', icon: 'table', keys: ['⌘', '3'] },
    { id: 'rezept', group: 'Rezepte', label: 'Tabs zu Semikolon', description: 'Tab-getrennte Datei in CSV mit Semikolon umbauen', icon: 'scroll', meta: '3 Schritte' },
  ];

  // ---------- Menü der Kopfleiste ----------
  let storage = $state('server');
  const storageNames = { server: 'Ablage auf dem Server', browser: 'Nur in diesem Browser' };
  const storageItems = $derived([
    { label: 'Ablage auf dem Server', icon: 'server', badge: storage === 'server' ? 'aktiv' : undefined, onselect: () => (storage = 'server') },
    { label: 'Nur in diesem Browser', icon: 'globe', badge: storage === 'browser' ? 'aktiv' : undefined, onselect: () => (storage = 'browser') },
    { separator: true },
    { label: 'Ablage verwalten', icon: 'folder-open', onselect: () => {} },
  ]);
  let columns = $state({ nr: true, name: true, plz: true, ort: true, email: false, telefon: false });
  const columnCount = $derived(Object.values(columns).filter(Boolean).length);
  const columnItems = $derived(
    Object.entries(columns).map(([key, on]) => ({ label: key, checked: on, onselect: () => (columns[/** @type {keyof typeof columns} */ (key)] = !on) })),
  );

  // ---------- Leiste ----------
  let sidebarActive = $state('bestellungen');
  const sidebarNames = {
    bestellungen: 'bestellungen.json',
    kunden: 'kunden.csv',
    dienste: 'dienste.yaml',
    import: 'Kundenimport',
    validieren: 'Validieren',
    bereinigen: 'Bereinigen',
    ki: 'Mit KI',
    rezept: 'Shopexport säubern',
  };

  // ---------- Ansichten ----------
  const views = [
    { value: 'baum', label: 'Baum', icon: 'folder-tree' },
    { value: 'editor', label: 'Editor', icon: 'code' },
    { value: 'tabelle', label: 'Tabelle', icon: 'table' },
    { value: 'statistik', label: 'Statistik', icon: 'chart-column' },
    { value: 'struktur', label: 'Struktur', icon: 'diagram-project' },
    { value: 'graph', label: 'Graph', icon: 'circle-nodes' },
    { value: 'vergleich', label: 'Vergleich', icon: 'code-compare' },
  ];
  let view = $state('baum');
  const viewName = $derived(views.find((v) => v.value === view)?.label);
  let toolOpen = $state(true);
  let toolView = $state('tabelle');

  // ---------- Pfad ----------
  const path = [{ label: '$' }, { label: 'bestellungen' }, { label: '[1]' }, { label: 'positionen' }, { label: '[0]' }, { label: 'preis' }];
  let crumb = $state('preis');

  // ---------- Reiter ----------
  const areas = [
    { value: 'anzeige', label: 'Anzeige', icon: 'font' },
    { value: 'ki', label: 'KI', icon: 'wand-magic-sparkles' },
    { value: 'grenzen', label: 'Grenzen', icon: 'gauge' },
    { value: 'ablage', label: 'Ablage', icon: 'server' },
    { value: 'ueber', label: 'Über', icon: 'circle-info' },
  ];
  let area = $state('anzeige');
  const areaText = {
    anzeige: 'Thema, Schriftstufe und Dichte der Oberfläche. Gilt auf diesem Gerät.',
    ki: 'Welcher Dienst Vorschläge macht und wie lange er rechnen darf.',
    grenzen: 'Größte Datei, größte Tiefe und Zeilen je Seite in der Tabelle.',
    ablage: 'Wo Dokumente liegen und wie oft sie abgelegt werden.',
    ueber: 'Fassung, Bauart, Formate und Schriften.',
  };
  let theme = $state('mittelton');
  const themes = [
    { value: 'mittelton', label: 'Mittelton' },
    { value: 'dunkel', label: 'Dunkel' },
    { value: 'system', label: 'System' },
  ];
  const themeNames = { mittelton: 'Mittelton', dunkel: 'Dunkel', system: 'System' };

  // ---------- Blättern ----------
  let rowsPage = $state(1);
  let orderPage = $state(2);
  let page = $state(5);

  // ---------- Schritte ----------
  const steps = [
    { label: 'Datei', description: 'kunden.csv gewählt' },
    { label: 'Spalten', description: '8 von 8 erkannt' },
    { label: 'Typen', description: 'Zahl, Text, Datum' },
    { label: 'Vorschau', description: 'Stichprobe prüfen' },
    { label: 'Übernehmen', description: 'Als neues Dokument' },
  ];
  let step = $state(2);
  const recipeSteps = [
    { label: 'Spalten prüfen', description: 'Alle 6 Spalten vorhanden' },
    { label: 'Vorschau je Schritt', description: '3 Schritte, einer übersprungen' },
    { label: 'Ergebnis übernehmen', description: 'Als neues Dokument oder ins Dokument' },
  ];
  let recipeStep = $state(1);

  // ---------- Inhaltsverzeichnis ----------
  const toc = [
    { id: 'pfade', label: 'Pfade und Ausdrücke' },
    { id: 'filter', label: 'Filter mit select', level: 1 },
    { id: 'gruppen', label: 'Gruppieren mit group_by', level: 1 },
    { id: 'beispiele', label: 'Beispiele' },
    { id: 'grenzen', label: 'Grenzen der Abfrage' },
  ];
  let tocValue = $state('filter');
  const tocName = $derived(toc.find((t) => t.id === tocValue)?.label);

  // ---------- Telefon ----------
  const phoneTabs = [
    { value: 'dokumente', label: 'Dokumente', icon: 'folder-open' },
    { value: 'ansehen', label: 'Ansehen', icon: 'folder-tree' },
    { value: 'suchen', label: 'Suchen', icon: 'magnifying-glass' },
    { value: 'mehr', label: 'Mehr', icon: 'ellipsis' },
  ];
  let phoneTab = $state('ansehen');
  const phoneTabName = $derived(phoneTabs.find((t) => t.value === phoneTab)?.label);
  let phoneUndone = $state(false);
  let phoneSize = $state('mittel');
  let phoneTheme = $state('mittelton');
  const sizeNames = { klein: 'Klein', mittel: 'Mittel', gross: 'Groß' };
  const menuGroups = $derived([
    {
      title: 'Verlauf',
      items: [
        {
          icon: 'pen',
          label: phoneUndone ? 'Preis wieder 2.49' : 'Preis 2.49 auf 2.59',
          meta: 'bestellungen.json, vor 1 Minute',
          action: phoneUndone ? undefined : { label: 'Rückgängig', icon: 'rotate-left', onclick: () => (phoneUndone = true) },
        },
        { icon: 'clock-rotate-left', label: 'Ganzer Verlauf', count: 14, onselect: () => {} },
      ],
    },
    {
      title: 'Rezepte',
      items: [
        { icon: 'scroll', label: 'Shopexport säubern', meta: '5 Schritte', onselect: () => {} },
        { icon: 'scroll', label: 'PLZ fünfstellig', meta: '2 Schritte', onselect: () => {} },
      ],
    },
    {
      title: 'Anzeige',
      items: [
        {
          kind: /** @type {'setting'} */ ('setting'),
          icon: 'text-height',
          label: 'Schriftstufe',
          options: [
            { value: 'klein', label: 'Klein' },
            { value: 'mittel', label: 'Mittel' },
            { value: 'gross', label: 'Groß' },
          ],
          value: phoneSize,
          onchange: (/** @type {string} */ v) => (phoneSize = v),
        },
        {
          kind: /** @type {'setting'} */ ('setting'),
          icon: 'circle-half-stroke',
          label: 'Thema',
          options: [
            { value: 'mittelton', label: 'Mittelton' },
            { value: 'dunkel', label: 'Dunkel' },
          ],
          value: phoneTheme,
          onchange: (/** @type {string} */ v) => (phoneTheme = v),
        },
      ],
    },
  ]);

  // ---------- Schale ----------
  let shellInspector = $state(true);
  let shellNarrowInspector = $state(true);
  let shellView = $state('baum');
  const sample = `{
  "shop": "Hofladen am Markt",
  "stand": "2026-11-10T08:15:00+01:00",
  "bestellungen": [
    { "nr": "B-24017", "positionen": 2 },
    { "nr": "B-24018", "positionen": 3 }
  ]
}`;
</script>

{#snippet sidebarContent(/** @type {boolean} */ interactive)}
  <SidebarSection title="Ablage auf dem Server">
    {#snippet action()}<IconButton icon="folder-open" label="Ablage öffnen" variant="quiet" size="sm" />{/snippet}
    {#each [['bestellungen', 'file-code', 'json'], ['kunden', 'table', 'csv'], ['dienste', 'file-lines', 'yaml']] as [key, icon, format] (key)}
      <SidebarItem
        label={sidebarNames[/** @type {keyof typeof sidebarNames} */ (key)]}
        {icon}
        {format}
        active={sidebarActive === key}
        onclick={interactive ? () => (sidebarActive = key) : undefined}
      />
    {/each}
    <SidebarItem label="Kundenimport" icon="folder" count={12} countLabel="Dokumente" active={sidebarActive === 'import'} onclick={interactive ? () => (sidebarActive = 'import') : undefined} />
  </SidebarSection>
  <SidebarSection title="Prüfen und umbauen">
    <SidebarItem label="Validieren" icon="clipboard-check" active={sidebarActive === 'validieren'} onclick={interactive ? () => (sidebarActive = 'validieren') : undefined} />
    <SidebarItem label="Bereinigen" icon="broom" active={sidebarActive === 'bereinigen'} onclick={interactive ? () => (sidebarActive = 'bereinigen') : undefined} />
    <SidebarItem label="Reparieren" icon="screwdriver-wrench" disabled title="Keine Zeile ist beschädigt" />
  </SidebarSection>
  <SidebarSection title="Erzeugen">
    <SidebarItem label="Mit KI" icon="wand-magic-sparkles" dot="good" dotLabel="KI-Dienst bereit" active={sidebarActive === 'ki'} onclick={interactive ? () => (sidebarActive = 'ki') : undefined} />
  </SidebarSection>
  <SidebarSection title="Rezepte">
    {#snippet action()}<IconButton icon="list" label="Alle Rezepte" variant="quiet" size="sm" />{/snippet}
    <SidebarItem label="Shopexport säubern" icon="scroll" count={5} countLabel="Schritte" active={sidebarActive === 'rezept'} onclick={interactive ? () => (sidebarActive = 'rezept') : undefined} />
  </SidebarSection>
{/snippet}

{#snippet headActions(/** @type {boolean} */ shortcut)}
  <HistoryButtons undo="Preis geändert" count={14} />
  <CommandField {shortcut} expanded={paletteOpen} onopen={() => (paletteOpen = true)} />
  <IconButton icon="gear" label="Einstellungen" />
{/snippet}

<Specimen id="strukturblick/navbar">
  <div class="space-y-6">
    <div>
      <p class={caption}>Volle Breite der Musterfläche</p>
      <Navbar>
        {#snippet tabs()}<DocumentTabs items={docs} bind:value={doc} onclose={closeDoc} onadd={addDoc} />{/snippet}
        {#snippet actions()}{@render headActions(false)}{/snippet}
      </Navbar>
    </div>
    <div>
      <p class={caption}>Container unter 68,75rem (Tablet): Marke mit Namen, Verlauf ohne Text, Befehlsfeld nur Lupe und Tasten</p>
      <div class="w-[50rem] max-w-full">
        <Navbar>
          {#snippet tabs()}<DocumentTabs items={docs} bind:value={doc} onclose={closeDoc} onadd={addDoc} />{/snippet}
          {#snippet actions()}{@render headActions(false)}{/snippet}
        </Navbar>
      </div>
    </div>
    <div>
      <p class={caption}>Container unter 30rem: Marke nur als Symbol</p>
      <div class="w-[28rem] max-w-full">
        <Navbar>
          {#snippet actions()}{@render headActions(false)}{/snippet}
        </Navbar>
      </div>
    </div>
    <p class={note}>Gewählt: {docName}. Das Befehlsfeld öffnet die Befehlspalette.</p>
  </div>
</Specimen>

<Specimen id="strukturblick/document-tabs">
  <div class="space-y-5">
    <div>
      <p class={caption}>Ruhe, gewählt, wird abgelegt (Punkt), Schließen, neues Dokument; Rechtsklick öffnet das Kontextmenü</p>
      <div class="flex h-(--sb-kopf-hoehe) bg-sb-leiste px-3 sb-erhaben-flach">
        <DocumentTabs items={docs} bind:value={doc} onclose={closeDoc} onadd={addDoc} oncontextmenu={openTabMenu} />
      </div>
    </div>
    <div>
      <p class={caption}>Im Vergleich beteiligt: Jetzt mit Akzentstrich, Vorher in der Zweitfarbe</p>
      <div class="flex h-(--sb-kopf-hoehe) bg-sb-leiste px-3 sb-erhaben-flach">
        <DocumentTabs items={compareDocs} value="jetzt" />
      </div>
    </div>
    <div>
      <p class={caption}>Zu viele Reiter rollen waagrecht ohne sichtbare Leiste</p>
      <div class="flex h-(--sb-kopf-hoehe) w-[36rem] max-w-full bg-sb-leiste px-3 sb-erhaben-flach">
        <DocumentTabs items={manyDocs} value="d" />
      </div>
    </div>
    <p class={note}>Gewählt: {docName} · Pfeiltasten wandern, Entf schließt · Letzte Menüwahl: {tabMenuLast}</p>
  </div>
  {#if tabMenuOpen}
    <Menu bind:open={tabMenuOpen} at={tabMenuAt} title={tabMenuFor} items={tabMenuItems} />
  {/if}
</Specimen>

<Specimen id="strukturblick/history-buttons">
  <div class="flex flex-wrap items-center gap-8">
    <div>
      <p class={caption}>Mit Vorgang, Wiederholen möglich</p>
      <HistoryButtons undo="Preis geändert" redo="artikel getrimmt" count={14} />
    </div>
    <div>
      <p class={caption}>Nichts zu wiederholen</p>
      <HistoryButtons undo="Preis geändert" count={3} />
    </div>
    <div>
      <p class={caption}>Neues Dokument, beides gesperrt</p>
      <HistoryButtons count={0} />
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/command-field">
  <div class="flex flex-wrap items-end gap-8">
    <div>
      <p class={caption}>Ruhe (Klick oder ⌘ K öffnet die Palette)</p>
      <CommandField onopen={() => (paletteOpen = true)} />
    </div>
    <div>
      <p class={caption}>Offen</p>
      <CommandField expanded shortcut={false} />
    </div>
  </div>
  <p class="{note} mt-4">Zuletzt ausgeführt: {paletteRan}</p>
  <CommandPalette bind:open={paletteOpen} items={commands} onrun={(item) => (paletteRan = item.label)} />
</Specimen>

<Specimen id="strukturblick/nav-dropdown">
  <div>
    <div class="flex flex-wrap items-center gap-3 bg-sb-panel px-3 py-2 sb-linie-unten">
      <NavDropdown label={storageNames[/** @type {keyof typeof storageNames} */ (storage)]} icon="server" items={storageItems} align="start" />
      <NavDropdown label="Spalten" icon="table-columns" count="{columnCount}/6" items={columnItems} title="Sichtbare Spalten" />
    </div>
    <p class="{note} mt-3">Gewählt: {storageNames[/** @type {keyof typeof storageNames} */ (storage)]} · Sichtbare Spalten: {columnCount} von 6</p>
  </div>
</Specimen>

<Specimen id="strukturblick/sidebar">
  <div class="flex flex-wrap items-start gap-6">
    <div>
      <p class={caption}>Volle Leiste</p>
      <Sidebar footer="Strukturblick 2.0.0" class="h-[36rem] w-(--sb-leiste-breite)">
        {@render sidebarContent(true)}
      </Sidebar>
    </div>
    <div>
      <p class={caption}>Schmal (56 px), nur Symbole</p>
      <Sidebar footer="Strukturblick 2.0.0" class="h-[36rem] w-14">
        {@render sidebarContent(true)}
      </Sidebar>
    </div>
    <p class={note}>Gewählt: {sidebarNames[/** @type {keyof typeof sidebarNames} */ (sidebarActive)]}</p>
  </div>
</Specimen>

<Specimen id="strukturblick/sidebar-section">
  <div class="flex w-(--sb-leiste-breite) flex-col bg-sb-leiste px-2 pb-3 sb-verlauf">
    <SidebarSection title="Ablage auf dem Server">
      {#snippet action()}<IconButton icon="folder-open" label="Ablage öffnen" variant="quiet" size="sm" />{/snippet}
      <SidebarItem label="bestellungen.json" icon="file-code" format="json" active />
      <SidebarItem label="Schnittstellen" icon="folder" count={7} />
    </SidebarSection>
    <SidebarSection title="Nachschlagen">
      <SidebarItem label="Lexikon" icon="book-open" />
    </SidebarSection>
  </div>
</Specimen>

<Specimen id="strukturblick/sidebar-item">
  <div class="flex w-(--sb-leiste-breite) flex-col gap-0.5 bg-sb-leiste p-2 sb-verlauf">
    <SidebarItem label="Ruhe: dienste.yaml" icon="file-lines" format="yaml" />
    <SidebarItem label="Gewählt: bestellungen.json" icon="file-code" format="json" active />
    <SidebarItem label="Ordner mit Anzahl" icon="folder" count={12} />
    <SidebarItem label="Mit Lampe" icon="wand-magic-sparkles" dot="good" dotLabel="Bereit" />
    <SidebarItem label="Lampe warn" icon="server" dot="warn" dotLabel="Wird abgelegt" />
    <SidebarItem label="Gesperrt" icon="screwdriver-wrench" disabled />
    <SidebarItem label="Ein sehr langer Dokumentname, der gekürzt wird.json" icon="file-code" format="json" />
    <SidebarItem label="Mit wrap bricht ein langer Name um.json" icon="file-code" format="json" wrap />
  </div>
</Specimen>

<Specimen id="strukturblick/view-tabs">
  <div class="space-y-4">
    <div class="bg-sb-panel">
      <ViewTabs {views} bind:value={view} />
    </div>
    <div class="bg-sb-panel">
      <ViewTabs
        {views}
        bind:value={toolView}
        tool={toolOpen ? { value: 'bereinigen', label: 'Bereinigen', icon: 'broom' } : null}
        onclosetool={() => (toolOpen = false)}
        onchange={() => (toolOpen = false)}
      >
        {#snippet end()}
          {#if !toolOpen}<Button size="sm" icon="broom" onclick={() => (toolOpen = true)}>Werkzeug öffnen</Button>{/if}
        {/snippet}
      </ViewTabs>
    </div>
    <div class="flex flex-wrap items-start gap-4">
      <div class="w-[36rem] max-w-full bg-sb-panel">
        <p class="m-0 px-3 pt-2 text-sb-marke text-sb-text-3">Container 36rem: nur der gewählte Teil mit Namen</p>
        <ViewTabs {views} bind:value={view} />
      </div>
      <div class="w-[22rem] max-w-full bg-sb-panel">
        <p class="m-0 px-3 pt-2 text-sb-marke text-sb-text-3">Container 22rem: nur Symbole</p>
        <ViewTabs {views} bind:value={view} />
      </div>
    </div>
    <p class={note}>Gewählt: {viewName} · Werkzeug: {toolOpen ? 'Bereinigen offen' : 'keins offen'}</p>
  </div>
</Specimen>

<Specimen id="strukturblick/breadcrumb">
  <div class="space-y-4">
    <div>
      <p class={caption}>In der Werkzeugzeile: Wurzel links, Rest rechtsbündig</p>
      <div class="flex bg-sb-panel px-3 py-2 sb-linie-unten">
        <Breadcrumb items={path} split onselect={(item) => (crumb = item.label)} class="flex-1" />
      </div>
    </div>
    <div>
      <p class={caption}>Ordnerpfad, linksbündig</p>
      <div class="flex bg-sb-panel px-3 py-2">
        <Breadcrumb items={[{ label: 'Ablage' }, { label: 'Schnittstellen' }, { label: 'Kundenimport' }]} label="Ordner" />
      </div>
    </div>
    <div>
      <p class={caption}>Zu lang für 22rem: vorn gekürzt, das Ende bleibt sichtbar</p>
      <div class="flex w-[22rem] max-w-full bg-sb-panel px-3 py-2">
        <Breadcrumb items={path} split />
      </div>
    </div>
    <p class={note}>Zuletzt gewählt: {crumb}</p>
  </div>
</Specimen>

<Specimen id="strukturblick/breadcrumb-phone">
  <div class={phoneFrame}>
    <PhoneHeader title="preis" onback={() => {}} />
    <Breadcrumb variant="phone" items={[{ label: '$' }, { label: 'bestellungen' }, { label: '[1]' }, { label: 'positionen' }, { label: '[0]' }, { label: 'preis' }]} />
    <p class="m-0 px-3 py-3 text-sb-klein text-sb-text-3">Beim Öffnen steht das Ende im Blick; nach links rollen zeigt die Wurzel.</p>
  </div>
</Specimen>

<Specimen id="strukturblick/status-bar">
  <div class="space-y-3">
    <StatusBar
      format="json"
      size="412 KB"
      revision={14}
      check={{ tone: 'good', label: 'Keine Fehler' }}
      storage={{ tone: 'good', label: 'Abgelegt auf dem Server vor 3 s' }}
      services={[{ tone: 'good', label: 'KI-Dienst' }]}
      version="2.0.0"
    />
    <StatusBar
      format="csv"
      size="186 KB"
      revision={9}
      check={{ tone: 'warn', label: '3 doppelte Kundennummern' }}
      storage={{ tone: 'warn', label: 'Wird auf dem Server abgelegt' }}
      services={[{ tone: 'good', label: 'KI-Dienst' }]}
      version="2.0.0"
    />
    <StatusBar
      format="yaml"
      size="8 KB"
      revision={2}
      check={{ tone: 'error', label: '1 Fehler, 1 Warnung' }}
      storage={{ offline: true, label: 'Ohne Server, alles im Browser' }}
      version="2.0.0"
    />
    <div class="w-[34rem] max-w-full">
      <p class={caption}>Zu schmal: ganze Teile rutschen in eine zweite Zeile, nichts wird abgeschnitten</p>
      <StatusBar
        format="json"
        size="412 KB"
        revision={14}
        check={{ tone: 'good', label: 'Keine Fehler' }}
        storage={{ tone: 'good', label: 'Abgelegt auf dem Server vor 3 s' }}
        version="2.0.0"
      />
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/tabs">
  <Tabs options={areas} bind:value={area} label="Bereiche der Einstellungen">
    {#snippet end()}
      <span class="inline-flex min-w-0 items-center gap-1 font-sb-mono text-sb-klein whitespace-nowrap text-sb-text-3"
        ><Icon name="link" />/einstellungen/{area}</span
      >
    {/snippet}
    {#snippet panel(value)}
      <h3 class="m-0 text-sb-titel font-semibold">{areas.find((a) => a.value === value)?.label}</h3>
      <p class="mt-1 mb-3 text-sb-klein text-sb-text-3">{areaText[/** @type {keyof typeof areaText} */ (value)]}</p>
      {#if value === 'anzeige'}
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span class="font-semibold">Thema</span>
          <Segmented options={themes} bind:value={theme} label="Thema" />
          <Badge tone="second" icon="desktop">gilt auf diesem Gerät</Badge>
        </div>
      {/if}
    {/snippet}
  </Tabs>
  <p class="{note} mt-3">Gewählt: {areas.find((a) => a.value === area)?.label} · Thema: {themeNames[/** @type {keyof typeof themeNames} */ (theme)]}</p>
  <div class="mt-5 w-[24.5rem] max-w-full">
    <p class={caption}>Telefon, size lg: Reiter 40 px mit 44 px Trefferfläche, teilen sich die Breite</p>
    <Tabs options={areas} bind:value={area} label="Bereiche der Einstellungen, Telefon" size="lg">
      {#snippet panel(value)}
        <h3 class="m-0 text-sb-titel font-semibold">{areas.find((a) => a.value === value)?.label}</h3>
        <p class="mt-1 mb-0 text-sb-klein text-sb-text-3">{areaText[/** @type {keyof typeof areaText} */ (value)]}</p>
      {/snippet}
    </Tabs>
  </div>
</Specimen>

<Specimen id="strukturblick/pagination">
  <div class="flex flex-wrap items-start gap-8">
    <div>
      <p class={caption}>Rechner, erste Seite: zurück gesperrt</p>
      <div class="bg-sb-panel">
        <Pagination bind:page={rowsPage} pages={16}>
          {#snippet status(p)}
            Zeilen <span class="font-sb-mono">{(p - 1) * 12 + 1}</span> bis <span class="font-sb-mono">{Math.min(p * 12, 184)}</span> von
            <span class="font-sb-mono">184</span>
          {/snippet}
        </Pagination>
      </div>
    </div>
    <div>
      <p class={caption}>Telefon, 44 px Tippfläche</p>
      <div class="w-[24.375rem] max-w-full bg-sb-panel">
        <Pagination bind:page={orderPage} pages={128} variant="phone" prevLabel="Vorige Bestellung" nextLabel="Nächste Bestellung">
          {#snippet status(p, n)}Bestellung <span class="font-sb-mono">{p}</span> von <span class="font-sb-mono">{n}</span>{/snippet}
        </Pagination>
      </div>
    </div>
    <div>
      <p class={caption}>Letzte Seite: weiter gesperrt</p>
      <div class="bg-sb-panel"><Pagination page={9} pages={9} /></div>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/pagination-pages">
  <div class="space-y-3">
    <PaginationPages bind:page pages={24} />
    <PaginationPages page={1} pages={5} />
    <p class={note}>Gewählt: Seite {page} von 24</p>
  </div>
</Specimen>

<Specimen id="strukturblick/stepper">
  <div class="grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-6">
    <div class="bg-sb-panel-2 p-3 sb-lichtkante">
      <p class={caption}>Waagrecht: erledigt, aktuell, offen; erledigte sind anwählbar</p>
      <Stepper {steps} current={step} label="Import" onselect={(i) => (step = i)} />
      <div class="mt-3 flex gap-2">
        <Button size="sm" icon="arrow-left" disabled={step === 0} onclick={() => (step -= 1)}>Zurück</Button>
        <Button size="sm" variant="primary" disabled={step === steps.length - 1} onclick={() => (step += 1)}>Weiter</Button>
      </div>
    </div>
    <div class="bg-sb-panel-2 p-3 sb-lichtkante">
      <p class={caption}>Senkrecht wie beim Rezept anwenden</p>
      <Stepper steps={recipeSteps} current={recipeStep} orientation="vertical" label="Rezept anwenden" onselect={(i) => (recipeStep = i)} />
    </div>
  </div>
  <p class="{note} mt-3">Gewählt: Schritt {step + 1} {steps[step].label} · Rezept: Schritt {recipeStep + 1}</p>
</Specimen>

<Specimen id="strukturblick/toc">
  <div class="flex flex-wrap items-start gap-6">
    <div class="w-[17rem] bg-sb-leiste p-2 sb-verlauf">
      <Toc items={toc} bind:value={tocValue} />
    </div>
    <p class={note}>Aktueller Abschnitt: {tocName}</p>
  </div>
</Specimen>

<Specimen id="strukturblick/phone-header">
  <div class="flex flex-wrap items-start gap-6">
    <div class={phoneFrame}>
      <PhoneHeader title="kunden.csv" onback={() => {}}>
        {#snippet action()}<IconButton icon="sliders" label="Filter und Sortierung" variant="quiet" size="lg" />{/snippet}
      </PhoneHeader>
    </div>
    <div class={phoneFrame}>
      <PhoneHeader title="Dokumente">
        {#snippet action()}<IconButton icon="plus" label="Datei öffnen" size="lg" />{/snippet}
      </PhoneHeader>
    </div>
    <div class={phoneFrame}>
      <PhoneHeader title="adressen-tab-getrennt-mit-langem-namen.tsv" onback={() => {}} />
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/phone-tab-bar">
  <div class="space-y-2">
    <div class={phoneFrame}>
      <p class="m-0 px-3 py-6 text-center text-sb-klein text-sb-text-3">Inhalt: {phoneTabName}</p>
      <PhoneTabBar items={phoneTabs} bind:value={phoneTab} />
    </div>
    <p class={note}>Gewählt: {phoneTabName}</p>
  </div>
</Specimen>

<Specimen id="strukturblick/phone-menu">
  <div class="flex flex-wrap items-start gap-6">
    <div class={phoneFrame}>
      <PhoneHeader title="Mehr" />
      <PhoneMenu groups={menuGroups} />
      <PhoneTabBar items={phoneTabs} value="mehr" />
    </div>
    <p class={note}>Schriftstufe: {sizeNames[/** @type {keyof typeof sizeNames} */ (phoneSize)]} · Thema: {themeNames[/** @type {keyof typeof themeNames} */ (phoneTheme)]}</p>
  </div>
</Specimen>

{#snippet shellDemo(/** @type {boolean} */ narrow)}
  <Shell class="h-[40rem]" bind:inspectorOpen={() => (narrow ? shellNarrowInspector : shellInspector), (v) => (narrow ? (shellNarrowInspector = v) : (shellInspector = v))}>
    {#snippet header()}
      <Navbar>
        {#snippet tabs()}<DocumentTabs items={docs} bind:value={doc} onclose={closeDoc} onadd={addDoc} />{/snippet}
        {#snippet actions()}{@render headActions(false)}{/snippet}
      </Navbar>
    {/snippet}
    {#snippet sidebar()}
      <Sidebar footer="Strukturblick 2.0.0">{@render sidebarContent(true)}</Sidebar>
    {/snippet}
    {#snippet main(inspectorToggle)}
      <ViewTabs {views} bind:value={shellView}>
        {#snippet end()}{@render inspectorToggle()}{/snippet}
      </ViewTabs>
      <div class="flex min-w-0 px-3 py-2 sb-linie-unten"><Breadcrumb items={path} split class="flex-1" /></div>
      <div class="min-h-0 flex-1 overflow-auto p-3"><CodeBlock code={sample} lang="json" /></div>
    {/snippet}
    {#snippet inspector()}
      <div class="flex flex-col gap-3 pt-3">
        <Card title="Gewählt">
          {#snippet aside()}<Badge>Zahl</Badge>{/snippet}
          <ValueField>2.59</ValueField>
        </Card>
        <Card title="Pfad kopieren">
          <ValueField size="klein">.bestellungen[1].positionen[0].preis</ValueField>
        </Card>
      </div>
    {/snippet}
    {#snippet footer()}
      <StatusBar
        format="json"
        size="412 KB"
        revision={14}
        check={{ tone: 'good', label: 'Keine Fehler' }}
        storage={{ tone: 'good', label: 'Abgelegt vor 3 s' }}
        version="2.0.0"
      />
    {/snippet}
  </Shell>
{/snippet}

<Specimen id="strukturblick/shell" bleed>
  <div class="space-y-6">
    {@render shellDemo(false)}
    <div class="px-6 pb-6">
      <p class={caption}>Container 52rem: Leiste nur Symbole, Inspektor als Tafel über dem Inhalt (Knopf rechts im Ansichtskopf, Escape schließt)</p>
      <div class="w-[52rem] max-w-full">{@render shellDemo(true)}</div>
      <p class="{note} mt-3">Inspektor als Tafel: {shellNarrowInspector ? 'offen' : 'zu'}</p>
    </div>
  </div>
</Specimen>
