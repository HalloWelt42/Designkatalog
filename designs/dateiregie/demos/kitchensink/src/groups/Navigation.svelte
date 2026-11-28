<script>
  // Muster der Gruppe Navigation (Vorgabe B2 bis B6, 5.3 und Abschnitt 4). Rahmen mit fester Breite zeigen die
  // Containerabfragen (Kopfleiste, Seitenreiter, Schritte), der Telefonrahmen die Teile der Webfassung.
  import {
    Navbar,
    NavDropdown,
    NavItem,
    Sidebar,
    SidebarSection,
    RootFolder,
    FolderTree,
    Stepper,
    Tabs,
    Breadcrumb,
    Pagination,
    Toc,
    PhoneHeader,
    PhoneTabBar,
    PhoneMore,
    Drawer,
    Surface,
    Icon,
    LABEL,
  } from '@designkatalog/dateiregie';
  import Specimen from '../Specimen.svelte';

  const caption = 'mb-2 text-dr-marke text-dr-text-2';
  const said = 'text-dr-marke text-dr-text-2';
  const frame = 'overflow-hidden rounded-dr-r3 border border-dr-rand';
  const phone = 'relative mx-auto flex h-[40rem] w-[24.375rem] max-w-full flex-col overflow-hidden rounded-dr-r3 border border-dr-rand bg-dr-hg';

  // Kopfleiste
  const STATUS = {
    bereit: { tone: 'gut', label: 'Leitstelle bereit', hint: 'Klicken prüft erneut.' },
    fehlt: { tone: 'fehler', label: 'Leitstelle fehlt', hint: 'Ohne Leitstelle bleiben Filter und Regel von Hand nutzbar.' },
    modell: { tone: 'warn', label: 'Modell fehlt', hint: 'Das gewählte Modell ist nicht geladen.' },
    prueft: { tone: 'info', label: 'Leitstelle wird geprüft', disabled: true },
  };
  const tools = [
    { id: 'verlauf', label: 'Verlauf', icon: 'clock-rotate-left', hint: 'Alle Umbenennungen in diesem Stammordner', shortcut: '⌘⇧H' },
    { id: 'vorlagen', label: 'Vorlagen', icon: 'bookmark', iconVariant: 'regular', hint: 'Gespeicherte Anweisungen in Profilen', shortcut: '⌘⇧V' },
    { id: 'einstellungen', label: 'Einstellungen', icon: 'sliders', hint: 'Darstellung und Leitstelle', shortcut: '⌘,' },
  ];
  const toolsLocked = [
    { ...tools[0], disabled: true, reason: 'Verlauf erst mit Stammordner' },
    { ...tools[1], disabled: true, reason: 'Gesperrt, solange eine Arbeit läuft' },
    tools[2],
  ];
  const toolNames = { verlauf: 'Verlauf', vorlagen: 'Vorlagen', einstellungen: 'Einstellungen' };
  let lastTool = $state('');
  let statusChecks = $state(0);

  // Menü der Kopfleiste
  let scheme = $state('system');
  const schemeNames = { system: 'System', hell: 'Hell', dunkel: 'Dunkel' };
  let fontScale = $state(100);
  let lastMenu = $state('');
  const fileMenu = [
    { id: 'stamm', label: 'Stammordner wählen …', icon: 'folder-open', iconVariant: 'regular', shortcut: '⌘O' },
    { separator: true },
    { id: 'verlauf', label: 'Verlauf', icon: 'clock-rotate-left', shortcut: '⌘⇧H' },
    { id: 'vorlagen', label: 'Vorlagen', icon: 'bookmark', iconVariant: 'regular', shortcut: '⌘⇧V', disabled: true, reason: 'Gesperrt, solange eine Arbeit läuft' },
  ];
  const viewMenu = $derived([
    { id: 'einstellungen', label: 'Einstellungen …', icon: 'sliders', shortcut: '⌘,' },
    { separator: true },
    { id: 'groesser', label: 'Schrift größer', icon: 'magnifying-glass-plus', shortcut: '⌘+', disabled: fontScale >= 200, reason: 'Größer als 200 % geht nicht' },
    { id: 'kleiner', label: 'Schrift kleiner', icon: 'magnifying-glass-minus', shortcut: '⌘-', disabled: fontScale <= 75, reason: 'Kleiner als 75 % geht nicht' },
    { id: 'normal', label: 'Schrift normal', icon: 'text-height', shortcut: '⌘0', disabled: fontScale === 100, reason: 'Steht schon auf 100 %' },
    { separator: true },
    { heading: 'Farbschema' },
    { id: 'system', label: 'System', checked: scheme === 'system' },
    { id: 'hell', label: 'Hell', checked: scheme === 'hell' },
    { id: 'dunkel', label: 'Dunkel', checked: scheme === 'dunkel' },
  ]);
  const menuNames = { stamm: 'Stammordner wählen', verlauf: 'Verlauf', vorlagen: 'Vorlagen', einstellungen: 'Einstellungen' };
  /** @param {string} id */
  function onViewMenu(id) {
    if (id in schemeNames) scheme = id;
    else if (id === 'groesser') fontScale = Math.min(200, fontScale + 10);
    else if (id === 'kleiner') fontScale = Math.max(75, fontScale - 10);
    else if (id === 'normal') fontScale = 100;
    else lastMenu = menuNames[id] ?? id;
  }

  // Ordnerbaum
  const tree = {
    ablage: { name: 'Ablage', parent: null, children: ['belege', 'buecher', 'fotos', 'gemischt', 'gesperrt'] },
    belege: { name: 'Belege 2026', parent: 'ablage', children: ['januar', 'februar', 'maerz'] },
    buecher: { name: 'Bücher', parent: 'ablage', children: ['sachbuch', 'roman'] },
    fotos: { name: 'Fotos', parent: 'ablage', children: ['urlaub'] },
    gemischt: { name: 'Gemischt', parent: 'ablage', children: [] },
    gesperrt: { name: 'Gesperrt', parent: 'ablage', children: [] },
    januar: { name: 'Januar', parent: 'belege', children: [] },
    februar: { name: 'Februar', parent: 'belege', children: [] },
    maerz: { name: 'März', parent: 'belege', children: [] },
    sachbuch: { name: 'Sachbuch', parent: 'buecher', children: [] },
    roman: { name: 'Roman', parent: 'buecher', children: [] },
    urlaub: { name: 'Urlaub Küste', parent: 'fotos', children: [] },
  };
  let folder = $state('ablage');
  let reloads = $state(0);
  const pathOf = (/** @type {string} */ id) => {
    const out = [];
    for (let at = id; at; at = tree[at].parent) out.unshift({ id: at, name: tree[at].name });
    return out;
  };
  const subsOf = (/** @type {string} */ id) => tree[id].children.map((c) => ({ id: c, name: tree[c].name }));
  const path = $derived(pathOf(folder));
  const subs = $derived(subsOf(folder));

  // Ablaufschritte
  let step = $state('auswahl');
  const steps = [
    { id: 'auswahl', label: 'Auswählen', state: '7 ausgewählt', light: 'gut' },
    { id: 'namen', label: 'Benennen', state: '4 bereit, 2 Konflikte', light: 'warn' },
    { id: 'ergebnis', label: 'Ergebnis', state: 'nach dem Umbenennen', light: 'aus', disabled: true },
  ];
  const stepsStart = [
    { id: 'auswahl', label: 'Auswählen', state: 'noch nichts gewählt', light: 'aus' },
    { id: 'namen', label: 'Benennen', state: 'nach der Auswahl', light: 'aus', disabled: true },
    { id: 'ergebnis', label: 'Ergebnis', state: 'nach dem Umbenennen', light: 'aus', disabled: true },
  ];
  const stepsDone = [
    { id: 'auswahl', label: 'Auswählen', state: '7 ausgewählt', light: 'gut' },
    { id: 'namen', label: 'Benennen', state: '4 bereit', light: 'gut' },
    { id: 'ergebnis', label: 'Ergebnis', state: '4 umbenannt', light: 'gut' },
  ];
  const stepNames = { auswahl: 'Auswählen', namen: 'Benennen', ergebnis: 'Ergebnis' };

  // Reiter
  let tab = $state('auswahl');
  const tabs = [
    { value: 'auswahl', label: 'Auswahl', icon: 'filter', count: 7 },
    { value: 'namen', label: 'Namen', icon: 'pen-ruler', count: 4 },
    { value: 'verlauf', label: 'Verlauf', icon: 'clock-rotate-left', count: 0, disabled: true },
  ];
  const tabNames = { auswahl: 'Auswahl', namen: 'Namen', verlauf: 'Verlauf' };
  let sideTab = $state('darstellung');
  const sideTabs = [
    { value: 'darstellung', label: 'Darstellung', icon: 'palette' },
    { value: 'leitstelle', label: 'Leitstelle', icon: 'tower-broadcast' },
    { value: 'vorlagen', label: 'Vorlagen', icon: 'bookmark', iconVariant: 'regular', count: 3 },
    { value: 'protokoll', label: 'Protokoll', icon: 'list-check', disabled: true },
  ];
  const sideText = {
    darstellung: 'Farbschema System, Hell oder Dunkel und Schriftgröße von 75 bis 200 %. Wirkt sofort.',
    leitstelle: 'Die Leitstelle übersetzt Anweisungen in Filter und Regeln. Ohne sie bleiben alle Felder von Hand nutzbar.',
    vorlagen: 'Drei Vorlagen im Profil Allgemein: Alle E-Books ohne Entwürfe, Fortlaufend nummerieren, Kopie-Zusatz entfernen.',
    protokoll: '',
  };
  const sideNames = { darstellung: 'Darstellung', leitstelle: 'Leitstelle', vorlagen: 'Vorlagen', protokoll: 'Protokoll' };

  // Pfad
  const crumbsShort = [
    { id: 'ablage', label: 'Ablage', icon: 'folder-open', iconVariant: 'regular' },
    { id: 'belege', label: 'Belege 2026' },
    { id: 'maerz', label: 'März' },
  ];
  const crumbsLong = [
    { id: 'ablage', label: 'Ablage', icon: 'folder-open', iconVariant: 'regular' },
    { id: 'archiv', label: 'Archiv' },
    { id: 'jahre', label: 'Jahresabschlüsse' },
    { id: 'j2025', label: '2025' },
    { id: 'quartal', label: 'Viertes Quartal' },
    { id: 'belege', label: 'Belege mit Rückfragen an die Buchhaltung' },
    { id: 'scan', label: 'Eingescannt am 03.11.2026' },
  ];
  let crumbPicked = $state('');
  const crumbNames = Object.fromEntries([...crumbsShort, ...crumbsLong].map((c) => [c.id, c.label]));

  // Seitenwahl
  let pageA = $state(1);
  let pageB = $state(5);
  let pageC = $state(12);
  let pageD = $state(3);

  // Inhaltsverzeichnis
  let tocCurrent = $state('ordnerbaum');
  const tocItems = [
    { id: 'kopfleiste', label: 'Kopfleiste', href: '#el-dateiregie-navbar' },
    { id: 'seitenleiste', label: 'Seitenleiste', href: '#el-dateiregie-sidebar' },
    { id: 'stamm', label: 'Stammordner-Karte', href: '#el-dateiregie-root-folder', level: 1 },
    { id: 'ordnerbaum', label: 'Ordnerbaum mit Weg und Unterordnern', href: '#el-dateiregie-folder-tree', level: 1 },
    { id: 'ablauf', label: 'Ablaufschritte', href: '#el-dateiregie-stepper', level: 1 },
    { id: 'reiter', label: 'Reiter', href: '#el-dateiregie-tabs' },
    { id: 'telefon', label: 'Telefon: Kopf, untere Leiste und Tafel Mehr', href: '#el-dateiregie-phone-header' },
  ];

  // Telefon
  let phoneStep = $state('auswahl');
  let moreOpen = $state(false);
  let folderSheet = $state(false);
  const phoneTargets = $derived([
    { id: 'ordner', label: 'Ordner', icon: 'folder-open' },
    { id: 'auswahl', label: 'Auswählen', number: 1, light: 'gut', lightLabel: '7 ausgewählt' },
    { id: 'namen', label: 'Benennen', number: 2, light: 'warn', lightLabel: '2 Konflikte' },
    { id: 'ergebnis', label: 'Ergebnis', number: 3, light: 'aus', lightLabel: 'nach dem Umbenennen', disabled: true },
  ]);
  const moreItems = [
    { id: 'verlauf', label: 'Verlauf', icon: 'clock-rotate-left' },
    { id: 'vorlagen', label: 'Vorlagen', icon: 'bookmark', iconVariant: 'regular', disabled: true, reason: 'Gesperrt, solange eine Arbeit läuft' },
    { id: 'einstellungen', label: 'Einstellungen', icon: 'sliders' },
  ];
  let morePicked = $state('');
