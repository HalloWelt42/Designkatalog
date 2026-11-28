<script>
  import { Tabs, SegmentTabs, Breadcrumb, SidebarNav, Toc, Stepper, IconButton, Surface, Counter, HEADLINE } from '@designkatalog/atelier';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-at-status text-at-text-3';

  // ---------- Reiter ----------
  let tafel = $state('ebenen');
  const tafelReiter = [
    { value: 'ebenen', label: 'Ebenen', count: 7 },
    { value: 'masken', label: 'Masken', count: 2 },
    { value: 'verlauf', label: 'Verlauf', disabled: true, reason: 'Noch keine Schritte' },
  ];
  const TAFEL_NAMEN = { ebenen: 'Ebenen', masken: 'Masken', verlauf: 'Verlauf' };
  let navi = $state('navigator');
  const naviReiter = [
    { value: 'navigator', label: 'Navigator' },
    { value: 'histogramm', label: 'Histogramm' },
    { value: 'info', label: 'Info' },
  ];
  let dialogReiter = $state('vault');

  // ---------- Segment als Reiter ----------
  let ansicht = $state('spalten');
  const ansichten = [
    { value: 'symbole', label: 'Symbole', icon: 'table-cells-large' },
    { value: 'liste', label: 'Liste', icon: 'list' },
    { value: 'spalten', label: 'Spalten', icon: 'table-columns' },
  ];
  const ANSICHT = { symbole: 'Symbole, Kacheln mit Vorschau', liste: 'Liste mit Größe und Datum', spalten: 'Spalten je Ordnerebene' };
  let fuellung = $state('verlauf');

  // ---------- Brotkrumen ----------
  const pfad = [
    { label: 'Kellerwolke', icon: 'cloud' },
    { label: 'Bilder', icon: 'folder', iconVariant: 'regular' },
    { label: 'eigene-ki', icon: 'folder', iconVariant: 'regular' },
    { label: '2026', icon: 'folder', iconVariant: 'regular' },
    { label: 'November', icon: 'folder', iconVariant: 'regular' },
    { label: 'offline-wissen-titelbild.atl', icon: 'file-image' },
  ];
  let ziel = $state('');

  // ---------- Seitenleiste ----------
  let bereich = $state('projekte');
  const bereiche = [
    {
      title: 'Arbeit',
      items: [
        { value: 'projekte', label: 'Projekte', icon: 'folder-open', count: 5 },
        { value: 'oeffnen', label: 'Aus ImageVault öffnen', icon: 'images' },
      ],
    },
    {
      title: 'Lernen',
      items: [
        { value: 'profile', label: 'Profile', icon: 'sliders' },
        { value: 'erfahrung', label: 'Erfahrung', icon: 'chart-simple', count: 5 },
      ],
    },
    {
      title: 'App',
      items: [
        { value: 'auftraege', label: 'Aufträge', icon: 'list-check', count: 1 },
        { value: 'protokoll', label: 'Protokoll', icon: 'clock-rotate-left', disabled: true, reason: 'Nur für Besitzer des Hauses' },
        { value: 'einstellungen', label: 'Einstellungen', icon: 'gear' },
      ],
    },
  ];
  const BEREICH_NAMEN = Object.fromEntries(bereiche.flatMap((g) => g.items.map((i) => [i.value, i.label])));

  // ---------- Inhaltsverzeichnis ----------
  let stelle = $state('toc-a1');
  const kapitel = [
    {
      title: 'Werkbank',
      items: [
        { id: 'toc-a1', nr: '01', label: 'Menüleiste und Optionsleiste' },
        { id: 'toc-a2', nr: '02', label: 'Werkzeugspalte mit Ausklappern' },
        { id: 'toc-a3', nr: '03', label: 'Dokumentreiter und Lineale', level: 2 },
      ],
    },
    {
      title: 'Tafeln',
      items: [
        { id: 'toc-b1', nr: '04', label: 'Ebenen, Masken und Filter als Ebenen' },
        { id: 'toc-b2', nr: '05', label: 'Verlauf' },
      ],
    },
  ];
  const ABSCHNITTE = Object.fromEntries(kapitel.flatMap((g) => g.items.map((i) => [i.id, i.label])));

  // ---------- Schrittfolge ----------
  let schritt = $state(1);
  const schritte = [{ label: 'Womit beginnen?' }, { label: 'Wozu?' }, { label: 'Mit welchem Profil?' }];
</script>

