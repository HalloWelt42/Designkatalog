<script>
  // Muster der Gruppe Überlagerungen: je Kennung eine offene Vorschau in einer Musterfläche (sofort sichtbar, ohne den
  // Fokus der Seite zu nehmen) und ein Knopf, der das echte Fenster mit Fokusfalle und Escape öffnet.
  // Hinweise mit "Rückgängig" gehören zur Rückmeldung und stehen dort.
  import {
    Dialog,
    ConfirmDialog,
    Backdrop,
    Drawer,
    PhoneSheet,
    CommandPalette,
    Menu,
    Tooltip,
    Popover,
    Button,
    IconButton,
    Segmented,
    Badge,
    TypeBadge,
    Input,
    Card,
    ValueField,
    PhoneHeader,
    Icon,
  } from '@designkatalog/strukturblick';
  import Specimen from '../Specimen.svelte';

  const note = 'm-0 text-sb-marke text-sb-text-2';
  const caption = 'mb-2 text-sb-klein text-sb-text-2';
  const frame = 'relative overflow-hidden bg-sb-panel sb-lichtkante';

  // Dialog
  let dialogOpen = $state(false);
  let columnName = $state('ort');
  let dialogResult = $state('noch nichts');

  // Bestätigung
  let confirmOpen = $state(false);
  let confirmResult = $state('noch nichts entfernt');
  const affected = [
    { icon: 'file-code', name: 'bestellungen-alt.json', path: 'Ablage / Schnittstellen / Archiv / bestellungen-alt.json', meta: '412 KB' },
    { icon: 'table', name: 'kunden-2025.csv', path: 'Ablage / Kundenimport / kunden-2025.csv', meta: '2.318 Zeilen' },
    { icon: 'file-lines', name: 'dienste-entwurf.yaml', path: 'Ablage / dienste-entwurf.yaml', meta: '8 KB' },
  ];

  // Schublade
  let drawerOpen = $state(false);

  // Telefonblatt
  let sheetOpen = $state(false);
  let sheetType = $state('zahl');
  let sheetValue = $state('2.59');
  let sheetSaved = $state('2.49');
  const typeOptions = [
    { value: 'zahl', label: 'Zahl' },
    { value: 'text', label: 'Text' },
    { value: 'null', label: 'null' },
  ];
  const typeNames = { zahl: 'Zahl', text: 'Text', null: 'null' };

  // Palette
  let paletteOpen = $state(false);
  let paletteRan = $state('noch keiner');
  const commands = [
    { id: 'ergebnis', group: 'Zuletzt benutzt', label: 'Ergebnis als Tabelle', description: 'Abfrage: aktuelles Ergebnis in der Tabelle öffnen', icon: 'table', keys: ['⌥', '⌘', 'T'], badge: 'Befehl' },
    { id: 'spalte', group: 'Zuletzt benutzt', label: 'Tabellenspalte einfügen', description: 'Neue Spalte rechts der gewählten', icon: 'table-columns', keys: ['⌥', '⌘', '→'], badge: 'Befehl' },
    { id: 'laden', group: 'Befehle', label: 'Tabelle herunterladen', description: 'Als CSV mit Semikolon, UTF-8', icon: 'file-arrow-down', keys: ['⇧', '⌘', 'S'] },
    { id: 'trenner', group: 'Befehle', label: 'Trennzeichen: Tabulator', description: 'Beim Konvertieren nach CSV mit Tab trennen', icon: 'shuffle', keys: ['⌃', '⌘', 'T'] },
    { id: 'kuerzel', group: 'Befehle', label: 'Tastenkürzel bearbeiten', description: 'Einstellungen, Tastatur', icon: 'keyboard', keys: ['⌘', '/'] },
    { id: 'tarife', group: 'Dokumente', label: 'tarife-tabelle.json', description: 'Schnittstellen, Ablage auf dem Server', icon: 'file-code', badge: 'JSON' },
    { id: 'adressen', group: 'Dokumente', label: 'adressen-tab-getrennt.tsv', description: 'Kundenimport, Ablage auf dem Server', icon: 'table', badge: 'TSV' },
    { id: 'ansicht', group: 'Ansichten', label: 'Tabelle', description: 'Gleich aufgebaute Listen als Zeilen und Spalten', icon: 'table', keys: ['⌘', '3'] },
    { id: 'rezept', group: 'Rezepte', label: 'Tabs zu Semikolon', description: 'Tab-getrennte Datei in CSV mit Semikolon umbauen', icon: 'scroll', meta: '3 Schritte' },
  ];

  // Menüs
  let menuLast = $state('noch keine');
  let menuOpen = $state(false);
  /** @type {{ x: number, y: number } | null} */
  let contextAt = $state(null);
  let contextOpen = $state(false);
  const nodeItems = [
    { label: 'Wert ändern', icon: 'pen', shortcut: 'Enter', onselect: () => (menuLast = 'Wert ändern') },
    { label: 'Pfad kopieren', icon: 'copy', shortcut: '⌘ C', onselect: () => (menuLast = 'Pfad kopieren') },
    {
      label: 'Pfad kopieren als',
      icon: 'code',
      items: [
        { label: 'jq', onselect: () => (menuLast = 'Pfad als jq') },
        { label: 'JSONPath', onselect: () => (menuLast = 'Pfad als JSONPath') },
        { label: 'Zeiger', onselect: () => (menuLast = 'Pfad als Zeiger') },
      ],
    },
    { label: 'Als Tabelle', icon: 'table', disabled: true },
    { separator: true },
    { label: 'Schlüssel entfernen', icon: 'trash-can', shortcut: 'Entf', danger: true, onselect: () => (menuLast = 'Schlüssel entfernen') },
  ];
  /** @param {MouseEvent} event */
  function openContext(event) {
    event.preventDefault();
    contextAt = { x: event.clientX, y: event.clientY };
    contextOpen = true;
  }

  let columns = $state({ nr: true, name: true, plz: true, ort: true, email: false, telefon: false });
  const columnItems = $derived(
    Object.entries(columns).map(([key, on]) => ({ label: key, checked: on, onselect: () => (columns[/** @type {keyof typeof columns} */ (key)] = !on) })),
  );
  const listPreview = [
    { label: 'Erste Zeile', badge: 'Vorgabe' },
    { label: 'Meiste Angaben' },
    { label: 'Eigene Wahl' },
    { separator: true },
    { label: 'Alle zeigen', icon: 'eye' },
  ];

  // Infofenster
  let popoverOpen = $state(false);
