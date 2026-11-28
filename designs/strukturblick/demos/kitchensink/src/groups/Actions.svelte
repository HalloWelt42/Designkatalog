<script>
  import {
    Button,
    IconButton,
    CloseButton,
    ButtonGroup,
    ToggleButton,
    Segmented,
    Link,
    IconLink,
    HintBadge,
    Badge,
    Surface,
    Icon,
  } from '@designkatalog/strukturblick';
  import Specimen from '../Specimen.svelte';

  const code = 'font-sb-mono text-sb-marke text-sb-text-3';
  const row = 'flex flex-wrap items-center gap-3';

  // Umschalter
  let duplicates = $state(true);
  let wrapLines = $state(false);
  let pinned = $state(false);

  // Segmentwahl
  let view = $state('baum');
  const views = [
    { value: 'baum', label: 'Baum', icon: 'folder-tree' },
    { value: 'editor', label: 'Editor', icon: 'code' },
    { value: 'tabelle', label: 'Tabelle', icon: 'table' },
    { value: 'statistik', label: 'Statistik', icon: 'chart-column' },
    { value: 'struktur', label: 'Struktur', icon: 'diagram-project' },
    { value: 'graph', label: 'Graph', icon: 'circle-nodes' },
    { value: 'vergleich', label: 'Vergleich', icon: 'code-compare' },
  ];
  const viewLabel = $derived(views.find((v) => v.value === view)?.label);

  let depth = $state('3');
  const depths = [
    { value: '1', label: '1' },
    { value: '2', label: '2' },
    { value: '3', label: '3' },
    { value: '4', label: '4' },
    { value: 'alle', label: 'Alle' },
  ];

  let language = $state('jq');
  const languages = [
    { value: 'jq', label: 'jq' },
    { value: 'sql', label: 'SQL' },
    { value: 'jsonpath', label: 'JSONPath' },
    { value: 'suche', label: 'Suche' },
    { value: 'xpath', label: 'XPath', disabled: true, title: 'Nur bei XML' },
  ];
  const languageLabel = $derived(languages.find((l) => l.value === language)?.label);

  let filter = $state('alle');
  const filters = [
    { value: 'alle', label: 'Alle', count: 3 },
    { value: 'fehler', label: 'Fehler', count: 1 },
    { value: 'warnungen', label: 'Warnungen', count: 2 },
  ];

  let tool = $state('bereinigen');
  let toolOpen = $state(true);

  let theme = $state('mittelton');
  const themes = [
    { value: 'mittelton', label: 'Mittelton' },
    { value: 'dunkel', label: 'Dunkel' },
  ];

  let closed = $state(0);
</script>