</script>

<!-- B2 Kopfleiste -->
<Specimen id="dateiregie/navbar">
  <div class="grid gap-5">
    <div>
      <p class={caption}>Volle Breite: Zustand mit Wort, Werkzeuge mit Symbol und Wort (Kurzinfo bei Fokus und Hover)</p>
      <div class={frame}>
        <Navbar name="Dateiregie" status={STATUS.bereit} onstatus={() => statusChecks++} {tools} ontool={(id) => (lastTool = toolNames[id])} />
      </div>
      <p class={['mt-2', said]} role="status">
        Zuletzt: {lastTool || 'noch kein Werkzeug'} · Leitstelle {statusChecks}-mal geprüft
      </p>
    </div>
    <div class="grid grid-cols-2 gap-4">
      <div>
        <p class={caption}>Leitstelle fehlt, Verlauf und Vorlagen gesperrt mit Grund</p>
        <div class={frame}><Navbar name="Dateiregie" status={STATUS.fehlt} tools={toolsLocked} /></div>
      </div>
      <div>
        <p class={caption}>Modell fehlt</p>
        <div class={frame}><Navbar name="Dateiregie" status={STATUS.modell} {tools} /></div>
      </div>
    </div>
    <div class="flex flex-wrap items-start gap-4">
      <div class="w-[40rem] max-w-full">
        <p class={caption}>Unter 44rem Kopfbreite: Werkzeuge nur als Symbol, 36 x 36</p>
        <div class={frame}><Navbar name="Dateiregie" status={STATUS.prueft} {tools} /></div>
      </div>
      <div class="w-[26rem] max-w-full">
        <p class={caption}>Unter 28rem: auch der Zustand nur als Leuchte</p>
        <div class={frame}><Navbar name="Dateiregie" status={STATUS.bereit} {tools} /></div>
      </div>
    </div>
  </div>