</script>

{#snippet behind(/** @type {string} */ title)}
  <div class="flex h-full flex-col">
    <div class="flex h-14 items-center gap-2 bg-sb-leiste px-3 text-sb-titel font-semibold sb-erhaben-flach">
      <Icon name="sitemap" class="text-sb-akzent" />{title}
    </div>
    <div class="space-y-2 p-4 font-sb-mono text-sb-klein text-sb-text-2">
      <p class="m-0">"shop": "Hofladen am Markt"</p>
      <p class="m-0">"stand": "2026-11-10T08:15:00+01:00"</p>
      <p class="m-0">"bestellungen": 128 Einträge</p>
      <p class="m-0">"preis": 2.59</p>
    </div>
  </div>
{/snippet}

{#snippet renameBody()}
  <p class="m-0 mb-3 text-sb-klein text-sb-text-2">Der neue Name gilt in allen 2.318 Zeilen. Abfragen mit dem alten Namen passt der Verlauf an.</p>
  <Input bind:value={columnName} label="Neuer Spaltenname" mono />
{/snippet}

<Specimen id="strukturblick/dialog">
  <div class="space-y-4">
    <div class={[frame, 'h-[26rem]']}>
      {@render behind('Strukturblick')}
      <Dialog open preview title="Spalte umbenennen" subtitle="kunden.csv, Spalte 4 von 8" icon="pen">
        {@render renameBody()}
        {#snippet footerStart()}<Badge tone="warn" icon="eye">Vorschau</Badge> Ändert 1 Spaltenkopf, Werte bleiben.{/snippet}
        {#snippet actions()}<Button>Abbrechen</Button><Button variant="primary" icon="check">Übernehmen</Button>{/snippet}
      </Dialog>
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <Button icon="up-right-from-square" onclick={() => (dialogOpen = true)}>Dialog öffnen</Button>
      <p class={note}>Ergebnis: {dialogResult}</p>
    </div>
  </div>
  <Dialog bind:open={dialogOpen} title="Spalte umbenennen" subtitle="kunden.csv, Spalte 4 von 8" icon="pen" initial="input" onclose={() => (dialogResult = 'ohne Änderung geschlossen')}>
    {@render renameBody()}
    {#snippet footerStart()}<Badge tone="warn" icon="eye">Vorschau</Badge> Ändert 1 Spaltenkopf, Werte bleiben.{/snippet}
    {#snippet actions()}
      <Button onclick={() => ((dialogOpen = false), (dialogResult = 'abgebrochen'))}>Abbrechen</Button>
      <Button variant="primary" icon="check" onclick={() => ((dialogOpen = false), (dialogResult = `umbenannt in ${columnName}`))}>Übernehmen</Button>
    {/snippet}
  </Dialog>
</Specimen>

<Specimen id="strukturblick/confirm-dialog">
  <div class="space-y-4">
    <div class={[frame, 'h-[30rem]']}>
      {@render behind('Ablage')}
      <ConfirmDialog
        open
        preview
        title="3 Dokumente endgültig entfernen?"
        consequence="Die Dokumente verschwinden aus der Ablage und aus allen geöffneten Reitern. Rezepte, die sie nutzen, laufen danach nicht mehr."
        items={affected}
        confirmLabel="3 Dokumente entfernen"
      />
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <Button icon="trash-can" onclick={() => (confirmOpen = true)}>Papierkorb leeren …</Button>
      <p class={note}>Ergebnis: {confirmResult}</p>
    </div>
  </div>
  <ConfirmDialog
    bind:open={confirmOpen}
    title="3 Dokumente endgültig entfernen?"
    consequence="Die Dokumente verschwinden aus der Ablage und aus allen geöffneten Reitern. Rezepte, die sie nutzen, laufen danach nicht mehr."
    items={affected}
    confirmLabel="3 Dokumente entfernen"
    onconfirm={() => (confirmResult = 'bestätigt (nur im Muster, nichts entfernt)')}
    oncancel={() => (confirmResult = 'abgebrochen')}
  />
</Specimen>

<Specimen id="strukturblick/backdrop">
  <div class="grid grid-cols-3 gap-4">
    {#each [['page', 'Seitenfarbe 72 % (Blatt, Dialog, Schublade)'], ['filter', 'Filter: Helligkeit 55 %, Sättigung 70 % (Palette)'], ['phone', 'Schwarz 42 % (Telefon)']] as [variant, label] (variant)}
      <div>
        <p class={caption}>{label}</p>
        <div class={[frame, 'h-48']}>
          {@render behind('Inhalt dahinter')}
          <Backdrop variant={/** @type {'page'} */ (variant)} contained />
        </div>
      </div>
    {/each}
  </div>
</Specimen>

{#snippet inspectorCards()}
  <div class="flex flex-col gap-3 pt-3">
    <Card title="Gewählt">
      {#snippet aside()}<TypeBadge type="zahl" tinted />{/snippet}
      <ValueField>2.59</ValueField>
    </Card>
    <Card title="Pfad kopieren">
      <ValueField size="klein">.bestellungen[1].positionen[0].preis</ValueField>
    </Card>
  </div>
{/snippet}

<Specimen id="strukturblick/drawer">
  <div class="space-y-4">
    <div class={[frame, 'h-[26rem]']}>
      {@render behind('Arbeitsplatz unter 1100 px')}
      <Drawer open preview title="Inspektor" icon="circle-info">{@render inspectorCards()}</Drawer>
    </div>
    <Button icon="table-columns" onclick={() => (drawerOpen = true)}>Inspektor als Schublade öffnen</Button>
  </div>
  <Drawer bind:open={drawerOpen} title="Inspektor" icon="circle-info">{@render inspectorCards()}</Drawer>
</Specimen>

{#snippet sheetBody()}
  <p class="m-0 text-sb-klein text-sb-text-3">Zahl, bisher <span class="font-sb-mono">{sheetSaved}</span>, in allen 128 Bestellungen eine Zahl</p>
  <Input bind:value={sheetValue} label="Neuer Wert" mono size="lg" />
  <Segmented options={typeOptions} bind:value={sheetType} label="Typ" class="self-start" />
{/snippet}

<Specimen id="strukturblick/phone-sheet">
  <div class="flex flex-wrap items-start gap-6">
    <div>
      <p class={caption}>Offen (Vorschau)</p>
      <div class="relative h-[36rem] w-[24.375rem] max-w-full overflow-hidden bg-sb-panel sb-lichtkante">
        <PhoneHeader title="bestellungen.json" onback={() => {}} />
        <p class="m-0 p-3 font-sb-mono text-sb-text-2">preis: {sheetSaved}</p>
        <PhoneSheet open preview title="preis ändern">
          {@render sheetBody()}
          {#snippet actions()}<Button size="lg">Abbrechen</Button><Button size="lg" variant="primary">Übernehmen</Button>{/snippet}
        </PhoneSheet>
      </div>
    </div>
    <div>
      <p class={caption}>Bedienbar: Tippen auf den Wert öffnet das Blatt</p>
      <div class="relative h-[36rem] w-[24.375rem] max-w-full overflow-hidden bg-sb-panel sb-lichtkante">
        <PhoneHeader title="bestellungen.json" onback={() => {}} />
        <button
          type="button"
          class="flex min-h-[3.625rem] w-full items-center gap-3 border-0 bg-transparent px-3 text-left font-sb-mono text-sb-text-1 cursor-pointer sb-linie-unten sb-fokus-innen hover:bg-sb-wechsel"
          onclick={() => (sheetOpen = true)}
        >
          preis: {sheetSaved} <span class="ml-auto text-sb-marke text-sb-text-3">Typ {typeNames[/** @type {keyof typeof typeNames} */ (sheetType)]}</span>
        </button>
        <PhoneSheet bind:open={sheetOpen} title="preis ändern" initial="input">
          {@render sheetBody()}
          {#snippet actions()}
            <Button size="lg" onclick={() => (sheetOpen = false)}>Abbrechen</Button>
            <Button size="lg" variant="primary" onclick={() => ((sheetSaved = sheetValue), (sheetOpen = false))}>Übernehmen</Button>
          {/snippet}
        </PhoneSheet>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/command-palette">
  <div class="space-y-4">
    <div class={[frame, 'h-[44rem]']}>
      {@render behind('Strukturblick')}
      <CommandPalette open preview items={commands} query="tab" />
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <Button icon="magnifying-glass" onclick={() => (paletteOpen = true)}>Palette öffnen</Button>
      <p class={note}>Zuletzt ausgeführt: {paletteRan}</p>
    </div>
  </div>
  <CommandPalette bind:open={paletteOpen} items={commands} onrun={(item) => (paletteRan = item.label)} />
</Specimen>

<Specimen id="strukturblick/menu">
  <div class="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-8">
    <div class="min-h-[19rem]">
      <p class={caption}>Offen mit Untermenü, gesperrt und Gefahr</p>
      <div class="relative inline-block">
        <Menu preview title="preis" items={nodeItems} />
      </div>
    </div>
    <div class="space-y-4">
      <div class="relative inline-flex">
        <Button icon="ellipsis" aria-haspopup="menu" aria-expanded={menuOpen} onclick={() => (menuOpen = !menuOpen)}>Aktionen</Button>
        {#if menuOpen}<Menu bind:open={menuOpen} title="preis" items={nodeItems} />{/if}
      </div>
      <div
        role="region"
        aria-label="Fläche mit Kontextmenü"
        oncontextmenu={openContext}
        class="flex h-28 items-center justify-center bg-sb-eingabe text-sb-klein text-sb-text-3 sb-mulde"
      >
        Rechtsklick hier öffnet das Kontextmenü am Zeiger
      </div>
      {#if contextOpen}<Menu bind:open={contextOpen} at={contextAt} title="preis" items={nodeItems} />{/if}
      <p class={note}>Letzte Wahl: {menuLast}</p>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/menu-list">
  <div class="flex min-h-[17rem] flex-wrap items-start gap-10">
    <div>
      <p class={caption}>Haken zum Umschalten, bleibt offen</p>
      <div class="relative inline-block"><Menu preview variant="list" items={columnItems} label="Sichtbare Spalten" /></div>
    </div>
    <div>
      <p class={caption}>Wahl mit Marke rechts</p>
      <div class="relative inline-block"><Menu preview variant="list" items={listPreview} label="Vorauswahl" /></div>
    </div>
    <p class={note}>Sichtbar: {Object.entries(columns).filter(([, on]) => on).map(([k]) => k).join(', ')}</p>
  </div>
</Specimen>

<Specimen id="strukturblick/tooltip">
  <div class="flex min-h-28 flex-wrap items-start gap-10">
    <div>
      <p class={caption}>Sichtbar (Vorschau)</p>
      <Tooltip text="Spalte sortieren" keys={['⇧', 'S']} open>
        {#snippet children(attrs)}<IconButton {...attrs} icon="arrow-down-wide-short" label="Sortieren" />{/snippet}
      </Tooltip>
    </div>
    <div>
      <p class={caption}>Mit Zeiger verweilen oder per Tab hinführen</p>
      <div class="flex gap-2">
        <Tooltip text="Rückgängig: Preis geändert" keys={['⌘', 'Z']}>
          {#snippet children(attrs)}<IconButton {...attrs} icon="rotate-left" label="Rückgängig" />{/snippet}
        </Tooltip>
        <Tooltip text="Wert in die Zwischenablage">
          {#snippet children(attrs)}<Button {...attrs} icon="copy">Kopieren</Button>{/snippet}
        </Tooltip>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/popover">
  <div class="flex min-h-64 flex-wrap items-start gap-10">
    <div>
      <p class={caption}>Offen (Vorschau)</p>
      <Popover title="Allgemeiner Pfad" preview>
        {#snippet trigger(attrs)}<Button {...attrs} icon="circle-info">Pfad</Button>{/snippet}
        <p class="m-0">Alle 342 Werte unter <span class="font-sb-mono text-sb-text-1">.bestellungen[].positionen[].preis</span> sind Zahlen.</p>
      </Popover>
    </div>
    <div>
      <p class={caption}>Bedienbar: Klick öffnet, Escape und Klick außerhalb schließen</p>
      <Popover title="Spanne" bind:open={popoverOpen}>
        {#snippet trigger(attrs)}<Button {...attrs} icon="ruler-horizontal">Spanne</Button>{/snippet}
        <p class="m-0">Von <span class="font-sb-mono text-sb-text-1">0.89</span> bis <span class="font-sb-mono text-sb-text-1">39.90</span>, kein Wert fehlt.</p>
      </Popover>
    </div>
  </div>
</Specimen>