<Specimen id="strukturblick/button">
  <div class="space-y-4">
    <div class={row}>
      <Button icon="rotate-left">Rückgängig</Button>
      <Button icon="clock-rotate-left" count={14}>Verlauf</Button>
      <Button icon="clone">Duplikate prüfen {#snippet after()}<Badge tone="warn">3</Badge>{/snippet}</Button>
      <Button iconRight="chevron-down">Format JSON</Button>
      <Button icon="table">Als Tabelle</Button>
    </div>
    <div class={row}>
      <Button icon="floppy-disk" loading loadingLabel="Wird abgelegt">Ablegen</Button>
      <Button icon="file-export" disabled>Exportieren</Button>
      <Button href="#el-strukturblick-button" icon="arrow-up-right-from-square">Als Verweis</Button>
      <Button href="#el-strukturblick-button" icon="arrow-up-right-from-square" disabled>Verweis gesperrt</Button>
    </div>
    <p class="m-0 text-sb-marke text-sb-text-2">Ruhe, Hover heller, gedrückt eingelassen; lädt und gesperrt reagieren nicht auf Hover und Drücken.</p>
  </div>
</Specimen>

<Specimen id="strukturblick/button-primary">
  <div class={row}>
    <Button variant="primary" icon="check">Übernehmen</Button>
    <Button variant="primary" icon="file-export">Als JSON Schema</Button>
    <Button variant="primary" icon="play" loading loadingLabel="Rezept läuft">Anwenden</Button>
    <Button variant="primary" icon="dice" disabled title="Bereit nach Block 5">Erzeugen</Button>
  </div>
</Specimen>

<Specimen id="strukturblick/button-danger">
  <div class={row}>
    <Button variant="danger" icon="trash-can">3 Dokumente entfernen</Button>
    <Button variant="danger" icon="trash-can" size="sm">Endgültig löschen</Button>
    <Button variant="danger" icon="trash-can" loading loadingLabel="Wird entfernt">Entfernen</Button>
    <Button variant="danger" icon="trash-can" disabled>Papierkorb leeren</Button>
  </div>
</Specimen>

<Specimen id="strukturblick/button-quiet">
  <div class={row}>
    <Button variant="quiet" icon="xmark">Filter aufheben</Button>
    <Button variant="quiet" icon="table" size="sm">Als Tabelle</Button>
    <Button variant="quiet" icon="copy">Kopieren</Button>
    <Button variant="quiet" icon="trash-can" disabled>Papierkorb leeren</Button>
  </div>
</Specimen>

<Specimen id="strukturblick/button-sizes">
  <div data-el="strukturblick/button-sizes" class="space-y-4">
    {#each [['sm', 'knapp, Zeile minus 6 px'], ['md', 'Standard, Knopfhöhe'], ['lg', 'Telefon, 48 px']] as [size, label] (size)}
      <div class="flex flex-wrap items-center gap-3">
        <span class="w-72 shrink-0 text-sb-klein whitespace-nowrap text-sb-text-2">size="{size}" · {label}</span>
        <Button {size} icon="rotate-left">Rückgängig</Button>
        <Button {size} variant="primary" icon="check">Übernehmen</Button>
        <Button {size} variant="quiet" icon="xmark">Aufheben</Button>
        <Button {size} icon="floppy-disk" loading>Ablegen</Button>
        <Button {size} icon="file-export" disabled>Gesperrt</Button>
      </div>
    {/each}
    <div class="max-w-sm">
      <p class="mt-0 mb-2 text-sb-klein text-sb-text-2">block: volle Breite, nur für Knöpfe mit Text</p>
      <Button block variant="primary" icon="check">Übernehmen</Button>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/icon-button">
  <div class="space-y-4">
    {#each [['xs', 'im Feld'], ['sm', 'knapp'], ['md', 'Standard'], ['lg', 'Telefon, 44 px']] as [size, label] (size)}
      <div class="flex flex-wrap items-center gap-3">
        <span class="w-48 shrink-0 text-sb-klein whitespace-nowrap text-sb-text-2">size="{size}" · {label}</span>
        <IconButton {size} label="Einstellungen" icon="gear" />
        <IconButton {size} label="Wiederholen" icon="rotate-right" disabled />
        <IconButton {size} variant="primary" label="Ausführen" icon="play" />
        <IconButton {size} variant="quiet" label="Spalte sortieren" icon="arrow-down-wide-short" />
        <IconButton {size} label="Anheften" icon="thumbtack" pressed={pinned} onclick={() => (pinned = !pinned)} />
        <IconButton {size} label="Wird geladen" icon="download" loading />
      </div>
    {/each}
    <p class="m-0 text-sb-marke text-sb-text-2">Anheften ist ein Umschalter: {pinned ? 'angeheftet' : 'nicht angeheftet'}.</p>
  </div>
</Specimen>

<Specimen id="strukturblick/close-button">
  <div class="flex flex-wrap items-start gap-8">
    <div class="flex flex-col gap-2">
      <span class="flex items-center gap-2"><CloseButton size="sm" /><CloseButton /><CloseButton size="lg" /><CloseButton disabled /></span>
      <code class={code}>still, feste Maße, gesperrt</code>
    </div>
    <div class="flex flex-col gap-2">
      <span class="inline-flex min-h-11 items-stretch bg-sb-panel text-sb-klein font-semibold sb-erhaben-flach">
        <span class="flex items-center gap-2 pl-3"><Icon name="file-code" />bestellungen.json</span>
        <CloseButton size="inline" label="bestellungen.json schließen" onclick={() => closed++} />
      </span>
      <code class={code}>inline im Reiter</code>
    </div>
    <Surface recipe="floating" class="flex w-80 items-start gap-2 p-3">
      <Icon name="circle-check" class="mt-1 text-sb-gut" />
      <span class="flex-1 text-sb-klein">Preis von 2.49 auf 2.59 geändert{closed ? ` · ${closed}-mal geschlossen` : ''}</span>
      <CloseButton size="sm" label="Meldung schließen" onclick={() => closed++} />
    </Surface>
  </div>
</Specimen>

<Specimen id="strukturblick/button-group">
  <div class="space-y-4">
    <ButtonGroup label="Pfad kopieren als">
      {#each ['jq', 'JSONPath', 'Zeiger', 'PHP', 'Python', 'TypeScript'] as name (name)}<Button>{name}</Button>{/each}
    </ButtonGroup>
    <Surface recipe="flat-2" class="px-3 py-2">
      <ButtonGroup label="Aktionen" arrows align="between">
        <span class="flex flex-wrap items-center gap-2">
          <Button icon="eye">Vorschau</Button>
          <Button icon="scroll">Als Rezeptschritt</Button>
        </span>
        <Button variant="primary" icon="check">Übernehmen</Button>
      </ButtonGroup>
    </Surface>
    <p class="m-0 text-sb-marke text-sb-text-2">Die Aktionsleiste ist eine Werkzeugleiste: Pfeil links und rechts wandern durch die Knöpfe.</p>
  </div>
</Specimen>

<Specimen id="strukturblick/toggle-button">
  <div class="space-y-3">
    <div class={row}>
      <ToggleButton icon="clone" bind:pressed={duplicates}>Duplikate</ToggleButton>
      <ToggleButton icon="arrow-right-arrow-left" bind:pressed={wrapLines}>Umbrechen</ToggleButton>
      <ToggleButton icon="filter" count={2} pressed>Als Facette</ToggleButton>
      <ToggleButton icon="lock" disabled>Gesperrt</ToggleButton>
    </div>
    <p class="m-0 text-sb-marke text-sb-text-2">Gewählt: Duplikate {duplicates ? 'gedrückt' : 'gelöst'}, Umbrechen {wrapLines ? 'gedrückt' : 'gelöst'}</p>
  </div>
</Specimen>

<Specimen id="strukturblick/segmented">
  <div class="space-y-5">
    <div class="space-y-2">
      <p class="m-0 sb-etikett">Ansichtswahl</p>
      <Segmented label="Ansicht" role="tablist" scroll bind:value={view} options={views} />
      <p class="m-0 text-sb-marke text-sb-text-2">Gewählt: {viewLabel}</p>
    </div>
    <div class="flex flex-wrap items-start gap-x-8 gap-y-5">
      <div class="space-y-2">
        <p class="m-0 sb-etikett">Nur Symbole und offenes Werkzeug</p>
        <span class="flex flex-wrap items-center gap-3">
          <Segmented label="Ansicht" iconOnly options={views} value="" />
          {#if toolOpen}
            <Segmented
              label="Offenes Werkzeug"
              bind:value={tool}
              options={[{ value: 'bereinigen', label: 'Bereinigen', icon: 'broom', onclose: () => (toolOpen = false), closeLabel: 'Werkzeug schließen' }]}
            />
          {:else}
            <Button size="sm" icon="broom" onclick={() => (toolOpen = true)}>Bereinigen öffnen</Button>
          {/if}
        </span>
      </div>
      <div class="space-y-2">
        <p class="m-0 sb-etikett">Ebenen</p>
        <Segmented label="Ebenen aufklappen" bind:value={depth} options={depths} />
        <p class="m-0 text-sb-marke text-sb-text-2">Gewählt: {depth === 'alle' ? 'Alle' : `Ebene ${depth}`}</p>
      </div>
      <div class="space-y-2">
        <p class="m-0 sb-etikett">Sprache, ein Teil gesperrt</p>
        <Segmented label="Sprache der Abfrage" bind:value={language} options={languages} />
        <p class="m-0 text-sb-marke text-sb-text-2">Gewählt: {languageLabel}</p>
      </div>
      <div class="space-y-2">
        <p class="m-0 sb-etikett">Mit Zahl</p>
        <Segmented label="Befunde" bind:value={filter} options={filters} />
      </div>
      <div class="space-y-2">
        <p class="m-0 sb-etikett">Mono-Teile und Pfeil</p>
        <span class="flex flex-wrap gap-3">
          <Segmented label="Zahlformat" value="de" options={[{ value: 'de', label: '1.234,50', mono: true }, { value: 'en', label: '1,234.50', mono: true }]} />
          <Segmented label="Gegenseite" value="stand" options={[{ value: 'stand', label: 'Stand 12', icon: 'code-branch', caret: true }, { value: 'datei', label: 'Datei' }]} />
        </span>
      </div>
    </div>
    <div class="max-w-sm space-y-2">
      <p class="m-0 sb-etikett">Volle Breite, Telefon</p>
      <Segmented label="Thema" size="lg" bind:value={theme} options={themes} />
      <p class="m-0 text-sb-marke text-sb-text-2">Gewählt: {themes.find((t) => t.value === theme)?.label}</p>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/link">
  <div class="max-w-[75ch] space-y-4 text-sb-klein">
    <p class="m-0">
      Die Vorlage schreibt <code class="font-sb-mono">angelegt</code> in zwei Schreibweisen. Mehr dazu steht im
      <Link href="#el-strukturblick-link">Lexikon unter Datumsformate</Link>; die Prüfung lässt sich
      <Link href="#el-strukturblick-link" iconRight="arrow-right">als Befund öffnen</Link>.
    </p>
    <p class="m-0">
      <Link href="#el-strukturblick-link" icon="arrow-left">Zurück zur Übersicht</Link>
      <span class="mx-3 text-sb-text-3">·</span>
      <Link href="https://example.org/schema" external>Schema der Schnittstelle</Link>
      <span class="mx-3 text-sb-text-3">·</span>
      <Link href="#el-strukturblick-link" disabled>Gesperrter Verweis</Link>
    </p>
    <p class="m-0 bg-sb-warn-weich px-3 py-2 text-sb-warn">
      Liegt nur in diesem Browser. <Link href="#el-strukturblick-link" tone="inherit">Jetzt herunterladen</Link>
    </p>
  </div>
</Specimen>

<Specimen id="strukturblick/icon-link">
  <div class="space-y-4">
    <div class="flex flex-wrap gap-2">
      <IconLink href="#el-strukturblick-icon-link" icon="book-open">Pfade und Abfragen</IconLink>
      <IconLink href="#el-strukturblick-icon-link" icon="calendar">Datumsformate</IconLink>
      <IconLink href="#el-strukturblick-icon-link" icon="table">In der Tabelle zeigen</IconLink>
      <IconLink href="#el-strukturblick-icon-link" icon="lock" disabled>Gesperrt</IconLink>
    </div>
    <div class="flex flex-wrap gap-2">
      <IconLink href="#el-strukturblick-icon-link" icon="book-open" size="sm">knapp, Zeilenhöhe</IconLink>
      <IconLink href="#el-strukturblick-icon-link" icon="arrow-right" size="sm">Weiter zu Schritt 2</IconLink>
    </div>
  </div>
</Specimen>