</Specimen>

<!-- Menü der Kopfleiste -->
<Specimen id="dateiregie/nav-dropdown">
  <div class="grid gap-5">
    <div>
      <p class={caption}>Bedienbar: Menüs "Dateien" und "Darstellung" in der Kopfleiste (Pfeil ab öffnet, Escape schließt)</p>
      <div class={frame}>
        <Navbar name="Dateiregie" status={STATUS.bereit}>
          <NavDropdown label="Dateien" items={fileMenu} onselect={(id) => (lastMenu = menuNames[id] ?? id)} />
          <NavDropdown label="Darstellung" items={viewMenu} onselect={onViewMenu} align="end" />
        </Navbar>
      </div>
      <p class={['mt-2', said]} role="status">
        Zuletzt: {lastMenu || 'noch nichts gewählt'} · Farbschema {schemeNames[scheme]} · Schrift <span class="dr-zahl">{fontScale} %</span>
      </p>
    </div>
    <div class="flex flex-wrap items-start gap-6">
      <div>
        <p class={caption}>Offen: Dateien, ein Eintrag gesperrt mit Grund</p>
        <div class="rounded-dr-r2 bg-dr-leiste p-1"><NavDropdown label="Dateien" items={fileMenu} preview /></div>
      </div>
      <div>
        <p class={caption}>Offen: Darstellung mit Kürzeln und Wahlgruppe</p>
        <div class="rounded-dr-r2 bg-dr-leiste p-1"><NavDropdown label="Darstellung" items={viewMenu} onselect={onViewMenu} preview /></div>
      </div>
    </div>
  </div>
