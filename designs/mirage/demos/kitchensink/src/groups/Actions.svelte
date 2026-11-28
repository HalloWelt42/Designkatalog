<script>
  import { ToggleGroup } from '@designkatalog/mirage';
  import { Button, ButtonGlow, ButtonGroup, IconButton, ToggleButton, ToggleSegmented, Link, CloseButton } from '@designkatalog/mirage';
  import Specimen from '../Specimen.svelte';

  // Varianten mit Kennung, jede bekommt einen eigenen Musterblock
  const variants = [
    { variant: 'primary', id: 'mirage/button-primary', label: 'Speichern' },
    { variant: 'contrast', id: 'mirage/button-contrast', label: 'Jetzt starten' },
    { variant: 'secondary', id: 'mirage/button-secondary', label: 'Abbrechen' },
    { variant: 'outline', id: 'mirage/button-outline', label: 'Zur Übersicht' },
    { variant: 'gradient', id: 'mirage/button-gradient', label: 'Freischalten' },
    { variant: 'accent', id: 'mirage/button-accent', label: 'Bestätigen' },
    { variant: 'lime', id: 'mirage/button-lime', label: 'Unterstützen' },
    { variant: 'orchid', id: 'mirage/button-orchid', label: 'Weiter' },
    { variant: 'white', id: 'mirage/button-white', label: 'Mehr erfahren', surface: 'tint' },
    { variant: 'glass', id: 'mirage/button-glass', label: 'Ansehen', surface: 'tint' },
    { variant: 'ghost', id: 'mirage/button-ghost', label: 'Bearbeiten' },
    { variant: 'soft', id: 'mirage/button-soft', label: 'Kopieren' },
    { variant: 'text', id: 'mirage/button-text', label: 'Alle anzeigen' },
    { variant: 'danger', id: 'mirage/button-danger', label: 'Entfernen' },
    { variant: 'danger-soft', id: 'mirage/button-danger-soft', label: 'Verwerfen' },
  ];

  const tint = 'rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 p-6 dark:from-violet-800 dark:to-indigo-950';

  let busy = $state(false);
  function runBusy() {
    busy = true;
    setTimeout(() => (busy = false), 1800);
  }

  let align = $state('left');
  let bold = $state(true);
  let italic = $state(false);
  let muted = $state(false);
  let period = $state('month');
  let closed = $state(false);
</script>