<Specimen id="atelier/tabs">
  <div class="flex flex-wrap items-start gap-8">
    <div class="grid grid-cols-[minmax(0,1fr)] w-at-tafel gap-at-l4">
      <span class={caption}>Tafelgruppe mit Zahl, gesperrt mit Grund, Menü und Einklappen</span>
      <Surface>
        <Tabs options={tafelReiter} bind:value={tafel} label="Tafeln der Gruppe" panelClass="px-at-l8 py-at-l6 text-at-text-2">
          {#snippet aside()}
            <IconButton size="tab" label="Tafelmenü" icon="bars" />
            <IconButton size="tab" label="Einklappen" icon="angles-up" />
          {/snippet}
          {#snippet panel(v)}Inhalt der Tafel {TAFEL_NAMEN[/** @type {'ebenen'} */ (v)]}{/snippet}
        </Tabs>
      </Surface>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] w-[15rem] gap-at-l4">
      <span class={caption}>ohne Zahl · Schrift 1,4 in schmaler Tafel: die Reiter brechen um</span>
      <Surface data-at-faktor="1.4">
        <Tabs options={naviReiter} bind:value={navi} label="Navigator und Info">
          {#snippet aside()}<IconButton size="tab" label="Einklappen" icon="angles-up" />{/snippet}
        </Tabs>
      </Surface>
    </div>
    <p class={[caption, 'basis-full']}>Gewählt: {TAFEL_NAMEN[/** @type {'ebenen'} */ (tafel)]} · Pfeil links und rechts wechseln, Pos1 und Ende</p>
  </div>
</Specimen>

<Specimen id="atelier/tabs-dialog">
  <Surface recipe="dialog" class="w-[min(30rem,100%)] p-at-l12">
    <Tabs
      variant="dialog"
      label="Ziel"
      bind:value={dialogReiter}
      options={[
        { value: 'vault', label: 'An ImageVault' },
        { value: 'datei', label: 'Als Datei' },
        { value: 'druck', label: 'Drucken', disabled: true, reason: 'Kein Drucker eingerichtet' },
      ]}
      panelClass="pt-at-l10 text-at-text-2"
    >
      {#snippet panel(v)}{v === 'vault' ? 'Neue Fassung neben dem Original im ImageVault.' : 'Datei auf diesem Rechner sichern.'}{/snippet}
    </Tabs>
  </Surface>
</Specimen>

<Specimen id="atelier/segmented-tabs">
  <div class="flex flex-wrap items-start gap-10">
    <span class="grid grid-cols-[minmax(0,1fr)] w-[18rem] gap-at-l4">
      <span class={caption}>mit Wort</span>
      <SegmentTabs options={ansichten} bind:value={ansicht} label="Ansicht" panelClass="border border-at-rand bg-at-feld px-at-l8 py-at-l6 text-at-text-2">
        {#snippet panel(v)}{ANSICHT[/** @type {'liste'} */ (v)]}{/snippet}
      </SegmentTabs>
    </span>
    <span class="grid grid-cols-[minmax(0,1fr)] w-[14rem] gap-at-l4">
      <span class={caption}>nur Symbole · gesperrter Teil mit Grund</span>
      <SegmentTabs
        iconOnly
        label="Füllung"
        bind:value={fuellung}
        options={[
          { value: 'verlauf', label: 'Verlauf', icon: 'fill-drip' },
          { value: 'muster', label: 'Muster', icon: 'chess-board' },
          { value: 'textur', label: 'Textur', icon: 'wand-magic-sparkles', disabled: true, reason: 'Nur mit Verbindung zur Leitstelle' },
        ]}
        panelClass="text-at-text-2"
      >
        {#snippet panel(v)}Füllung: {v === 'verlauf' ? 'Verlauf' : 'Muster'}{/snippet}
      </SegmentTabs>
    </span>
  </div>
</Specimen>

<Specimen id="atelier/breadcrumb">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l12 pb-40">
    <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4"><span class={caption}>voller Pfad in der Optionsleiste</span>
      <div class="flex min-h-at-optionen items-center bg-at-leiste px-at-l8 shadow-[0_1px_0_var(--at-rand)]">
        <Breadcrumb items={pfad} onnavigate={(item) => (ziel = item.label)} />
      </div>
    </span>
    <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4"><span class={caption}>gekürzt auf vier Glieder: die Auslassung öffnet ein Menü der ausgelassenen Ordner</span>
      <div class="flex min-h-at-optionen items-center bg-at-leiste px-at-l8 shadow-[0_1px_0_var(--at-rand)]">
        <Breadcrumb items={pfad} max={4} onnavigate={(item) => (ziel = item.label)} />
      </div>
    </span>
    <span class="grid grid-cols-[minmax(0,1fr)] w-[16rem] gap-at-l4"><span class={caption}>schmal: bricht um statt abzuschneiden</span>
      <Breadcrumb items={pfad.slice(0, 4)} onnavigate={(item) => (ziel = item.label)} />
    </span>
    <p class={caption}>Gewählt: {ziel || 'noch nichts'}</p>
  </div>
</Specimen>

<Specimen id="atelier/sidebar-nav">
  <div class="flex flex-wrap items-start gap-8">
    <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4"><span class={caption}>Gruppen, Zahlen, gesperrt mit Grund</span>
      <Surface class="w-[15.5rem]"><SidebarNav groups={bereiche} bind:value={bereich} label="Bereiche" /></Surface>
    </span>
    <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4"><span class={caption}>eingeklappt</span>
      <Surface class="w-at-symbolleiste"><SidebarNav groups={bereiche} bind:value={bereich} label="Bereiche eingeklappt" collapsed /></Surface>
    </span>
    <p class={caption}>Gewählt: {BEREICH_NAMEN[bereich]} · Pfeil hoch und runter, nur der gewählte Eintrag liegt in der Tab-Folge</p>
  </div>
</Specimen>

<Specimen id="atelier/toc">
  <div class="flex flex-wrap items-start gap-at-l12">
    <Toc groups={kapitel} bind:current={stelle} spy label="Inhalt der Hilfe" />
    <div class="h-[17rem] min-w-0 flex-1 basis-[22rem] overflow-y-auto border border-at-rand bg-at-feld px-at-l12">
      {#each kapitel as gruppe (gruppe.title)}
        {#each gruppe.items as item (item.id)}
          <section id={item.id} class="min-h-[9rem] py-at-l8">
            <h4 class="font-semibold"><span class="font-at-zahl text-at-text-3">{item.nr}</span> {item.label}</h4>
            <p class="mt-at-l4 max-w-[60ch] text-at-text-2">Kurzer Hilfetext zum Abschnitt. Beim Rollen dieses Bereichs folgt die Markierung im Verzeichnis; ein Klick links rollt nur hier.</p>
          </section>
        {/each}
      {/each}
    </div>
    <p class={[caption, 'basis-full']}>Aktuelle Stelle: {ABSCHNITTE[stelle]}</p>
  </div>
</Specimen>

<Specimen id="atelier/stepper">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l12">
    <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4"><span class={caption}>waagrecht · erledigte Schritte wieder aufrufbar</span>
      <div class="flex flex-wrap items-center gap-at-l12">
        <Stepper steps={schritte} current={schritt} onselect={(i) => (schritt = i)} label="Neues Projekt" />
        <span class="flex gap-at-l4">
          <IconButton label="Zurück" icon="chevron-left" disabled={schritt === 0} reason="Schon beim ersten Schritt" onclick={() => (schritt = Math.max(0, schritt - 1))} />
          <IconButton label="Weiter" icon="chevron-right" disabled={schritt === schritte.length - 1} reason="Schon beim letzten Schritt" onclick={() => (schritt = Math.min(schritte.length - 1, schritt + 1))} />
        </span>
        <span class={caption}>Schritt <Counter value={schritt + 1} /> von <Counter value={schritte.length} />: {schritte[schritt].label}</span>
      </div>
    </span>
    <span class="grid grid-cols-[minmax(0,1fr)] gap-at-l4"><span class={caption}>senkrecht mit Zusatzzeile · alle Zustände</span>
      <Surface class="w-[18rem] p-at-l8">
        <p class={[HEADLINE, 'pb-at-l6']}>Export</p>
        <Stepper
          orientation="senkrecht"
          label="Export"
          steps={[
            { label: 'Ebenen zusammenführen', detail: '7 Ebenen, 0,4 s', state: 'fertig' },
            { label: 'Hintergrund entfernen', detail: 'Leitstelle nicht erreichbar', state: 'fehler' },
            { label: 'Als WebP sichern', detail: 'läuft, 45 %', state: 'aktiv' },
            { label: 'An ImageVault geben', detail: 'wartet', state: 'offen' },
          ]}
        />
      </Surface>
    </span>
  </div>
</Specimen>