</Specimen>

<!-- B5 Eintrag -->
<Specimen id="dateiregie/nav-item">
  <div class="grid grid-cols-2 gap-6">
    <div class="grid w-[16.5rem] content-start gap-0.5 rounded-dr-r3 bg-dr-bereich p-3">
      <p class={caption}>Ruhe, aktuell, Ebenen</p>
      <NavItem label="Ablage" icon="folder-open" current trailingIcon="rotate-right" title="Ordner neu lesen" />
      <NavItem label="Belege 2026" icon="folder" level={1} />
      <NavItem label="Bücher" icon="folder" level={1} count={12} />
      <NavItem label="Ein sehr langer Ordnername mit Jahreszahl 2026" icon="folder" level={1} />
      <NavItem label="Unterordner zwei Ebenen tief" icon="folder" level={2} />
    </div>
    <div class="grid w-[16.5rem] content-start gap-0.5 rounded-dr-r3 bg-dr-bereich p-3">
      <p class={caption}>Gesperrt (aktuell bleibt voll deckend)</p>
      <NavItem label="Ablage" icon="folder-open" current disabled trailingIcon="rotate-right" />
      <NavItem label="Belege 2026" icon="folder" level={1} disabled />
      <p class={[caption, 'mt-3']}>Ohne Symbol, als Verweis</p>
      <NavItem label="Kopfleiste" href="#el-dateiregie-navbar" />
      <NavItem label="Seitenleiste" href="#el-dateiregie-sidebar" current="location" />
      <p class={[caption, 'mt-3']}>44 px (Telefon, Fensterliste)</p>
      <NavItem label="Einstellungen" icon="sliders" size="lg" />
    </div>
  </div>
