<script>
  import { StatusLight, Button, IconButton, CloseButton, ButtonGroup, ToggleButton, Segmented, Link, IconLink, Surface, Icon, Chip, LABEL } from '@designkatalog/dateiregie';
  import Specimen from '../Specimen.svelte';

  const token = 'dr-code text-dr-text-3';
  const caption = 'text-dr-marke text-dr-text-3';
  const row = 'flex flex-wrap items-center gap-3';
  const reason = 'text-dr-marke text-dr-text-2';

  // Umschalter
  let byName = $state(true);
  let onlySelection = $state(false);
  let saved = $state(false);

  // Segment
  let scheme = $state('system');
  const schemes = [
    { value: 'system', label: 'System' },
    { value: 'hell', label: 'Hell' },
    { value: 'dunkel', label: 'Dunkel' },
  ];
  let casing = $state('wie');
  const casings = [
    { value: 'wie', label: 'wie sie ist' },
    { value: 'klein', label: 'klein' },
    { value: 'gross', label: 'GROSS' },
    { value: 'woerter', label: 'Wortanfänge' },
  ];
  let filter = $state('alle');
  const filters = [
    { value: 'alle', label: 'Alle', count: 7 },
    { value: 'bereit', label: 'Bereit', count: 4 },
    { value: 'gleich', label: 'Gleich', count: 0, disabled: true },
    { value: 'konflikte', label: 'Konflikte', count: 2 },
    { value: 'ausgelassen', label: 'Ausgelassen', count: 1 },
  ];
  let view = $state('auswaehlen');
  const views = [
    { value: 'auswaehlen', label: 'Auswählen', icon: 'filter' },
    { value: 'benennen', label: 'Benennen', icon: 'pen-ruler' },
    { value: 'ergebnis', label: 'Ergebnis', icon: 'circle-check' },
  ];
  let lastAction = $state('');
  const actions = [
    { value: 'alle', label: 'Alle' },
    { value: 'keine', label: 'Keine' },
    { value: 'umkehren', label: 'Umkehren' },
  ];

  let closed = $state(0);
  let parts = $state(['anna', '2026']);
</script>

<Specimen id="dateiregie/button">
  <div class="space-y-4">
    <div class={row}>
      <Button icon="eraser">Zurücksetzen</Button>
      <Button icon="arrow-left">Zur Auswahl</Button>
      <Button icon="clock-rotate-left" count={14}>Verlauf</Button>
      <Button icon="eye" iconVariant="regular">Im Ordner zeigen</Button>
      <Button icon="plus" size="sm">Ersetzung</Button>
    </div>
    <div class={row}>
      <Button icon="wand-magic-sparkles" loading loadingLabel="Leitstelle setzt um">Umsetzen</Button>
      <Button icon="rotate-left" disabled>Rückgängig</Button>
      <Button href="#el-dateiregie-button" icon="clock-rotate-left">Als Verweis</Button>
      <Button href="#el-dateiregie-button" icon="clock-rotate-left" disabled>Verweis gesperrt</Button>
    </div>
    <p class={reason}>Gesperrt: Rückgängig geht erst nach dem Umbenennen. Der Grund steht sichtbar neben dem Knopf, nicht nur im Hinweis.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/button-primary">
  <div class="space-y-3">
    <div class={row}>
      <Button variant="primary" iconRight="arrow-right">Weiter: 7 Dateien benennen</Button>
      <Button variant="primary" icon="pen-to-square">4 Dateien umbenennen</Button>
      <Button variant="primary" iconRight="arrow-right">Weiter im Ordner</Button>
      <Button variant="primary" icon="pen-to-square" loading loadingLabel="Wird umbenannt">Umbenennen</Button>
      <Button variant="primary" iconRight="arrow-right" disabled>Weiter: 0 Dateien benennen</Button>
    </div>
    <p class={reason}>Gesperrt: erst Dateien auswählen.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/button-quiet">
  <div class={row}>
    <Button variant="quiet" icon="xmark">Verwerfen</Button>
    <Button variant="quiet" icon="pen" size="sm">Name von Hand</Button>
    <Button variant="quiet" icon="rotate-left" size="sm">Zurück</Button>
    <Button variant="quiet" icon="chevron-down">+9 Endungen</Button>
    <Button variant="quiet" icon="xmark" disabled>Gesperrt</Button>
  </div>
</Specimen>

