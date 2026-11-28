<script>
  // Muster der Gruppe Navigation (Vorgabe 3.1, 3.2, 5.3, B21, B25, C11, C26, C29, Abschnitt 4). Hüllen und Leisten
  // stehen in Musterflächen mit fester Höhe (preview), damit jede Fassung ohne Rollen ganz zu sehen ist; Telefon,
  // Tablet und Rechner nebeneinander, jede Fläche setzt ihre Größenleiter (data-oberflaeche).
  import {
    AppShell,
    Sidebar,
    Nav,
    NavItem,
    Brand,
    ResizeHandle,
    Tree,
    PageHeader,
    PhoneHeader,
    TabBar,
    PhoneMore,
    NavDropdown,
    Tabs,
    Breadcrumb,
    PathList,
    Pagination,
    LoadMore,
    Toc,
    Stepper,
    Dialog,
    Button,
    IconButton,
    Segmented,
    CodeStamp,
    Chip,
    Section,
    EntryList,
    EntryRow,
    Grid,
    SearchInput,
    Input,
    SelectionBar,
    Toast,
    EYEBROW,
  } from '@designkatalog/kiste';
  import { DEVICES } from '@designkatalog/kiste/tokens';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-ki-klein text-ki-tinte-leise';
  const said = 'text-ki-klein text-ki-tinte-weich';
  const frame = 'relative overflow-hidden rounded-ki-2 border border-ki-papier-linie';
  const pane = 'rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4';

  // Bereiche der Seitenleiste (3.2)
  const navItems = [
    { id: 'lager', label: 'Lager', icon: 'house' },
    { id: 'suche', label: 'Suche', icon: 'magnifying-glass' },
    { id: 'einkauf', label: 'Einkauf', icon: 'cart-shopping', count: 4, countLabel: 'Einträge fehlen' },
    { id: 'haltbarkeit', label: 'Haltbarkeit', icon: 'hourglass-half', count: 3, countLabel: 'bald fällig' },
    { id: 'erinnerungen', label: 'Erinnerungen', icon: 'bell' },
    { id: 'ablage', label: 'Ablage', icon: 'inbox', count: 3, countLabel: 'ohne Ort' },
    { id: 'zuletzt', label: 'Zuletzt bewegt', icon: 'clock-rotate-left' },
    { heading: 'Stammdaten' },
    { id: 'katalog', label: 'Katalog', icon: 'book' },
    { id: 'kategorien', label: 'Kategorien', icon: 'shapes' },
    { id: 'etiketten', label: 'Etiketten', icon: 'qrcode' },
  ];
  const footItems = [
    { id: 'vorgaenge', label: 'Vorgänge', icon: 'list-check', count: 1, countLabel: 'läuft' },
    { id: 'hilfe', label: 'Hilfe', icon: 'circle-info' },
    { id: 'einstellungen', label: 'Einstellungen', icon: 'gear' },
    { id: 'verwaltung', label: 'Verwaltung', icon: 'screwdriver-wrench', disabled: true, reason: 'Nur für Verwaltende' },
  ];
  const user = { name: 'Mia', detail: 'Haushalt Zuhause' };
  const names = { lager: 'Lager', suche: 'Suche', einkauf: 'Einkauf', haltbarkeit: 'Haltbarkeit', erinnerungen: 'Erinnerungen', ablage: 'Ablage', zuletzt: 'Zuletzt bewegt', katalog: 'Katalog', kategorien: 'Kategorien', etiketten: 'Etiketten', vorgaenge: 'Vorgänge', hilfe: 'Hilfe', einstellungen: 'Einstellungen' };

  // Baum der Lagerorte (C11, r04)
  const treeNodes = [
    {
      id: 'wohnung', label: 'Wohnung', icon: 'house', count: 148,
      children: [
        { id: 'flur', label: 'Flur', icon: 'door-open', count: 9, children: [{ id: 'garderobe', label: 'Garderobe', icon: 'shirt', count: 9 }] },
        {
          id: 'kueche', label: 'Küche', icon: 'kitchen-set', count: 34,
          children: [
            {
              id: 'kuehlschrank', label: 'Kühlschrank', icon: 'snowflake', count: 10,
              children: [
                { id: 'milch', label: 'Milch', icon: 'cow' },
                { id: 'butter', label: 'Butter', icon: 'cube', empty: true },
                { id: 'eier', label: 'Eier', icon: 'egg' },
                { id: 'joghurt', label: 'Joghurt', icon: 'jar' },
              ],
            },
            { id: 'vorratsschrank', label: 'Vorratsschrank', icon: 'box-archive', count: 17, children: [{ id: 'nudeln', label: 'Nudeln', icon: 'wheat-awn' }] },
            { id: 'spuelenschrank', label: 'Spülenschrank', icon: 'sink', count: 4, children: [{ id: 'tabs', label: 'Geschirrtabs', icon: 'box' }] },
          ],
        },
        { id: 'wohnzimmer', label: 'Wohnzimmer', icon: 'couch', count: 51, children: [{ id: 'regal', label: 'Regal', icon: 'book', count: 51 }] },
        { id: 'bad', label: 'Bad', icon: 'bath', count: 14, children: [{ id: 'spiegelschrank', label: 'Spiegelschrank', icon: 'pump-soap', count: 14 }] },
        { id: 'arbeitszimmer', label: 'Arbeitszimmer', icon: 'laptop', count: 12 },
      ],
    },
    { id: 'garage', label: 'Garage', icon: 'warehouse', count: 62, children: [{ id: 'schraubenregal', label: 'Schraubenregal', icon: 'screwdriver-wrench', count: 57 }] },
    { id: 'auto', label: 'Auto', icon: 'car', count: 5 },
    { id: 'garten', label: 'Garten', icon: 'seedling', count: 9 },
    { id: 'ablage', label: 'Ablage', icon: 'inbox', count: 3 },
  ];
  const treeNames = { wohnung: 'Wohnung', flur: 'Flur', garderobe: 'Garderobe', kueche: 'Küche', kuehlschrank: 'Kühlschrank', milch: 'Milch', butter: 'Butter', eier: 'Eier', joghurt: 'Joghurt', vorratsschrank: 'Vorratsschrank', nudeln: 'Nudeln', spuelenschrank: 'Spülenschrank', tabs: 'Geschirrtabs', wohnzimmer: 'Wohnzimmer', regal: 'Regal', bad: 'Bad', spiegelschrank: 'Spiegelschrank', arbeitszimmer: 'Arbeitszimmer', garage: 'Garage', schraubenregal: 'Schraubenregal', auto: 'Auto', garten: 'Garten', ablage: 'Ablage' };

  const crumbItems = [
    { id: 'wohnung', label: 'Wohnung', href: '#' },
    { id: 'kueche', label: 'Küche', href: '#' },
    { id: 'kuehlschrank', label: 'Kühlschrank' },
  ];
  const longCrumbs = [
    { id: 'zuhause', label: 'Zuhause', href: '#' },
    { id: 'wohnung', label: 'Wohnung', href: '#' },
    { id: 'arbeitszimmer', label: 'Arbeitszimmer', href: '#' },
    { id: 'schreibtisch', label: 'Schreibtisch mit Rollcontainer', href: '#' },
    { id: 'lade', label: 'Oberste Schublade links' },
  ];
  const pathItems = [
    { id: 'zuhause', label: 'Zuhause', icon: 'house' },
    { id: 'wohnung', label: 'Wohnung', icon: 'building', code: 'W7K2' },
    { id: 'kueche', label: 'Küche', icon: 'kitchen-set', code: 'K4M8' },
    { id: 'kuehlschrank', label: 'Kühlschrank', icon: 'snowflake', code: 'R2D5' },
  ];
  const fridgeRows = [
    { name: 'Milch', code: 'M3T7', icon: 'cow', amount: [{ value: 3, unit: 'Tetrapack' }], mark: { tone: 'warn', label: 'haltbar bis 10.10.2026' } },
    { name: 'Eier', code: 'E9C4', icon: 'egg', amount: [{ value: 2, unit: 'Schachteln' }, { value: 16, unit: 'Eier' }] },
    { name: 'Käse', code: 'C5R8', icon: 'cheese', amount: [{ value: 1, unit: 'Stück' }], mark: { tone: 'gefahr', label: 'abgelaufen am 01.10.2026' } },
  ];

  // Hülle
  let shellNav = $state('lager');
  let shellTree = $state('kuehlschrank');
  let shellPicked = $state(['M3T7']);
  let tabletNote = $state('Milch eingebucht');
  let shellCollapsed = $state(false);
  let treeQuery = $state('');
  let editName = $state('Vorratsschrank');
  let tabletNav = $state('lager');
  let tabletTree = $state('kuehlschrank');
  let tabletTreeOpen = $state(true);
  let phoneTab = $state('lager');
  let pathOpen = $state(false);
  let crumbPathOpen = $state(false);
  let scanCount = $state(0);
  const tabbarItems = [
    { id: 'lager', label: 'Lager', icon: 'house' },
    { id: 'suche', label: 'Suche', icon: 'magnifying-glass' },
    { id: 'verbrauch', label: 'Verbrauch', icon: 'circle-minus' },
    { id: 'mehr', label: 'Mehr', icon: 'ellipsis' },
  ];
  const tabbarNames = { lager: 'Lager', suche: 'Suche', verbrauch: 'Verbrauch', mehr: 'Mehr' };
  const countItems = [
    { id: 'verlauf', label: 'Verlauf', icon: 'house' },
    { id: 'mitteilungen', label: 'Mitteilungen', icon: 'bell', count: 3 },
    { id: 'nachrichten', label: 'Nachrichten', icon: 'envelope', count: 12, countLabel: 'ungelesen' },
    { id: 'profil', label: 'Profil', icon: 'user' },
  ];
  let countTab = $state('verlauf');

  // Seitenleiste
  let sideNav = $state('einkauf');
  let sideCollapsed = $state(false);
  let themeFlips = $state(0);

  // Navigationsliste
  let listNav = $state('haltbarkeit');

  // Anfasser
  let handleWidth = $state(240);

  // Baum
  let treeValue = $state('kuehlschrank');
  let treeOpen = $state(['wohnung', 'kueche', 'kuehlschrank']);
  let treeLook = $state('normal');
  const treeLooks = [
    { value: 'normal', label: 'Ruhe' },
    { value: 'suche', label: 'Suchtreffer' },
    { value: 'ziehen', label: 'Ziehen' },
  ];

  // Reiter
  let tabLink = $state('uebersicht');
  let tabList = $state('karten');
  const tabNames = { uebersicht: 'Übersicht', packungen: 'Packungen', verlauf: 'Verlauf', karten: 'Karten', liste: 'Liste', kompakt: 'Kompakt' };

  // Menü der Kopfleiste
  let dropLast = $state('');
  const dropItems = [
    { heading: 'Ansicht' },
    { id: 'karten', label: 'Als Karten', icon: 'table-cells-large', checked: true },
    { id: 'liste', label: 'Als Liste', icon: 'list', checked: false },
    { separator: true },
    { id: 'drucken', label: 'Etiketten drucken', icon: 'print', shortcut: 'Strg+P' },
    { id: 'export', label: 'Als CSV sichern', icon: 'file-export', shortcut: 'Strg+E' },
    { id: 'teilen', label: 'Mit Haushalt teilen', icon: 'user-group', disabled: true, reason: 'Nur für Verwaltende' },
    { separator: true },
    { id: 'loeschen', label: 'Behälter löschen', icon: 'trash-can', danger: true },
  ];
  const dropNames = { karten: 'Als Karten', liste: 'Als Liste', drucken: 'Etiketten drucken', export: 'Als CSV sichern', loeschen: 'Behälter löschen' };

  // Seitenwahl und Fuß
  let page = $state(3);
  let shown = $state(25);
  let loadingMore = $state(false);
  function loadMore() {
    loadingMore = true;
    setTimeout(() => {
      shown = Math.min(64, shown + 25);
      loadingMore = false;
    }, 700);
  }

  // Inhaltsverzeichnis
  let topic = $state('lagerorte');
  const topics = [
    { id: 'erste', label: 'Erste Schritte' },
    { id: 'lagerorte', label: 'Lagerorte anlegen', level: 1 },
    { id: 'codes', label: 'Codes und Etiketten', level: 1 },
    { id: 'drucken', label: 'Etiketten drucken', level: 2 },
    { id: 'mengen', label: 'Mengen und Packungen' },
    { id: 'haltbarkeit', label: 'Haltbarkeit' },
  ];
  const topicNames = { erste: 'Erste Schritte', lagerorte: 'Lagerorte anlegen', codes: 'Codes und Etiketten', drucken: 'Etiketten drucken', mengen: 'Mengen und Packungen', haltbarkeit: 'Haltbarkeit' };

  // Schrittfolge
  let step = $state(1);
  const steps = [
    { id: 'foto', label: 'Foto aufnehmen' },
    { id: 'auswerten', label: 'Bild auswerten' },
    { id: 'pruefen', label: 'Vorschlag prüfen' },
  ];
  const importSteps = [
    { id: 'datei', label: 'Datei wählen', detail: 'vorrat.csv, 212 Zeilen' },
    { id: 'spalten', label: 'Spalten zuordnen', detail: '6 von 6 zugeordnet' },
    { id: 'pruefung', label: 'Prüfen', detail: '3 Zeilen ohne Ort', error: true },
    { id: 'uebernehmen', label: 'Übernehmen' },
  ];