</Specimen>

<!-- B5 Ordnerbaum -->
<Specimen id="dateiregie/folder-tree">
  <div class="flex flex-wrap items-start gap-6">
    <div class="w-[16.5rem] rounded-dr-r3 border border-dr-rand bg-dr-bereich p-3">
      <p class={caption}>Bedienbar: Unterordner öffnen, Elternteil wechselt zurück</p>
      <FolderTree {path} subfolders={subs} onopen={(id) => (folder = id)} onreload={() => reloads++} />
      <p class={['mt-2 px-2', said]} role="status">Geöffnet: {tree[folder].name} · neu gelesen: <span class="dr-zahl">{reloads}</span></p>
    </div>
    <div class="w-[16.5rem] rounded-dr-r3 border border-dr-rand bg-dr-bereich p-3">
      <p class={caption}>Gesperrt während einer Arbeit</p>
      <FolderTree path={pathOf('belege')} subfolders={subsOf('belege')} disabled />
      <p class={['mt-2 px-2', said]}>Gesperrt, solange die Umbenennung läuft.</p>
    </div>
    <div class="w-[16.5rem] rounded-dr-r3 border border-dr-rand bg-dr-bereich p-3">
      <p class={caption}>Ordner ohne Unterordner</p>
      <FolderTree path={pathOf('maerz')} subfolders={[]} />
    </div>
  </div>
</Specimen>

<!-- B3 Seitenleiste -->
<Specimen id="dateiregie/sidebar">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-5">
    <div class="flex flex-wrap items-start gap-6">
      <div>
        <p class={caption}>Spalte (16.5rem) mit Stammordner, Ordner und Ablauf</p>
        <div class={[frame, 'h-[44rem] w-[16.5rem]']}>
          <Sidebar class="h-full">
            <SidebarSection label="Stammordner">
              <RootFolder name="Ablage" path="/Users/beispiel/Ablage" />
            </SidebarSection>
            <SidebarSection label="Ordner">
              <FolderTree {path} subfolders={subs} onopen={(id) => (folder = id)} onreload={() => reloads++} />
            </SidebarSection>
            <SidebarSection label="Ablauf">
              <Stepper {steps} bind:current={step} />
            </SidebarSection>
          </Sidebar>
        </div>
      </div>
      <div>
        <p class={caption}>Start ohne Stammordner: nur die Karte</p>
        <div class={[frame, 'h-[14rem] w-[16.5rem]']}>
          <Sidebar class="h-full">
            <SidebarSection label="Stammordner">
              <RootFolder />
            </SidebarSection>
          </Sidebar>
        </div>
      </div>
    </div>
    <div class="min-w-0">
      <p class={caption}>Band oben (schmales Fenster oder große Schrift): Abschnitte nebeneinander, ohne Pfad, Schritte 36 px</p>
      <div class={[frame, 'w-[44rem] max-w-full']}>
        <Sidebar layout="band">
          <SidebarSection label="Stammordner">
            <RootFolder name="Ablage" path="/Users/beispiel/Ablage" />
          </SidebarSection>
          <SidebarSection label="Ordner">
            <FolderTree {path} subfolders={subs} onopen={(id) => (folder = id)} onreload={() => reloads++} />
          </SidebarSection>
          <SidebarSection label="Ablauf">
            <Stepper {steps} bind:current={step} />
          </SidebarSection>
        </Sidebar>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/sidebar-section">
  <div class="w-[16.5rem] rounded-dr-r3 border border-dr-rand bg-dr-bereich p-3">
    <SidebarSection label="Ordner">
      <NavItem label="Ablage" icon="folder-open" current trailingIcon="rotate-right" />
      <NavItem label="Belege 2026" icon="folder" level={1} />
    </SidebarSection>
  </div>