{#each variants as v (v.id)}
  <Specimen id={v.id}>
    <div class={['flex flex-wrap items-center gap-4', v.surface === 'tint' && tint]}>
      <Button variant={v.variant}>{v.label}</Button>
      <Button variant={v.variant} icon="plus">{v.label}</Button>
      <Button variant={v.variant} arrow>{v.label}</Button>
      <Button variant={v.variant} shape="pill" arrow>Pille</Button>
      <Button variant={v.variant} loading>{v.label}</Button>
      <Button variant={v.variant} disabled>Gesperrt</Button>
      <Button variant={v.variant} href="#el-{v.id.replace('/', '-')}" iconRight="arrow-up-right-from-square">Als Verweis</Button>
      {#if v.variant === 'primary'}
        <Button onclick={runBusy} loading={busy} icon="floppy-disk">Klicken lädt kurz</Button>
      {/if}
    </div>
    <p class="mt-4 text-xs text-gray-500 dark:text-zinc-400">Überfahren zeigt den Hover-Zustand, Tab den Fokusring.</p>
  </Specimen>
{/each}

<Specimen id="mirage/button-sizes">
  <div data-el="mirage/button-sizes" class="space-y-4">
    {#each ['sm', 'md', 'lg'] as size (size)}
      <div class="flex flex-wrap items-center gap-3">
        <span class="w-8 font-mono text-xs text-gray-500 dark:text-zinc-400">{size}</span>
        <Button {size}>Primär</Button>
        <Button {size} variant="secondary">Zweit</Button>
        <Button {size} variant="outline" icon="download">Laden</Button>
        <Button {size} variant="contrast" shape="pill" arrow>Pille</Button>
        <Button {size} variant="text" arrow>Text</Button>
      </div>
    {/each}
    <div class="max-w-56"><Button block variant="primary" size="lg">Volle Breite</Button></div>
  </div>
</Specimen>

<Specimen id="mirage/button-glow">
  <div class="flex flex-wrap items-center gap-6">
    <ButtonGlow>Jetzt ansehen</ButtonGlow>
    <ButtonGlow size="lg" href="#el-mirage-button-glow">Großer Leuchtring</ButtonGlow>
    <ButtonGlow disabled>Gesperrt</ButtonGlow>
  </div>
</Specimen>

<Specimen id="mirage/icon-button-ghost">
  <div class="flex flex-wrap items-center gap-3">
    {#each ['sm', 'md', 'lg'] as size (size)}
      <IconButton label="Bearbeiten" icon="pen" {size} />
    {/each}
    <IconButton label="Teilen" icon="share-nodes" shape="round" />
    <IconButton label="Lädt" icon="rotate" loading />
    <IconButton label="Gesperrt" icon="trash" disabled />
  </div>
</Specimen>

<Specimen id="mirage/icon-button-soft">
  <div class="flex flex-wrap items-center gap-3">
    {#each ['sm', 'md', 'lg'] as size (size)}
      <IconButton variant="soft" label="Kopieren" icon="copy" {size} />
    {/each}
    <IconButton variant="soft" label="Merken" icon="bookmark" iconVariant="regular" shape="round" />
    <IconButton variant="soft" label="Gesperrt" icon="copy" disabled />
  </div>
</Specimen>

<Specimen id="mirage/icon-button-solid">
  <div class="flex flex-wrap items-center gap-3">
    {#each ['sm', 'md', 'lg'] as size (size)}
      <IconButton variant="solid" label="Hinzufügen" icon="plus" {size} />
    {/each}
    <IconButton variant="solid" label="Senden" icon="paper-plane" shape="round" />
    <IconButton variant="solid" label="Lädt" loading />
  </div>
</Specimen>

<Specimen id="mirage/icon-button-danger">
  <div class="flex flex-wrap items-center gap-3">
    <IconButton variant="danger" label="Video ansehen" icon="play" size="sm" shape="round" />
    <IconButton variant="danger" label="Entfernen" icon="trash" />
    <IconButton variant="danger" label="Entfernen" icon="trash" shape="round" size="lg" />
    <IconButton variant="danger" label="Gesperrt" icon="trash" disabled />
  </div>
</Specimen>

<Specimen id="mirage/icon-button-glass">
  <div class="{tint} flex flex-wrap items-center gap-6">
    <IconButton variant="glass" label="Abspielen" icon="play" shape="round" />
    <IconButton variant="glass" label="Abspielen" icon="play" shape="round" size="lg" />
    <IconButton variant="glass" label="Vollbild" icon="expand" />
  </div>
</Specimen>

<Specimen id="mirage/button-group">
  <div class="flex flex-col items-start gap-5">
    <ButtonGroup
      label="Aktionen"
      items={[
        { label: 'Neu', icon: 'plus' },
        { label: 'Duplizieren', icon: 'copy' },
        { label: 'Archivieren', icon: 'box-archive', disabled: true },
      ]}
    />
    <ButtonGroup
      label="Ausrichtung"
      bind:value={align}
      items={[
        { label: 'Links', value: 'left', icon: 'align-left', iconOnly: true },
        { label: 'Mitte', value: 'center', icon: 'align-center', iconOnly: true },
        { label: 'Rechts', value: 'right', icon: 'align-right', iconOnly: true },
      ]}
    />
    <ButtonGroup size="sm" label="Ansicht" items={[{ label: 'Tag' }, { label: 'Woche' }, { label: 'Monat' }]} />
    <p class="text-xs text-gray-500 dark:text-zinc-400">Ausrichtung: {({ left: 'links', center: 'Mitte', right: 'rechts' })[align]}</p>
  </div>
</Specimen>

<Specimen id="mirage/toggle-button">
  <div class="flex flex-wrap items-center gap-3">
    <ToggleButton bind:pressed={bold} icon="bold">Fett</ToggleButton>
    <ToggleButton bind:pressed={italic} icon="italic">Kursiv</ToggleButton>
    <ToggleButton bind:pressed={muted} icon="volume-high" iconPressed="volume-xmark" shape="pill" size="sm">
      {muted ? 'Stumm' : 'Ton an'}
    </ToggleButton>
    <ToggleButton disabled icon="lock">Gesperrt</ToggleButton>
  </div>
</Specimen>

<Specimen id="mirage/toggle-segmented">
  <div class="flex flex-col items-start gap-5">
    <ToggleSegmented
      label="Abrechnungszeitraum"
      bind:value={period}
      options={[
        { value: 'month', label: 'Monatlich' },
        { value: 'year', label: 'Jährlich', badge: '-20 %' },
      ]}
    />
    <ToggleSegmented
      label="Ansicht"
      options={[
        { value: 'list', label: 'Liste' },
        { value: 'grid', label: 'Raster' },
        { value: 'map', label: 'Karte', disabled: true },
      ]}
    />
    <p class="text-xs text-gray-500 dark:text-zinc-400">Gewählt: {period === 'month' ? 'Monatlich' : 'Jährlich'}</p>
  </div>
</Specimen>

<Specimen id="mirage/link-arrow">
  <div class="flex flex-wrap items-center gap-6">
    <Link href="#el-mirage-link-arrow">Mehr erfahren</Link>
    <Link href="#el-mirage-link-arrow" tone="indigo">Zur Anleitung</Link>
    <Link href="#el-mirage-link-arrow" tone="blue">Blau</Link>
    <Link href="#el-mirage-link-arrow" tone="emerald">Smaragd</Link>
    <Link href="#el-mirage-link-arrow" tone="sky">Himmel</Link>
  </div>
</Specimen>

<Specimen id="mirage/link-back">
  <Link variant="back" href="#el-mirage-link-back">Zurück zur Übersicht</Link>
</Specimen>

<Specimen id="mirage/link-icon">
  <div class="flex flex-wrap items-center gap-6">
    <Link variant="icon" icon="book-open" tone="indigo" href="#el-mirage-link-icon">Anleitung lesen</Link>
    <Link variant="icon" icon="download" tone="neutral" href="#el-mirage-link-icon">Datei laden</Link>
    <Link variant="icon" icon="globe" tone="indigo" href="#el-mirage-link-icon" external>Externe Seite</Link>
  </div>
</Specimen>

<Specimen id="mirage/link-chip">
  <div class="flex flex-wrap items-center gap-3">
    <Link variant="chip" icon="mobile-screen" href="#el-mirage-link-chip">Telefon</Link>
    <Link variant="chip" icon="desktop" href="#el-mirage-link-chip">Rechner</Link>
    <Link variant="chip" icon="tablet-screen-button" href="#el-mirage-link-chip">Tablet</Link>
  </div>
</Specimen>

<Specimen id="mirage/link-lift">
  <p class="max-w-xl text-gray-600 dark:text-zinc-400">
    Ein kurzer Hinweistext mit einem <Link variant="lift" href="#el-mirage-link-lift">betonten Verweis</Link>, der sich beim Überfahren
    anhebt.
  </p>
</Specimen>

<Specimen id="mirage/link-inline">
  <p class="max-w-xl text-gray-600 dark:text-zinc-400">
    Weitere Angaben stehen im <Link variant="inline" href="#el-mirage-link-inline">Abschnitt zur Einrichtung</Link>, der Rest folgt weiter unten.
  </p>
</Specimen>

<Specimen id="mirage/link-underline">
  <div class="flex flex-wrap gap-6 text-sm">
    <Link variant="underline" href="#el-mirage-link-underline">Impressum</Link>
    <Link variant="underline" href="#el-mirage-link-underline">Datenschutz</Link>
    <Link variant="underline" href="#el-mirage-link-underline">Nutzungsbedingungen</Link>
  </div>
</Specimen>

<Specimen id="mirage/close-button">
  <div class="flex flex-wrap items-start gap-6">
    <div class="relative w-72 rounded-2xl bg-white p-6 shadow-xl ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10">
      <CloseButton class="absolute top-4 right-4" />
      <p class="font-semibold text-gray-900 dark:text-white">Titel</p>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">Kurzer Hinweistext im Dialog.</p>
    </div>
    {#if !closed}
      <div class="flex items-center gap-3 rounded-xl bg-white py-2 ps-4 pe-2 text-sm ring-1 ring-zinc-200/80 dark:bg-white/5 dark:ring-white/10">
        Hinweis zum Ausblenden
        <CloseButton size="sm" label="Hinweis ausblenden" onclick={() => (closed = true)} />
      </div>
    {:else}
      <Button variant="soft" size="sm" onclick={() => (closed = false)}>Hinweis zeigen</Button>
    {/if}
    <CloseButton disabled />
  </div>
</Specimen>


<Specimen id="mirage/toggle-group">
  {@const genres = [{ value: 'alle', label: 'Alle' }, { value: 'eins', label: 'Erste Wahl' }, { value: 'zwei', label: 'Zweite Wahl' }, { value: 'drei', label: 'Dritte Wahl', disabled: true }]}
  <div class="space-y-4">
    <ToggleGroup label="Einzelwahl" options={genres} value="alle" />
    <ToggleGroup label="Mehrfachwahl" options={genres} multiple value={['eins']} shape="rounded" />
  </div>
</Specimen>