</script>

<!-- Hülle in drei Fassungen -->
<Specimen id="kiste/app-shell">
  <div class="grid gap-6">
    <div>
      <p class={[EYEBROW, 'mb-2']}>Rechner: Seitenleiste, Anfasser, Baum, Inhalt</p>
      <div class={[frame, 'h-[40rem]']}>
        <AppShell form="rechner" preview bind:collapsed={shellCollapsed} label="Kühlschrank" treeLabel="Lager">
          {#snippet sidebar()}
            <Sidebar items={navItems} footerItems={footItems} bind:value={shellNav} bind:collapsed={shellCollapsed} {user} onlogout={() => {}} version="v1.0.117" ontheme={() => themeFlips++} />
          {/snippet}
          {#snippet middleHead()}
            <SearchInput bind:value={treeQuery} label="Im Lager suchen" placeholder="Im Lager suchen" />
            <IconButton icon="brain" label="Vorschläge der KI" pressed brass />
            <IconButton icon="plus" label="Ort anlegen" />
          {/snippet}
          {#snippet middle()}
            <Tree nodes={treeNodes} bind:value={shellTree} label="Lager" query={treeQuery} />
          {/snippet}
          {#snippet header()}
            <PageHeader title={treeNames[shellTree] ?? 'Kühlschrank'}>
              {#snippet crumbs()}<Breadcrumb items={crumbItems} />{/snippet}
              {#snippet actions()}
                <Button icon="up-down-left-right">Bewegen</Button>
                <Button variant="primary" icon="plus">Hinzufügen</Button>
              {/snippet}
              {#snippet fixed()}
                <IconButton variant="bare" icon="circle-info" label="Hilfe zu dieser Ansicht" help />
                <IconButton variant="bare" icon="pen" label="Bearbeiten" />
              {/snippet}
              {#snippet sub()}
                <CodeStamp code="R2D5" /><Chip label="Behälter" tone="messing" /><Chip label="Schrank" />
                <span><b>5</b> Einträge, <b>10</b> Gegenstände</span>
              {/snippet}
            </PageHeader>
          {/snippet}
          <Section title="Inhalt" count="3 Einträge">
            <EntryList variant="kompakt" label="Inhalt">
              {#each fridgeRows as row (row.code)}
                <EntryRow {...row} state={shellPicked.includes(row.code) ? 'gewaehlt' : 'normal'} onclick={() => (shellPicked = shellPicked.includes(row.code) ? shellPicked.filter((c) => c !== row.code) : [...shellPicked, row.code])} />
              {/each}
            </EntryList>
          </Section>
          {#snippet footer()}
            {#if shellPicked.length}
              <SelectionBar count={shellPicked.length} onclear={() => (shellPicked = [])}>
                {#snippet actions()}<Button onInk="flaeche" size="sm" icon="up-down-left-right">Bewegen</Button>{/snippet}
              </SelectionBar>
            {/if}
          {/snippet}
        </AppShell>
      </div>
      <p class={['mt-2', said]} role="status">
        Bereich: {names[shellNav]} · Ort: {treeNames[shellTree]} · Seitenleiste {shellCollapsed ? 'eingeklappt' : 'offen'} · Thema gewechselt: {themeFlips}-mal · Zeilen antippen wählt, der Fuß zeigt dann die Auswahlleiste
      </p>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)_24.5rem] items-start gap-6">
      <div>
        <p class={[EYEBROW, 'mb-2']}>Tablet: eingeklappte Leiste, Baum als Schublade</p>
        <div class={[frame, 'h-[46rem]']}>
          <AppShell form="tablet" preview bind:treeOpen={tabletTreeOpen} label="Kühlschrank" treeLabel="Lager">
            {#snippet sidebar()}
              <Sidebar form="tablet" items={navItems} footerItems={footItems} bind:value={tabletNav} {user} version="v1.0.117" ontheme={() => themeFlips++} />
            {/snippet}
            {#snippet middle()}
              <Tree nodes={treeNodes} bind:value={tabletTree} label="Lager" onselect={() => (tabletTreeOpen = false)} />
            {/snippet}
            {#snippet header()}
              <PageHeader title={treeNames[tabletTree] ?? 'Kühlschrank'}>
                {#snippet crumbs()}<Breadcrumb items={crumbItems} />{/snippet}
                {#snippet actions()}
                  <Button icon="up-down-left-right">Bewegen</Button>
                  <Button variant="primary" icon="plus">Hinzufügen</Button>
                {/snippet}
                {#snippet fixed()}
                  <IconButton variant="bare" icon="circle-info" label="Hilfe zu dieser Ansicht" help />
                  <IconButton variant="bare" icon="pen" label="Bearbeiten" />
                {/snippet}
              </PageHeader>
            {/snippet}
            <Section title="Inhalt" count="3 Einträge">
              <EntryList label="Inhalt">
                {#each fridgeRows as row (row.code)}<EntryRow {...row} onclick={() => (tabletNote = `${row.name} geöffnet`)} />{/each}
              </EntryList>
            </Section>
            {#snippet toasts()}
              {#if tabletNote}<Toast text={tabletNote} duration={0} onundo={() => (tabletNote = '')} ondismiss={() => (tabletNote = '')} onexpire={() => (tabletNote = '')} />{/if}
            {/snippet}
          </AppShell>
        </div>
        <p class={['mt-2', said]} role="status">Ort: {treeNames[tabletTree]} · Baum {tabletTreeOpen ? 'offen' : 'zu'} (Knopf mit dem Baumsymbol öffnet ihn) · Zeile antippen: Meldung unten mittig</p>
      </div>
      <div>
        <p class={[EYEBROW, 'mb-2']}>Telefon: Kopf, Rollfeld, untere Leiste</p>
        <div class={[frame, 'h-[46rem]']}>
          <AppShell form="handy" preview label="Kühlschrank">
            {#snippet header({ scrolled })}
              <PhoneHeader title="Kühlschrank" {scrolled} back={{ label: 'Küche', href: '#' }}>
                {#snippet actions()}
                  <IconButton variant="bare" icon="circle-info" label="Hilfe zu dieser Ansicht" help />
                  <IconButton variant="bare" icon="pen" label="Bearbeiten" />
                {/snippet}
              </PhoneHeader>
            {/snippet}
            <div class="grid gap-2">
              <Breadcrumb items={crumbItems} onopen={() => (pathOpen = true)} />
              <h1 class="ki-umbruch text-ki-titel">Kühlschrank</h1>
              <p class="text-ki-tinte-leise"><b class="font-semibold text-ki-tinte-weich">5</b> Einträge, <b class="font-semibold text-ki-tinte-weich">10</b> Gegenstände</p>
            </div>
            <Section title="Inhalt" count="3 Einträge">
              <EntryList label="Inhalt">
                {#each fridgeRows as row (row.code)}<EntryRow {...row} href="#" />{/each}
              </EntryList>
            </Section>
            <Section title="Zuletzt">
              <p class="text-ki-klein text-ki-tinte-leise">Rollt das Feld, erscheint der kurze Titel im Kopf.</p>
              {#each [1, 2, 3, 4] as n (n)}<div class="h-16 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich" aria-hidden="true"></div>{/each}
            </Section>
            {#snippet tabbar()}
              <TabBar items={tabbarItems} bind:value={phoneTab} scan={{ label: 'Scannen', onclick: () => scanCount++ }} />
            {/snippet}
          </AppShell>
          <Dialog bind:open={pathOpen} form="blatt" preview title="Wo liegt das">
            <PathList items={pathItems} />
          </Dialog>
        </div>
        <p class={['mt-2', said]} role="status">Ziel: {tabbarNames[phoneTab]} · Scannen gedrückt: {scanCount}-mal · Pfad antippen öffnet das Pfad-Blatt</p>
      </div>
    </div>
    <p class={caption}>Jede Hülle setzt die Größenleiter ihres Geräts. Dokument und Körper rollen nie, jede Fassung hat genau ein Rollfeld.</p>
  </div>
</Specimen>

<!-- Seitenleiste -->
<Specimen id="kiste/sidebar">
  <div class="grid gap-4">
    <div class="flex flex-wrap items-start gap-6">
      <div>
        <p class={[EYEBROW, 'mb-2']}>Offen (208), bedienbar</p>
        <div data-oberflaeche="rechner" class={[frame, 'h-[44rem] transition-[width] duration-(--ki-dauer)', sideCollapsed ? 'w-ki-leiste-zu' : 'w-ki-leiste']}>
          <Sidebar items={navItems} footerItems={footItems} bind:value={sideNav} bind:collapsed={sideCollapsed} {user} onlogout={() => {}} version="v1.0.117" ontheme={() => themeFlips++} />
        </div>
      </div>
      <div>
        <p class={[EYEBROW, 'mb-2']}>Eingeklappt (56)</p>
        <div data-oberflaeche="rechner" class={[frame, 'h-[44rem] w-ki-leiste-zu']}>
          <Sidebar items={navItems} footerItems={footItems} value="lager" collapsed {user} onlogout={() => {}} version="v1.0.117" ontheme={() => themeFlips++} />
        </div>
      </div>
      <div>
        <p class={[EYEBROW, 'mb-2']}>Tablet (64)</p>
        <div data-oberflaeche="tablet" class={[frame, 'h-[44rem] w-16']}>
          <Sidebar form="tablet" items={navItems} footerItems={footItems} value="einkauf" {user} version="v1.0.117" ontheme={() => themeFlips++} />
        </div>
      </div>
      <div class="grid max-w-[24rem] gap-2 self-center">
        <p class={said} role="status">Gewählt: {names[sideNav]} · {sideCollapsed ? 'eingeklappt' : 'offen'}</p>
        <p class={caption}>Der Knopf mit den Doppelpfeilen klappt ein und aus. Eingeklappt und am Tablet stehen nur Symbole, die Zahl wird zur Marke oben rechts am Symbol, Name und Zahl bleiben im Hinweis. "Verwaltung" ist gesperrt und nennt den Grund.</p>
      </div>
    </div>
  </div>
</Specimen>

<!-- Navigationsliste -->
<Specimen id="kiste/nav">
  <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
    {#each DEVICES as device (device.id)}
      <div data-oberflaeche={device.surface} class="grid content-start gap-2 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-2">
        <p class={[EYEBROW, 'px-3 pt-2']}>{device.name}</p>
        <Nav items={navItems.slice(0, 9)} bind:value={listNav} label="Bereiche ({device.name})" />
      </div>
    {/each}
  </Grid>
  <p class={['mt-3', said]} role="status">Aktiv: {names[listNav]}</p>
</Specimen>

<!-- Navigationseintrag -->
<Specimen id="kiste/nav-item">
  <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
    {#each DEVICES as device (device.id)}
      <div data-oberflaeche={device.surface} class="grid content-start gap-0.5 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-2">
        <p class={[EYEBROW, 'px-3 pt-2 pb-1']}>{device.name}</p>
        <NavItem label="Lager" icon="house" href="#" onclick={(e) => e.preventDefault()} />
        <NavItem label="Einkauf" icon="cart-shopping" count={4} countLabel="Einträge fehlen" active />
        <NavItem label="Haltbarkeit" icon="hourglass-half" count={3} countLabel="bald fällig" />
        <NavItem label="Ein sehr langer Bereichsname, der gekürzt wird" icon="box-archive" count={1248} />
        <NavItem label="Verwaltung" icon="screwdriver-wrench" disabled reason="Nur für Verwaltende" />
        <NavItem label="Unterthema" level={1} />
        <div class="mt-2 flex gap-1">
          <div class="w-14"><NavItem label="Einkauf" icon="cart-shopping" count={4} collapsed /></div>
          <div class="w-14"><NavItem label="Lager" icon="house" collapsed active count={2} /></div>
        </div>
      </div>
    {/each}
  </Grid>
  <p class={['mt-3', caption]}>Ruhe, aktiv, mit Zahl, gekürzt, gesperrt mit Grund, eingerückt, eingeklappt mit Marke. Hover eine Papierstufe tiefer, Fokus Messingfläche.</p>
</Specimen>

<!-- Markenzeichen -->
<Specimen id="kiste/brand">
  <div class="flex flex-wrap items-end gap-8">
    <div class="grid gap-1"><p class={EYEBROW}>Klein</p><Brand size="klein" /></div>
    <div class="grid gap-1"><p class={EYEBROW}>Kopf</p><Brand href="#" /></div>
    <div class="grid gap-1"><p class={EYEBROW}>Groß (Anmeldung)</p><Brand size="gross" /></div>
    <div class="grid gap-1"><p class={EYEBROW}>Nur Symbol</p><Brand compact /></div>
    <div class="grid w-40 gap-1"><p class={EYEBROW}>Umbrechend (wrap)</p><Brand name="Vorratskammer Nord" wrap /></div>
  </div>
</Specimen>

<!-- Anfasser -->
<Specimen id="kiste/resize-handle">
  <div class="grid gap-3">
    <div class={[frame, 'flex h-40 bg-ki-papier']} data-oberflaeche="rechner">
      <div class="grid shrink-0 place-items-center bg-ki-papier-weich text-ki-klein text-ki-tinte-leise" style:width="{handleWidth}px">
        <span class="ki-zahl">{handleWidth} px</span>
      </div>
      <ResizeHandle label="Breite der Spalte ziehen" bind:value={handleWidth} min={160} max={420} initial={240} />
      <div class="grid min-w-0 flex-1 place-items-center text-ki-klein text-ki-tinte-leise">Inhalt</div>
      <ResizeHandle label="Breite der Seitenleiste ziehen" value={56} disabled reason="Die Seitenleiste ist eingeklappt" />
      <div class="w-14 shrink-0 bg-ki-papier-weich"></div>
    </div>
    <p class={caption}>Ziehen oder mit dem Fokus Pfeil links und rechts (16er-Schritte), Pos1 setzt 240 zurück. Rechts gesperrt: keine Messinglinie, Grund im Hinweis.</p>
  </div>
</Specimen>

<!-- Baum -->
<Specimen id="kiste/tree">
  <div class="grid gap-4">
    <Segmented options={treeLooks} bind:value={treeLook} label="Zustand des Baums" />
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class="grid content-start gap-2 rounded-ki-2 border border-ki-papier-linie bg-ki-papier px-2 py-3">
          <p class={[EYEBROW, 'px-2']}>{device.name}</p>
          <Tree
            nodes={treeNodes}
            bind:value={treeValue}
            bind:expanded={treeOpen}
            label="Lager ({device.name})"
            query={treeLook === 'suche' ? 'schrank' : ''}
            target={treeLook === 'ziehen' ? 'vorratsschrank' : undefined}
            dragged={treeLook === 'ziehen' ? 'eier' : undefined}
          />
        </div>
      {/each}
    </Grid>
    <div data-oberflaeche="handy" class="grid w-[15rem] content-start gap-2 rounded-ki-2 border border-ki-papier-linie bg-ki-papier px-2 py-3">
      <p class={[EYEBROW, 'px-2']}>Schmal wie bei großer Schrift: Namen brechen um</p>
      <Tree nodes={treeNodes} bind:value={treeValue} bind:expanded={treeOpen} label="Lager schmal" />
    </div>
    <p class={said} role="status">Gezeigter Ort: {treeNames[treeValue]} · offen: {treeOpen.length} Knoten · Zustand: {treeLooks.find((l) => l.value === treeLook)?.label}</p>
    <p class={caption}>Pfeil hoch und runter bewegt, rechts klappt auf, links zu oder zum Elternteil, Eingabe öffnet den Ort, ein Buchstabe springt. "Butter" ist leer (leise). Ziehen: Ziel als Messingfläche mit Pfeil, gezogener Eintrag verblasst.</p>
  </div>
</Specimen>

<!-- Seitenkopf -->
<Specimen id="kiste/page-header">
  <div class="grid gap-4">
    <div data-oberflaeche="rechner" class="border border-ki-papier-linie bg-ki-papier px-8 py-4">
      <PageHeader title="Kühlschrank">
        {#snippet crumbs()}<Breadcrumb items={crumbItems} />{/snippet}
        {#snippet actions()}
          <Button icon="up-down-left-right">Bewegen</Button>
          <Button variant="primary" icon="plus">Hinzufügen</Button>
        {/snippet}
        {#snippet fixed()}
          <IconButton variant="bare" icon="circle-info" label="Hilfe zu dieser Ansicht" help />
          <IconButton variant="bare" icon="pen" label="Bearbeiten" />
        {/snippet}
        {#snippet sub()}
          <CodeStamp code="R2D5" /><Chip label="Behälter" tone="messing" /><Chip label="Schrank" />
          <span><b>5</b> Einträge, <b>10</b> Gegenstände, davon <b>9</b> Lebensmittel</span>
        {/snippet}
      </PageHeader>
    </div>
    <div class="grid grid-cols-2 gap-4">
      <div data-oberflaeche="tablet" class="border border-ki-papier-linie bg-ki-papier px-6 py-4">
        <p class={[EYEBROW, 'mb-2']}>Tablet, schmaler Container: Handlungen in Zeile zwei</p>
        <PageHeader title="Vorratsschrank mit langem Namen">
          {#snippet crumbs()}<Breadcrumb items={longCrumbs} />{/snippet}
          {#snippet actions()}
            <Button icon="up-down-left-right">Bewegen</Button>
            <Button icon="print">Etiketten</Button>
            <Button variant="primary" icon="plus">Hinzufügen</Button>
          {/snippet}
          {#snippet fixed()}
            <IconButton variant="bare" icon="circle-info" label="Hilfe zu dieser Ansicht" help />
            <IconButton variant="bare" icon="pen" label="Bearbeiten" />
          {/snippet}
          {#snippet sub()}<CodeStamp code="V3P9" /><span><b>17</b> Einträge</span>{/snippet}
        </PageHeader>
      </div>
      <div data-oberflaeche="rechner" class="grid content-start gap-6 border border-ki-papier-linie bg-ki-papier px-8 py-4">
        <p class={EYEBROW}>Bearbeiten: Name als großes Feld</p>
        <PageHeader title={editName}>
          {#snippet crumbs()}<Breadcrumb items={crumbItems} />{/snippet}
          {#snippet titleField()}<Input bind:value={editName} size="lg" aria-label="Name" />{/snippet}
          {#snippet actions()}<Button variant="quiet">Abbrechen</Button><Button variant="primary" icon="check">Speichern</Button>{/snippet}
        </PageHeader>
        <p class={EYEBROW}>Langer Titel umbrechend (wrap)</p>
        <PageHeader title="Ordnung im Vorratsschrank: drei Fächer, ein Code und eine Liste, die sich selbst schreibt" wrap>
          {#snippet fixed()}<IconButton variant="bare" icon="circle-info" label="Hilfe zu dieser Ansicht" help />{/snippet}
        </PageHeader>
        <p class={EYEBROW}>Ohne Handlungen, nur Info</p>
        <PageHeader title="Zuhause">
          {#snippet fixed()}<IconButton variant="bare" icon="circle-info" label="Hilfe zu dieser Ansicht" help />{/snippet}
          {#snippet sub()}<span><b>4</b> Hauptbereiche, <b>224</b> Gegenstände</span>{/snippet}
        </PageHeader>
      </div>
    </div>
  </div>
</Specimen>

<!-- Kopf am Telefon -->
<Specimen id="kiste/phone-header">
  <div class="grid grid-cols-3 gap-4">
    <div data-oberflaeche="handy" class={frame}>
      <PhoneHeader title="Kühlschrank" back={{ label: 'Küche', href: '#' }}>
        {#snippet actions()}
          <IconButton variant="bare" icon="circle-info" label="Hilfe zu dieser Ansicht" help />
          <IconButton variant="bare" icon="pen" label="Bearbeiten" />
        {/snippet}
      </PhoneHeader>
      <p class={['p-3', caption]}>Zurück zum Elternteil, großer Titel steht noch im Rollfeld</p>
    </div>
    <div data-oberflaeche="handy" class={frame}>
      <PhoneHeader title="Kühlschrank" scrolled back={{ label: 'Küche mit langem Namen', href: '#' }}>
        {#snippet actions()}<IconButton variant="bare" icon="pen" label="Bearbeiten" />{/snippet}
      </PhoneHeader>
      <p class={['p-3', caption]}>Gerollt: der kurze Titel steht in der Mitte</p>
    </div>
    <div data-oberflaeche="handy" class={frame}>
      <PhoneHeader brand="Kiste">
        {#snippet actions()}<IconButton variant="bare" icon="circle-info" label="Hilfe zu dieser Ansicht" help />{/snippet}
      </PhoneHeader>
      <p class={['p-3', caption]}>Start: Markenzeichen statt Zurück</p>
    </div>
    <div data-oberflaeche="handy" class={[frame, 'w-[15rem]']}>
      <PhoneHeader brand="Missionskontrolle">
        {#snippet actions()}
          <IconButton variant="bare" icon="circle-info" label="Hilfe zu dieser Ansicht" help />
          <IconButton variant="bare" icon="gear" label="Einstellungen" />
        {/snippet}
      </PhoneHeader>
      <p class={['p-3', caption]}>Schmal wie bei großer Schrift: die Symbole behalten ihren Platz, das Markenzeichen bricht um</p>
    </div>
  </div>
</Specimen>

<!-- Untere Leiste -->
<Specimen id="kiste/tab-bar">
  <div class="flex flex-wrap items-end gap-6">
    <div>
      <p class={[EYEBROW, 'mb-2']}>Telefon 393</p>
      <div data-oberflaeche="handy" class={[frame, 'w-[24.5rem] bg-ki-papier pt-10']}>
        <TabBar items={tabbarItems} bind:value={phoneTab} scan={{ label: 'Scannen', onclick: () => scanCount++ }} />
      </div>
    </div>
    <div>
      <p class={[EYEBROW, 'mb-2']}>Schmal wie bei großer Schrift: nur Symbole</p>
      <div data-oberflaeche="handy" class={[frame, 'w-[16rem] bg-ki-papier pt-10']}>
        <TabBar items={tabbarItems} value="suche" scan={{ label: 'Scannen', href: '#' }} />
      </div>
    </div>
    <div>
      <p class={[EYEBROW, 'mb-2']}>Zahl ungelesen als Marke</p>
      <div data-oberflaeche="handy" class={[frame, 'w-[24.5rem] bg-ki-papier pt-10']}>
        <TabBar items={countItems} bind:value={countTab} scan={{ label: 'Schreiben', icon: 'pen' }} />
      </div>
    </div>
    <div>
      <p class={[EYEBROW, 'mb-2']}>Schmal: Marke bleibt, Wort bricht um</p>
      <div data-oberflaeche="handy" class={[frame, 'w-[15rem] bg-ki-papier pt-10']}>
        <TabBar items={countItems} value="mitteilungen" scan={{ label: 'Schreiben', icon: 'pen' }} />
      </div>
    </div>
    <p class={said} role="status">Ziel: {tabbarNames[phoneTab]} · Scannen: {scanCount}-mal</p>
  </div>
</Specimen>

<!-- Mehr -->
<Specimen id="kiste/phone-more">
  <div data-oberflaeche="handy" class="max-w-[24.5rem] rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4">
    <PhoneMore
      items={[
        { heading: 'Listen' },
        { id: 'einkauf', label: 'Einkauf', icon: 'cart-shopping', count: 4, countLabel: 'fehlen', href: '#' },
        { id: 'haltbarkeit', label: 'Haltbarkeit', icon: 'hourglass-half', count: 3, countLabel: 'bald fällig', href: '#' },
        { id: 'ablage', label: 'Ablage', icon: 'inbox', detail: 'Einträge ohne Ort', count: 3, href: '#' },
        { heading: 'Haushalt' },
        { id: 'vorgaenge', label: 'Vorgänge', icon: 'list-check', detail: '1 läuft, 1 wartet', href: '#' },
        { id: 'einstellungen', label: 'Einstellungen', icon: 'gear', detail: 'Darstellung, Schrift, Konto', href: '#' },
        { id: 'verwaltung', label: 'Verwaltung', icon: 'screwdriver-wrench', disabled: true, reason: 'Nur für Verwaltende' },
      ]}
    />
  </div>
</Specimen>

<!-- Menü der Kopfleiste -->
<Specimen id="kiste/nav-dropdown">
  <div class="grid gap-4">
    <div class="grid grid-cols-[minmax(0,1fr)_24.5rem] items-start gap-6">
      <div data-oberflaeche="rechner" class="flex min-h-[24rem] flex-wrap items-start gap-6 rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4">
        <div class="grid gap-1">
          <p class={EYEBROW}>Offen (Vorschau)</p>
          <NavDropdown items={dropItems} text="Ansicht" icon="eye" label="Ansicht" open preview presentation="liste" />
        </div>
        <div class="grid gap-1">
          <p class={EYEBROW}>Bedienbar</p>
          <div class="flex gap-2">
            <NavDropdown items={dropItems} text="Mehr" icon="ellipsis" label="Mehr" presentation="liste" onselect={(id) => (dropLast = id)} />
            <NavDropdown items={dropItems} label="Weitere Handlungen" icon="ellipsis-vertical" variant="bare" align="end" presentation="liste" onselect={(id) => (dropLast = id)} />
          </div>
          <p class={said} role="status">Zuletzt gewählt: {dropLast ? dropNames[dropLast] : 'nichts'}</p>
        </div>
      </div>
      <div>
        <p class={[EYEBROW, 'mb-2']}>Telefon: Aktions-Blatt</p>
        <div data-oberflaeche="handy" class={[frame, 'h-[34rem] bg-ki-papier']}>
          <div class="flex justify-end p-4"><NavDropdown items={dropItems} label="Mehr" variant="bare" open preview presentation="blatt" /></div>
        </div>
      </div>
    </div>
  </div>
</Specimen>

<!-- Reiter -->
<Specimen id="kiste/tabs">
  <div class="grid gap-4">
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class={[pane, 'grid content-start gap-3']}>
          <p class={EYEBROW}>{device.name}</p>
          <Tabs
            label="Bereiche des Eintrags ({device.name})"
            bind:value={tabLink}
            items={[
              { id: 'uebersicht', label: 'Übersicht', href: '#' },
              { id: 'packungen', label: 'Packungen', href: '#', count: 3 },
              { id: 'verlauf', label: 'Verlauf', href: '#' },
              { id: 'codes', label: 'Codes', href: '#', disabled: true, reason: 'Noch kein Code zugewiesen' },
            ]}
          />
        </div>
      {/each}
    </Grid>
    <div data-oberflaeche="rechner" class={[pane, 'grid gap-3']}>
      <p class={EYEBROW}>Als Reiterliste mit Pfeiltasten</p>
      <Tabs
        mode="tablist"
        label="Ansicht"
        bind:value={tabList}
        items={[
          { id: 'karten', label: 'Karten', icon: 'table-cells-large', controls: 'reiter-inhalt' },
          { id: 'liste', label: 'Liste', icon: 'list', controls: 'reiter-inhalt' },
          { id: 'kompakt', label: 'Kompakt', icon: 'bars', controls: 'reiter-inhalt' },
        ]}
      />
      <div id="reiter-inhalt" role="tabpanel" class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-4 text-ki-klein text-ki-tinte-weich">
        Inhalt als {tabNames[tabList]}
      </div>
    </div>
    <p class={said} role="status">Verweis: {tabNames[tabLink]} · Reiterliste: {tabNames[tabList]}</p>
  </div>
</Specimen>

<!-- Brotkrumen -->
<Specimen id="kiste/breadcrumb">
  <div class="grid gap-4">
    <div data-oberflaeche="rechner" class={[pane, 'grid gap-3']}>
      <p class={EYEBROW}>Rechner</p>
      <Breadcrumb items={crumbItems} />
      <div class="max-w-[24rem]"><Breadcrumb items={longCrumbs} /></div>
      <p class={caption}>Frühe Glieder kürzen sich mit Auslassung, das letzte bleibt ganz.</p>
    </div>
    <div data-oberflaeche="handy" class={[frame, 'grid h-[26rem] max-w-[24.5rem] content-start gap-2 bg-ki-papier p-4']}>
      <p class={EYEBROW}>Telefon: der Pfad als eine Taste</p>
      <Breadcrumb items={crumbItems} onopen={() => (crumbPathOpen = true)} />
      <Breadcrumb items={longCrumbs} onopen={() => (crumbPathOpen = true)} />
      <p class={caption}>Antippen öffnet das Pfad-Blatt.</p>
      <Dialog bind:open={crumbPathOpen} form="blatt" preview title="Wo liegt das">
        <PathList items={pathItems} />
      </Dialog>
    </div>
  </div>
</Specimen>

<!-- Pfad-Blatt -->
<Specimen id="kiste/path-list">
  <div class="grid grid-cols-[24.5rem_minmax(0,1fr)] items-start gap-6">
    <div data-oberflaeche="handy" class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier">
      <p class={[EYEBROW, 'px-4 pt-3']}>Telefon</p>
      <div class="px-4 pb-2"><PathList items={pathItems} /></div>
    </div>
    <div data-oberflaeche="rechner" class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier">
      <p class={[EYEBROW, 'px-4 pt-3']}>Rechner</p>
      <div class="px-4 pb-2"><PathList items={pathItems} /></div>
    </div>
  </div>
</Specimen>

<!-- Seitenwahl -->
<Specimen id="kiste/pagination">
  <div class="grid gap-4">
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class={[pane, 'grid content-start gap-3']}>
          <p class={EYEBROW}>{device.name}</p>
          <Pagination bind:page pages={12} label="Seiten des Protokolls ({device.name})" />
        </div>
      {/each}
    </Grid>
    <div data-oberflaeche="rechner" class={[pane, 'grid gap-3']}>
      <Pagination page={1} pages={5} label="Erste Seite" />
      <Pagination page={128} pages={128} label="Letzte Seite" />
      <Pagination page={2} pages={3} size="sm" summary={false} label="Klein" />
    </div>
    <p class={caption}>Auf der ersten und letzten Seite ist der Pfeil gesperrt und nennt den Grund im Hinweis.</p>
  </div>
</Specimen>

<!-- Fuß einer langen Liste -->
<Specimen id="kiste/load-more">
  <div class="grid grid-cols-3 gap-4">
    <div data-oberflaeche="rechner" class={pane}>
      <p class={EYEBROW}>Bedienbar</p>
      <LoadMore {shown} total={64} loading={loadingMore} onmore={loadMore} />
      {#if shown >= 64}<div class="flex justify-center"><Button size="sm" variant="quiet" onclick={() => (shown = 25)}>Von vorn</Button></div>{/if}
    </div>
    <div data-oberflaeche="handy" class={pane}>
      <p class={EYEBROW}>Telefon, lädt</p>
      <LoadMore shown={25} total={64} loading />
    </div>
    <div data-oberflaeche="rechner" class={pane}>
      <p class={EYEBROW}>Alle gezeigt</p>
      <LoadMore shown={64} total={64} />
    </div>
  </div>
</Specimen>

<!-- Inhaltsverzeichnis -->
<Specimen id="kiste/toc">
  <div class="grid grid-cols-[13.75rem_minmax(0,1fr)] items-start gap-6">
    <div data-oberflaeche="rechner" class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-2">
      <Toc items={topics} bind:value={topic} />
    </div>
    <div class="grid gap-2">
      <p class={said} role="status">Thema: {topicNames[topic]}</p>
      <p class={caption}>Einrückung um 12 je Ebene, das aktive Thema als Tintenfläche.</p>
    </div>
  </div>
</Specimen>

<!-- Schrittfolge -->
<Specimen id="kiste/stepper">
  <div class="grid gap-6">
    <div data-oberflaeche="rechner" class={[pane, 'grid gap-3']}>
      <Stepper {steps} current={step} onselect={(i) => (step = i)} label="Foto erkennen" />
      <div class="flex gap-2">
        <Button size="sm" disabled={step === 0} reason={step === 0 ? 'Schon beim ersten Schritt' : undefined} onclick={() => (step -= 1)}>Zurück</Button>
        <Button size="sm" variant="primary" disabled={step === steps.length} onclick={() => (step += 1)}>{step >= steps.length - 1 ? 'Abschließen' : 'Weiter'}</Button>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-4">
      <div data-oberflaeche="handy" class={pane}>
        <p class={[EYEBROW, 'mb-3']}>Senkrecht, mit Fehler</p>
        <Stepper steps={importSteps} current={3} orientation="vertical" label="Einlesen" />
      </div>
      <div data-oberflaeche="rechner" class={pane}>
        <p class={[EYEBROW, 'mb-3']}>Alles erledigt</p>
        <Stepper {steps} current={3} summary={false} label="Fertig" />
      </div>
    </div>
    <div data-oberflaeche="handy" class={[pane, 'w-[22rem]']}>
      <p class={[EYEBROW, 'mb-3']}>Waagrecht in schmalem Feld: wird senkrecht</p>
      <Stepper {steps} current={1} label="Foto erkennen schmal" />
    </div>
  </div>
</Specimen>