</Specimen>

<!-- B4 Stammordner-Karte -->
<Specimen id="dateiregie/root-folder">
  <div class="flex flex-wrap items-start gap-4">
    <div class="w-[15rem]">
      <p class={caption}>Mit Stammordner</p>
      <RootFolder name="Ablage" path="/Users/beispiel/Ablage" />
    </div>
    <div class="w-[15rem]">
      <p class={caption}>Langer Pfad bricht um</p>
      <RootFolder name="Belege und Rechnungen 2026" path="/Users/beispiel/Dokumente/Buchhaltung/Belege und Rechnungen 2026" />
    </div>
    <div class="w-[15rem]">
      <p class={caption}>Noch keiner gewählt</p>
      <RootFolder />
    </div>
    <div class="w-[15rem]">
      <p class={caption}>Gesperrt mit Grund</p>
      <RootFolder name="Ablage" path="/Users/beispiel/Ablage" disabled reason="Wechseln geht erst, wenn die Umbenennung fertig ist." />
    </div>
  </div>
</Specimen>

<!-- B6 Ablaufschritte -->
<Specimen id="dateiregie/stepper">
  <div class="grid gap-5">
    <div class="flex flex-wrap items-start gap-6">
      <div class="w-[16.5rem] rounded-dr-r3 bg-dr-bereich p-3">
        <p class={caption}>Bedienbar: erreichte Schritte wählbar</p>
        <Stepper {steps} bind:current={step} />
        <p class={['mt-2 px-2', said]} role="status">Gewählt: {stepNames[step]}</p>
      </div>
      <div class="w-[16.5rem] rounded-dr-r3 bg-dr-bereich p-3">
        <p class={caption}>Start: nur Auswählen erreichbar</p>
        <Stepper steps={stepsStart} current="auswahl" />
      </div>
      <div class="w-[16.5rem] rounded-dr-r3 bg-dr-bereich p-3">
        <p class={caption}>Fertig, alles gesperrt während einer Arbeit</p>
        <Stepper steps={stepsDone} current="ergebnis" disabled />
      </div>
    </div>
    <div>
      <p class={caption}>Waagrecht im Raster drei</p>
      <Surface class="p-2"><Stepper {steps} bind:current={step} orientation="horizontal" /></Surface>
    </div>
    <div class="w-[30rem] max-w-full">
      <p class={caption}>Waagrecht in einem schmalen Feld: ganze Teile, eine Spalte</p>
      <Surface class="p-2"><Stepper {steps} bind:current={step} orientation="horizontal" /></Surface>
    </div>
  </div>
</Specimen>