<Specimen id="dateiregie/button-danger">
  <div class="space-y-3">
    <div class={row}>
      <Button variant="danger" icon="xmark" size="sm">Abbrechen</Button>
      <Button variant="danger" icon="trash-can">Vorlage löschen</Button>
      <Button variant="danger" icon="trash-can" loading loadingLabel="Wird gelöscht">Löschen</Button>
      <Button variant="danger" icon="trash-can" disabled>Profil löschen</Button>
    </div>
    <p class={reason}>Gesperrt: das letzte Profil bleibt.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/button-danger-solid">
  <div class="space-y-3">
    <div class={row}>
      <Button>Behalten</Button>
      <Button variant="dangerSolid" icon="trash-can">Endgültig löschen</Button>
      <Button variant="dangerSolid" icon="trash-can" size="sm">Vorlage löschen</Button>
      <Button variant="dangerSolid" icon="trash-can" loading loadingLabel="Wird gelöscht">Löschen</Button>
      <Button variant="dangerSolid" icon="trash-can" disabled>Endgültig löschen</Button>
    </div>
    <p class={reason}>Nur für die letzte Bestätigung, die sich nicht umkehren lässt. Gesperrt: erst die Folgen ansehen.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/button-header">
  <div class="space-y-3">
    <div class="flex h-dr-h3 items-center gap-1 rounded-dr-r2 border border-dr-rand bg-dr-leiste px-2">
      <Button variant="header" icon="clock-rotate-left" class="w-36">Verlauf</Button>
      <Button variant="header" icon="bookmark" iconVariant="regular" class="w-36" pressed>Vorlagen</Button>
      <Button variant="header" icon="sliders" class="w-36">Einstellungen</Button>
      <Button variant="header" icon="rotate-left" class="w-36" disabled>Rückgängig</Button>
    </div>
    <p class={reason}>Linksbündig in 500, gedrückt: Vorlagen ist offen. Gesperrt: Rückgängig erst nach dem Umbenennen.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/button-status">
  <div class="space-y-3">
    <div class="flex h-dr-h3 flex-wrap items-center gap-2 rounded-dr-r2 border border-dr-rand bg-dr-leiste px-2">
      <Button variant="status" class="min-w-[11rem]"><StatusLight tone="gut" />Leitstelle bereit</Button>
      <Button variant="status" class="min-w-[11rem]"><StatusLight tone="warn" />Modell fehlt</Button>
      <Button variant="status" class="min-w-[11rem]"><StatusLight tone="fehler" />Leitstelle fehlt</Button>
      <Button variant="status" class="min-w-[11rem]" disabled><StatusLight tone="aus" />Wird geprüft</Button>
    </div>
    <p class={reason}>Neutraler Rand, die Leuchte trägt den Zustand. Gesperrt: die Prüfung läuft.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/button-sizes">
  <div data-el="dateiregie/button-sizes" class="space-y-4">
    {#each [['sm', 'klein, 28 px'], ['md', 'Standard, 36 px'], ['lg', 'groß, 44 px']] as [size, label] (size)}
      <div class="flex flex-wrap items-center gap-3">
        <span class="w-48 shrink-0 text-dr-klein whitespace-nowrap text-dr-text-2">size="{size}" · {label}</span>
        <Button {size} icon="eraser">Zurücksetzen</Button>
        <Button {size} variant="primary" iconRight="arrow-right">Weiter</Button>
        <Button {size} variant="quiet" icon="xmark">Verwerfen</Button>
        <Button {size} pressed>Name</Button>
        <Button {size} square icon="bookmark" iconVariant="regular" aria-label="Als Vorlage speichern" title="Als Vorlage speichern" />
        <Button {size} icon="eraser" disabled>Gesperrt</Button>
      </div>
    {/each}
    <div class="max-w-sm">
      <p class="mb-2 text-dr-klein text-dr-text-2">block: volle Breite, nur für Knöpfe mit Text</p>
      <Button block variant="primary" size="lg" icon="pen-to-square">4 Dateien umbenennen</Button>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/icon-button">
  <div class="space-y-4">
    {#each [['sm', '28 px'], ['md', '36 px'], ['lg', '44 px']] as [size, label] (size)}
      <div class="flex flex-wrap items-center gap-3">
        <span class="w-32 shrink-0 text-dr-klein whitespace-nowrap text-dr-text-2">size="{size}" · {label}</span>
        <IconButton {size} label="Als Vorlage speichern" icon="bookmark" iconVariant="regular" />
        <IconButton {size} label="Neu lesen" icon="rotate-right" variant="quiet" />
        <IconButton {size} label="Name von Hand" icon="pen" variant="quiet" />
        <IconButton {size} label="Einstellungen" icon="sliders" variant="primary" />
        <IconButton {size} label="Vorlage gespeichert" icon="bookmark" iconVariant="regular" pressed={saved} onclick={() => (saved = !saved)} />
        <IconButton {size} label="Löschen" icon="trash-can" variant="danger" />
        <IconButton {size} label="Rückgängig" icon="rotate-left" disabled />
        <IconButton {size} label="Wird geladen" icon="rotate-right" loading />
      </div>
    {/each}
    <p class={reason}>Vorlage speichern ist ein Umschalter: {saved ? 'gespeichert' : 'nicht gespeichert'}. Gesperrt: Rückgängig erst nach dem Umbenennen.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/close-button">
  <div class="flex flex-wrap items-start gap-8">
    <div class="flex flex-col gap-2">
      <span class="flex items-center gap-2"><CloseButton size="xs" /><CloseButton /><CloseButton size="md" /><CloseButton disabled /></span>
      <span class={caption}>Still: 20, 28 und 36 px, gesperrt</span>
    </div>
    <div class="flex flex-col gap-2">
      <div class="flex h-dr-h3 w-80 items-center gap-2 rounded-dr-r2 border border-dr-rand bg-dr-leiste pr-1.5 pl-3">
        <span class="font-bold">Einstellungen</span>
        <CloseButton showLabel size="md" class="ml-auto" onclick={() => closed++} />
      </div>
      <span class={caption}>Mit Wort im Fensterkopf</span>
    </div>
    <Surface recipe="schwebend" class="flex w-80 items-start gap-2 p-3">
      <Icon name="circle-info" class="mt-0.5 text-dr-info" />
      <span class="flex-1 text-dr-klein">4 Dateien umbenannt{closed ? ` · ${closed}-mal geschlossen` : ''}</span>
      <CloseButton label="Meldung schließen" onclick={() => closed++} />
    </Surface>
    <div class="flex flex-col gap-2">
      <span class="flex flex-wrap gap-2">
        {#each parts as part (part)}
          <Chip field="Name enthält" label={part} onremove={() => (parts = parts.filter((p) => p !== part))} />
        {/each}
        {#if !parts.length}<Button size="sm" onclick={() => (parts = ['anna', '2026'])}>Teile zurückholen</Button>{/if}
      </span>
      <span class={caption}>20 px im Chip</span>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/button-group">
  <div class="space-y-4">
    <div>
      <p class={[LABEL, 'mb-2']}>linksbündig, im Fenster</p>
      <ButtonGroup label="Vorlage">
        <Button size="sm">Laden</Button><Button size="sm">Bearbeiten</Button><Button size="sm" variant="danger">Löschen</Button>
      </ButtonGroup>
    </div>
    <Surface class="px-3 py-2">
      <ButtonGroup label="Aktionen" arrows align="end">
        <Button icon="eraser">Zurücksetzen</Button>
        <Button variant="primary" iconRight="arrow-right">Weiter: 7 Dateien benennen</Button>
      </ButtonGroup>
    </Surface>
    <p class={reason}>Rechtsbündig mit dem Primärknopf zuletzt; als Werkzeugleiste wandern Pfeil links und rechts durch die Knöpfe.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/toggle-button">
  <div class="space-y-3">
    <div class={row}>
      <ToggleButton bind:pressed={byName}>Name</ToggleButton>
      <ToggleButton icon="filter" bind:pressed={onlySelection}>Nur Auswahl</ToggleButton>
      <ToggleButton icon="hand" count={1} pressed>Von Hand</ToggleButton>
      <ToggleButton size="sm" pressed>Datum</ToggleButton>
      <ToggleButton disabled>Gesperrt</ToggleButton>
    </div>
    <p class={reason}>Gewählt: Name {byName ? 'gedrückt' : 'gelöst'}, Nur Auswahl {onlySelection ? 'gedrückt' : 'gelöst'}</p>
  </div>
</Specimen>

<Specimen id="dateiregie/segmented">
  <div class="space-y-5">
    <div class="grid max-w-[34rem] gap-2">
      <p class={LABEL}>Farbschema, volle Breite</p>
      <Segmented label="Farbschema" full bind:value={scheme} options={schemes} />
      <p class={reason}>Gewählt: {schemes.find((s) => s.value === scheme)?.label}</p>
    </div>
    <div class="flex flex-wrap items-start gap-x-8 gap-y-5">
      <div class="grid gap-2">
        <p class={LABEL}>Schreibweise</p>
        <Segmented label="Schreibweise" bind:value={casing} options={casings} />
        <p class={reason}>Gewählt: {casings.find((c) => c.value === casing)?.label}</p>
      </div>
      <div class="grid gap-2">
        <p class={LABEL}>Ablauf als Reiter mit Symbol</p>
        <Segmented label="Ablauf" role="tablist" bind:value={view} options={views} />
        <p class={reason}>Gewählt: {views.find((v) => v.value === view)?.label}</p>
      </div>
      <div class="grid gap-2">
        <p class={LABEL}>Nur Symbole</p>
        <Segmented label="Ablauf" iconOnly bind:value={view} options={views} />
      </div>
    </div>
    <div class="flex flex-wrap items-start gap-x-8 gap-y-5">
      <div class="grid gap-2">
        <p class={LABEL}>klein mit Zahl, ein Teil ohne Wirkung gesperrt</p>
        <Segmented label="Zeilen zeigen" size="sm" bind:value={filter} options={filters} />
        <p class={reason}>Gewählt: {filters.find((f) => f.value === filter)?.label}. Gleich ist gesperrt, weil keine Zeile gleich bleibt.</p>
      </div>
      <div class="grid gap-2">
        <p class={LABEL}>klein als Handlungen</p>
        <Segmented label="Haken der gezeigten Zeilen" role="group" size="sm" options={actions} onaction={(v) => (lastAction = actions.find((a) => a.value === v)?.label ?? '')} />
        <p class={reason}>Zuletzt: {lastAction || 'noch keine Handlung'}</p>
      </div>
    </div>
    <div class="grid max-w-[24.375rem] gap-2">
      <p class={LABEL}>groß fürs Telefon, 44 px</p>
      <Segmented label="Schreibweise groß" size="lg" full bind:value={casing} options={casings} />
    </div>
    <div class="grid w-64 gap-2">
      <p class={LABEL}>schmal: bricht um statt zu kürzen</p>
      <Segmented label="Schreibweise schmal" full bind:value={casing} options={casings} />
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/link">
  <div class="grid gap-4">
    <p class="max-w-[65ch] text-dr-klein">
      Die Vorschau zeigt sofort, was passiert. Mehr dazu steht unter <Link href="#el-dateiregie-link">Regeln und Platzhalter</Link>; frühere Läufe
      liegen im <Link href="#el-dateiregie-link" tone="quiet">Verlauf</Link>.
    </p>
    <div class={row}>
      <span class="grid gap-1"><Link href="#el-dateiregie-link">Im Ordner zeigen</Link><span class={caption}>Akzent</span></span>
      <span class="grid gap-1"><Link href="#el-dateiregie-link" tone="quiet">Version v0.6.20</Link><span class={caption}>leise</span></span>
      <span class="grid gap-1"><Link href="#el-dateiregie-link" current>Auswählen</Link><span class={caption}>aktuelle Seite</span></span>
      <span class="grid gap-1"><Link href="https://www.openstreetmap.org" external>Karte der Ablage</Link><span class={caption}>nach außen</span></span>
      <span class="grid gap-1"><Link href="#el-dateiregie-link" disabled>Zum Ergebnis</Link><span class={caption}>gesperrt</span></span>
    </div>
    <p class={reason}>Gesperrt: das Ergebnis gibt es erst nach dem Umbenennen.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/icon-link">
  <div class="grid gap-4">
    <div class={row}>
      <span class="grid gap-1"><IconLink href="#el-dateiregie-icon-link">Weiter zum Benennen</IconLink><span class={caption}>Pfeil hinten</span></span>
      <span class="grid gap-1"><IconLink href="#el-dateiregie-icon-link" iconStart="arrow-left">Zur Auswahl</IconLink><span class={caption}>Symbol vorn</span></span>
      <span class="grid gap-1"><IconLink href="#el-dateiregie-icon-link" iconStart="folder-open" iconVariant="regular" tone="quiet">Ablage</IconLink><span class={caption}>leise mit Ordner</span></span>
      <span class="grid gap-1"><IconLink href="https://www.openstreetmap.org" external>Handbuch der Leitstelle</IconLink><span class={caption}>nach außen</span></span>
      <span class="grid gap-1"><IconLink href="#el-dateiregie-icon-link" disabled>Ergebnis ansehen</IconLink><span class={caption}>gesperrt</span></span>
    </div>
    <p class="text-dr-gross"><IconLink href="#el-dateiregie-icon-link">In 16 px: Alle Vorlagen</IconLink></p>
    <p class={reason}>Gesperrt: das Ergebnis gibt es erst nach dem Umbenennen.</p>
  </div>
</Specimen>