<!-- Reiter -->
<Specimen id="dateiregie/tabs">
  <div class="grid gap-2">
    <Tabs label="Ansicht" {tabs} bind:value={tab}>
      {#snippet children(value)}
        <p class="text-dr-klein text-dr-text-2">
          {#if value === 'auswahl'}7 Dateien ausgewählt, davon 3 von Hand. Der Reiter Verlauf ist gesperrt, bis etwas umbenannt wurde.
          {:else}4 Dateien bereit, 2 Konflikte. Der Filter darüber zeigt nur die betroffenen Zeilen.{/if}
        </p>
      {/snippet}
    </Tabs>
    <p class={said} role="status">Gewählt: {tabNames[tab]} · Verlauf gesperrt: noch nichts umbenannt</p>
    <div class="mt-3 w-[24rem]">
      <p class={caption}>Klein (28 px)</p>
      <Tabs label="Ansicht klein" size="sm" tabs={tabs.slice(0, 2)} value="namen">
        {#snippet children()}<p class="text-dr-klein text-dr-text-2">Vorschau alt und neu.</p>{/snippet}
      </Tabs>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/side-tabs">
  <div class="grid gap-5">
    <Tabs variant="side" label="Einstellungen" tabs={sideTabs} bind:value={sideTab}>
      {#snippet children(value)}
        <div class="grid gap-1">
          <p class={LABEL}>{sideNames[value]}</p>
          <p class="text-dr-klein text-dr-text-2">{sideText[value]}</p>
        </div>
      {/snippet}
    </Tabs>
    <p class={said} role="status">Gewählt: {sideNames[sideTab]} · Protokoll gesperrt: erst nach der ersten Umbenennung</p>
    <div class="w-[26rem] max-w-full">
      <p class={caption}>Schmales Feld: Leiste über dem Inhalt</p>
      <Tabs variant="side" label="Einstellungen schmal" tabs={sideTabs.slice(0, 3)} value="leitstelle">
        {#snippet children(value)}<p class="text-dr-klein text-dr-text-2">{sideText[value]}</p>{/snippet}
      </Tabs>
    </div>
  </div>
</Specimen>

<!-- Pfad -->
<Specimen id="dateiregie/breadcrumb">
  <div class="grid gap-4">
    <div>
      <p class={caption}>Kurzer Weg</p>
      <Breadcrumb items={crumbsShort} onselect={(id) => (crumbPicked = crumbNames[id])} />
    </div>
    <div class="w-[30rem] max-w-full">
      <p class={caption}>Langer Weg in einem schmalen Feld: bricht um</p>
      <Breadcrumb items={crumbsLong} onselect={(id) => (crumbPicked = crumbNames[id])} />
    </div>
    <div>
      <p class={caption}>Zusammengefasst (höchstens 4 Teile), "…" klappt auf</p>
      <Breadcrumb items={crumbsLong} max={4} onselect={(id) => (crumbPicked = crumbNames[id])} />
    </div>
    <p class={said} role="status">Gewählt: {crumbPicked || 'noch kein Ordner'}</p>
  </div>
</Specimen>

<!-- Seitenwahl -->
<Specimen id="dateiregie/pagination">
  <div class="grid gap-4">
    <div>
      <p class={caption}>Erste Seite (zurück gesperrt)</p>
      <Pagination bind:page={pageA} pages={12} />
    </div>
    <div>
      <p class={caption}>Mitte mit Lücken und Bereich der Zeilen</p>
      <Pagination bind:page={pageB} pages={12} total={230} perPage={20} />
    </div>
    <div>
      <p class={caption}>Letzte Seite (weiter gesperrt)</p>
      <Pagination bind:page={pageC} pages={12} />
    </div>
    <div>
      <p class={caption}>Wenige Seiten</p>
      <Pagination page={2} pages={3} />
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/pagination-compact">
  <div class="flex flex-wrap items-center gap-8">
    <Pagination variant="compact" bind:page={pageD} pages={12} />
    <Pagination variant="compact" page={1} pages={1} />
    <Pagination variant="compact" page={7} pages={1240} total={24793} perPage={20} />
  </div>
</Specimen>

<!-- Inhaltsverzeichnis -->
<Specimen id="dateiregie/toc">
  <div class="flex flex-wrap items-start gap-6">
    <div class="w-[16.5rem] rounded-dr-r3 border border-dr-rand bg-dr-bereich p-3">
      <Toc title="Navigation" items={tocItems} bind:current={tocCurrent} />
    </div>
    <p class={said} role="status">Aktuell: {tocItems.find((t) => t.id === tocCurrent)?.label}</p>
  </div>
</Specimen>

<!-- 5.3 Telefon -->
<Specimen id="dateiregie/phone-header">
  <div class="grid grid-cols-2 gap-4">
    <div class="mx-auto w-[24.375rem] max-w-full">
      <p class={caption}>Leitstelle bereit</p>
      <div class={frame}><PhoneHeader name="Dateiregie" status={STATUS.bereit} /></div>
    </div>
    <div class="mx-auto w-[24.375rem] max-w-full">
      <p class={caption}>Leitstelle fehlt, Tafel Mehr offen</p>
      <div class={frame}><PhoneHeader name="Dateiregie" status={STATUS.fehlt} moreOpen /></div>
    </div>
    <div class="mx-auto w-[24.375rem] max-w-full">
      <p class={caption}>Mit Zurück, alle Knöpfe 44 px</p>
      <div class={frame}><PhoneHeader name="Ordner Belege" status={STATUS.bereit} onback={() => {}} backLabel="Zurück zur Ablage" /></div>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/phone-tab-bar">
  <div class="grid grid-cols-2 items-start gap-6">
    <div class={phone}>
      <PhoneHeader name="Dateiregie" status={STATUS.bereit} onmore={() => (moreOpen = true)} moreOpen={moreOpen} />
      <div class="grid min-h-0 flex-1 content-start gap-3 overflow-auto p-3">
        <h2 class="text-dr-titel font-bold">{stepNames[phoneStep] ?? 'Auswählen'}</h2>
        <Surface class="grid gap-2 p-3">
          <p class={LABEL}>Ablauf am Telefon</p>
          <p class="text-dr-klein text-dr-text-2">Die untere Leiste trägt die Schritte; "Ordner" öffnet den Ordnerbaum als Tafel von unten, "Mehr" im Kopf die übrigen Werkzeuge.</p>
        </Surface>
      </div>
      <PhoneTabBar
        items={phoneTargets}
        current={phoneStep}
        onselect={(id) => (id === 'ordner' ? (folderSheet = true) : (phoneStep = id))}
      />
      <Drawer side="bottom" title="Ordner" preview bind:open={folderSheet}>
        <RootFolder name="Ablage" />
        <FolderTree {path} subfolders={subs} size="lg" onopen={(id) => (folder = id)} onreload={() => reloads++} />
      </Drawer>
      <Drawer side="bottom" title="Mehr" preview bind:open={moreOpen}>
        <PhoneMore items={moreItems} status={{ tone: 'gut', label: 'Leitstelle bereit', text: 'Anweisungen werden übersetzt.' }} onselect={(id) => (morePicked = id)} />
      </Drawer>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-3">
      <p class={said}>Bedienbar: Ziele der unteren Leiste wählen; "Ordner" und "Mehr" öffnen ihre Tafel, Schließen schließt sie wieder. Ergebnis gesperrt: erst nach dem Umbenennen.</p>
      <p class={said} role="status">Schritt: {stepNames[phoneStep]} · Ordner: {tree[folder].name}</p>
      <div class="w-[24.375rem] max-w-full">
        <p class={caption}>Leiste allein, Benennen aktuell</p>
        <div class={frame}><PhoneTabBar items={phoneTargets} current="namen" /></div>
      </div>
      <div class="w-[15rem] max-w-full">
        <p class={caption}>schmal wie bei großer Schrift: Wörter brechen um</p>
        <div class={frame}><PhoneTabBar items={phoneTargets} current="namen" /></div>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/phone-more">
  <div class="grid grid-cols-2 items-start gap-6">
    <div class={[phone, 'h-[30rem]']}>
      <PhoneHeader name="Dateiregie" status={STATUS.fehlt} moreOpen />
      <div class="flex-1"></div>
      <Drawer side="bottom" title="Mehr" preview open>
        <PhoneMore
          items={moreItems}
          status={{ tone: 'fehler', label: 'Leitstelle fehlt', text: 'Ohne Leitstelle bleiben Filter und Regel von Hand nutzbar.' }}
          onselect={(id) => (morePicked = id)}
        />
      </Drawer>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-3">
      <p class={said}>Vorlagen gesperrt, der Grund steht unter dem Eintrag.</p>
      <p class={said} role="status">Gewählt: {({ verlauf: 'Verlauf', einstellungen: 'Einstellungen' })[morePicked] ?? 'noch nichts'}</p>
      <Surface class="w-[24.375rem] max-w-full p-3">
        <PhoneMore items={moreItems.slice(0, 1)} status={{ tone: 'warn', label: 'Modell fehlt', text: 'Das gewählte Modell ist nicht geladen.' }} />
      </Surface>
    </div>
  </div>
</Specimen>
