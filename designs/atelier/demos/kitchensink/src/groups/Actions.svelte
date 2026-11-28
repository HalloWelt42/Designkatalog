<script>
  import { Button, IconButton, CloseButton, ButtonGroup, ToggleButton, Segmented, Link, IconLink, FilterChip, FilterChipGroup, Surface, Icon, HEADLINE } from '@designkatalog/atelier';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-at-status text-at-text-3';
  const col = 'flex flex-col items-start gap-at-l6';

  let sending = $state(false);
  function send() {
    sending = true;
    setTimeout(() => (sending = false), 2500);
  }

  let linked = $state(true);
  let grid = $state(false);
  let snap = $state(true);
  let mode = $state('verlauf');
  const modes = [
    { value: 'verlauf', label: 'Verlauf', icon: 'fill-drip' },
    { value: 'muster', label: 'Muster', icon: 'chess-board' },
    { value: 'textur', label: 'Textur', icon: 'wand-magic-sparkles', disabled: true, reason: 'Nur mit Verbindung zur Leitstelle' },
  ];
  let align = $state('mitte');
  const aligns = [
    { value: 'links', label: 'Linksbündig', icon: 'align-left' },
    { value: 'mitte', label: 'Zentriert', icon: 'align-center' },
    { value: 'rechts', label: 'Rechtsbündig', icon: 'align-right' },
    { value: 'block', label: 'Blocksatz', icon: 'align-justify' },
  ];
  let tab = $state('ebenen');
  const tabs = [
    { value: 'ebenen', label: 'Ebenen', count: 7 },
    { value: 'masken', label: 'Masken', count: 2 },
    { value: 'verlauf', label: 'Verlauf', count: 0, disabled: true, reason: 'Noch keine Schritte' },
  ];
  let view = $state('symbole');
  const views = [
    { value: 'symbole', label: 'Symbole' },
    { value: 'liste', label: 'Liste' },
    { value: 'spalten', label: 'Spalten' },
  ];
  let last = $state('');

  let weich = $state(true);
  let scharf = $state(false);
  let rauschen = $state(false);
  let absichten = $state(['redaktion']);
  const absichtOptionen = [
    { value: 'redaktion', label: 'Artikelbild', icon: 'newspaper', count: 3 },
    { value: 'grafik', label: 'Grafik', icon: 'diagram-project', count: 2 },
    { value: 'freisteller', label: 'Freisteller', icon: 'scissors', count: 1 },
    { value: 'foto', label: 'Foto', icon: 'camera', count: 0, disabled: true, reason: 'Noch kein Projekt mit dieser Absicht' },
  ];
  let kategorie = $state('weichzeichnen');
  const kategorien = [
    { value: 'weichzeichnen', label: 'Weichzeichnen' },
    { value: 'schaerfen', label: 'Schärfen' },
    { value: 'rauschen', label: 'Rauschen' },
    { value: 'stilisieren', label: 'Stilisieren' },
    { value: 'verzerren', label: 'Verzerren' },
  ];
</script>

<Specimen id="atelier/button">
  <div class="space-y-5 pb-8">
    <div class="flex flex-wrap items-center gap-at-l12">
      <Button>Abbrechen</Button>
      <Button icon="rotate-left">Zurücksetzen</Button>
      <Button iconRight="chevron-down">Mehr</Button>
      <Button icon="layer-group" count={7}>Ebenen</Button>
      <Button href="#el-atelier-button" icon="arrow-up-right-from-square">Hilfe öffnen</Button>
      <Button pressed icon="link">Gekoppelt</Button>
      <Button loading={sending} icon="paper-plane" onclick={send}>{sending ? 'Wird gesendet' : 'Auftrag senden'}</Button>
      <Button icon="scissors" disabled reason="Erst eine Auswahl ziehen" reasonShown>Ausschneiden</Button>
    </div>
    <div class="flex flex-wrap items-start gap-8">
      <span class={col}><span class={caption}>Ruhe · gedrückt · lädt · gesperrt</span>
        <span class="flex gap-at-l6"><Button>Exportieren</Button><Button pressed>Exportieren</Button><Button loading>Exportieren</Button><Button disabled reason="Kein Dokument offen">Exportieren</Button></span>
      </span>
      <span class={[col, 'w-56']}><span class={caption}>volle Breite (block) im schmalen Feld</span><Button block icon="download">Exportieren …</Button></span>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/button-primary">
  <div class="flex flex-wrap items-center gap-at-l12 pb-8">
    <Button variant="primary" icon="share-from-square">Weitergeben</Button>
    <Button variant="primary">Übernehmen</Button>
    <Button variant="primary" iconRight="arrow-right">Weiter</Button>
    <Button variant="primary" loading>Übernehmen</Button>
    <Button variant="primary" icon="paper-plane" disabled reason="Nur mit Verbindung zur Leitstelle" reasonShown>Auftrag an die Leitstelle</Button>
  </div>
</Specimen>

<Specimen id="atelier/button-quiet">
  <div class="flex flex-wrap items-center gap-at-l12 pb-8">
    <Button variant="quiet">Abbrechen</Button>
    <Button variant="quiet" icon="eye">Vorher zeigen</Button>
    <Button variant="quiet" size="sm" icon="rotate-left">Alle Regler zurück</Button>
    <Button variant="quiet" disabled reason="Nichts zum Wiederholen" reasonShown icon="rotate-right">Wiederholen</Button>
  </div>
</Specimen>

<Specimen id="atelier/button-danger">
  <div class="flex flex-wrap items-center gap-at-l12 pb-8">
    <Button variant="danger" icon="trash-can" iconVariant="regular">Ebene löschen</Button>
    <Button variant="danger" size="sm" icon="xmark">Maske verwerfen</Button>
    <Button variant="danger" icon="trash-can" iconVariant="regular" disabled reason="Die Hintergrundebene ist gesperrt" reasonShown>Ebene löschen</Button>
  </div>
</Specimen>

<Specimen id="atelier/button-danger-solid">
  <Surface recipe="dialog" class="w-[26rem] max-w-full">
    <p class="px-at-l12 pt-at-l12 pb-at-l8">3 Ebenen werden gelöscht: Licht, Farbe, Pfeil. Rückgängig geht danach noch im Verlauf.</p>
    <div class="flex justify-end gap-at-l6 px-at-l12 py-at-l8 shadow-[inset_0_1px_0_var(--at-rand)]">
      <Button>Abbrechen</Button>
      <Button variant="dangerSolid" icon="trash-can" iconVariant="regular">3 Ebenen löschen</Button>
    </div>
  </Surface>
</Specimen>

<Specimen id="atelier/button-sizes">
  <div data-el="atelier/button-sizes" class="space-y-5">
    <div class="flex flex-wrap items-end gap-8">
      <span class={col}><Button icon="rotate-left">Zurücksetzen</Button><span class={caption}>md · 22 px, Ecke 3 px</span></span>
      <span class={col}><Button size="sm" icon="rotate-left">Zurücksetzen</Button><span class={caption}>sm · kleiner Knopf 20 px, ohne Ecke</span></span>
      <span class={col}><Button size="sm" variant="primary">Als neue Ebene</Button><span class={caption}>sm · Haupt</span></span>
    </div>
    <div>
      <p class={[HEADLINE, 'mb-2']}>Symbolknöpfe je Ort</p>
      <div class="flex flex-wrap items-end gap-8">
        {#each [['xs', '18 x 18 Dokumentreiter'], ['md', '24 x 22 Tafelfuß'], ['tab', '22 x 26 Reiterzeile'], ['bar', '28 x 26 Symbolleiste'], ['lg', '30 x 28 Korrekturen']] as [size, note] (size)}
          <span class={col}>
            <span class="bg-at-leiste"><IconButton size={/** @type {any} */ (size)} label="Ebenen" icon="layer-group" /></span>
            <span class={caption}>{size} · {note}</span>
          </span>
        {/each}
        <span class={col}><IconButton variant="klein" label="Zurücksetzen" icon="rotate-left" /><span class={caption}>klein · 22 x 20</span></span>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/icon-button">
  <div class="space-y-5 pb-8">
    <div class="flex h-at-reiterzeile items-center gap-at-l1 bg-at-leiste px-at-l4 shadow-[inset_0_-1px_0_var(--at-rand)]">
      <span class="px-at-l8 font-semibold">Ebenen</span>
      <span class="ml-auto"></span>
      <IconButton size="tab" label="Tafelmenü" icon="bars" />
      <IconButton size="tab" label="Einklappen" icon="angles-up" />
    </div>
    <div class="flex flex-wrap items-center gap-at-l1 bg-at-flaeche px-at-l4 py-at-l2 shadow-[0_0_0_1px_var(--at-rand)]">
      <IconButton label="Ebenen verknüpfen" icon="link" pressed={linked} onclick={() => (linked = !linked)} />
      <IconButton label="Maske hinzufügen" icon="mask" />
      <IconButton label="Einstellungsebene" icon="circle-half-stroke" />
      <IconButton label="Neue Gruppe" icon="folder" iconVariant="regular" shortcut="⌘G" />
      <IconButton label="Neue Ebene" icon="square-plus" iconVariant="regular" shortcut="⇧⌘N" />
      <IconButton label="Ebene löschen" icon="trash-can" iconVariant="regular" disabled reason="Die Hintergrundebene ist gesperrt" />
      <IconButton label="Auftrag läuft" icon="paper-plane" loading />
      <span class="ml-auto text-at-status text-at-text-2">Verknüpfen: {linked ? 'an' : 'aus'}</span>
    </div>
    <div class="flex flex-wrap items-start gap-8">
      <span class={col}><span class="flex gap-at-l1"><IconButton label="Raster" icon="border-all" /><IconButton label="Raster" icon="border-all" pressed /></span><span class={caption}>Ruhe · an (pressed)</span></span>
      <span class={col}><span class="flex gap-at-l1"><IconButton variant="klein" label="Zurücksetzen" icon="rotate-left" /><IconButton variant="klein" label="Kette" icon="link" pressed /></span><span class={caption}>klein · Ruhe und an</span></span>
      <span class={col}><IconButton label="Maske aus Auswahl" icon="mask" disabled reason="Erst eine Auswahl ziehen" reasonShown /><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/close-button">
  <div class="flex flex-wrap items-start gap-10">
    <span class={col}>
      <span class="flex h-at-reiterzeile items-end bg-at-leiste px-at-l4">
        <span class="flex h-at-reiter items-center gap-at-l6 rounded-t-at-r2 bg-at-grund pr-at-l6 pl-at-l10">Titelbild bei Nacht <span class="font-at-zahl text-at-zahl">62 %</span><CloseButton size="xs" label="Dokument schließen" shortcut="⌘W" /></span>
      </span>
      <span class={caption}>xs im Dokumentreiter</span>
    </span>
    <span class={col}>
      <span class="flex h-at-dialogkopf w-72 items-center bg-at-leiste pr-at-l4 pl-at-l12 shadow-[0_1px_0_var(--at-rand)]">
        <span class="font-semibold">Hilfslinien, Raster und Einrasten</span><CloseButton class="ml-auto" />
      </span>
      <span class={caption}>md im Dialogkopf</span>
    </span>
    <span class={col}>
      <span class="flex h-at-reiterzeile items-center bg-at-leiste px-at-l4"><span class="px-at-l8 font-semibold">Farbe</span><CloseButton size="tab" label="Tafel schließen" /></span>
      <span class={caption}>tab an der schwebenden Tafel</span>
    </span>
    <span class={col}><CloseButton showLabel /><span class={caption}>mit Wort</span></span>
    <span class={col}>
      <span class="flex h-[calc(1.75rem*var(--at-faktor))] items-center gap-at-l2 bg-at-leiste px-at-l8 shadow-[0_1px_0_var(--at-rand)]">
        <IconButton size="fenster" label="Minimieren" icon="minus" /><IconButton size="fenster" label="Maximieren" icon="expand" /><CloseButton size="fenster" variant="fensterZu" label="Fenster schließen" />
      </span>
      <span class={caption}>fenster · 26 x 20, Schließen am Fenster überfahren: Gefahrfläche</span>
    </span>
  </div>
</Specimen>

<Specimen id="atelier/button-group">
  <div class="space-y-5">
    <div>
      <p class={[HEADLINE, 'mb-2']}>Knopfreihe im Dialogfuß, rechtsbündig</p>
      <div class="w-[30rem] max-w-full bg-at-flaeche px-at-l12 py-at-l8 shadow-[0_0_0_1px_var(--at-rand)]">
        <ButtonGroup align="end" label="Dialog"><Button>Abbrechen</Button><Button variant="primary">Übernehmen</Button></ButtonGroup>
      </div>
    </div>
    <div class="flex flex-wrap items-start gap-10">
      <div>
        <p class={[HEADLINE, 'mb-2']}>verbunden (be-gruppe)</p>
        <ButtonGroup joined label="Ebene ausrichten">
          <Button size="sm" icon="arrow-up" onclick={() => (last = 'Nach vorn')}>Nach vorn</Button>
          <Button size="sm" icon="arrow-down" onclick={() => (last = 'Nach hinten')}>Nach hinten</Button>
          <Button size="sm" icon="arrow-turn-down" onclick={() => (last = 'Auf Ebene darunter')}>Auf Ebene darunter</Button>
        </ButtonGroup>
        <p class={['mt-1', caption]}>Zuletzt: {last || 'nichts'}</p>
      </div>
      <div>
        <p class={[HEADLINE, 'mb-2']}>Werkzeugleiste mit Pfeiltasten</p>
        <ButtonGroup arrows label="Ebenen-Fuß" class="gap-at-l1">
          <IconButton label="Verknüpfen" icon="link" />
          <IconButton label="Maske" icon="mask" />
          <IconButton label="Einstellungsebene" icon="circle-half-stroke" />
          <IconButton label="Neue Gruppe" icon="folder" iconVariant="regular" />
          <IconButton label="Neue Ebene" icon="square-plus" iconVariant="regular" />
        </ButtonGroup>
      </div>
      <div class="w-64">
        <p class={[HEADLINE, 'mb-2']}>verbunden, bricht um</p>
        <ButtonGroup joined label="Fixieren">
          <Button size="sm" icon="chess-board">Transparenz</Button>
          <Button size="sm" icon="paintbrush">Pixel</Button>
          <Button size="sm" icon="arrows-up-down-left-right">Lage</Button>
          <Button size="sm" icon="lock">Alles</Button>
        </ButtonGroup>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/toggle-button">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={col}>
      <span class="flex gap-at-l6"><ToggleButton bind:pressed={grid} icon="border-all">Raster</ToggleButton><ToggleButton bind:pressed={snap} icon="magnet">Einrasten</ToggleButton></span>
      <span class={caption}>Raster: {grid ? 'an' : 'aus'} · Einrasten: {snap ? 'an' : 'aus'}</span>
    </span>
    <span class={col}>
      <span class="flex gap-at-l6"><ToggleButton size="md" icon="ruler">Lineale</ToggleButton><ToggleButton size="md" pressed icon="ruler">Lineale</ToggleButton></span>
      <span class={caption}>md · aus und an</span>
    </span>
    <span class={col}>
      <ToggleButton icon="wand-magic-sparkles" disabled reason="Nur mit Verbindung zur Leitstelle">Vorschläge</ToggleButton>
      <span class={caption}>gesperrt mit Grund (überfahren)</span>
    </span>
  </div>
</Specimen>

<Specimen id="atelier/segmented">
  <div class="space-y-5 pb-8">
    <div class="flex flex-wrap items-start gap-10">
      <span class={col}>
        <Segmented label="Füllart" bind:value={mode} options={modes} />
        <span class={caption}>Gewählt: {modes.find((o) => o.value === mode)?.label}; Textur gesperrt mit Grund</span>
      </span>
      <span class={col}>
        <Segmented label="Ausrichtung" bind:value={align} options={aligns} iconOnly size="md" />
        <span class={caption}>nur Symbole · Gewählt: {aligns.find((o) => o.value === align)?.label}</span>
      </span>
      <span class={col}>
        <Segmented label="Tafel" role="tablist" bind:value={tab} options={tabs} />
        <span class={caption}>als Reiterwahl mit Zahlen · Gewählt: {tabs.find((o) => o.value === tab)?.label}</span>
      </span>
    </div>
    <div class="w-72">
      <Segmented label="Ansicht" bind:value={view} options={views} full size="md" />
      <p class={['mt-1', caption]}>volle Breite · Gewählt: {views.find((o) => o.value === view)?.label}</p>
    </div>
    <div class="w-44">
      <Segmented label="Füllart schmal" value="verlauf" options={modes.slice(0, 2).concat([{ value: 'farbe', label: 'Farbe', icon: 'droplet' }])} />
      <p class={['mt-1', caption]}>im schmalen Feld: bricht um</p>
    </div>
    <p class="flex items-center gap-at-l6 text-at-status text-at-text-2"><Icon name="keyboard" />Pfeile wechseln sofort; ein gesperrter Teil bekommt nur den Fokus und nennt seinen Grund.</p>
  </div>
</Specimen>

<Specimen id="atelier/link">
  <div class="space-y-5 pb-8">
    <p class="max-w-[60ch] text-at-text-2">
      Die neue Fassung liegt neben dem Original in der Sammlung. <Link href="#el-atelier-link">Fassungen vergleichen</Link> oder
      <Link href="#el-atelier-link" tone="leise">Verlauf zeigen</Link>; die Anleitung steht in der <Link href="#el-atelier-link" external>Hilfe zu Masken</Link>.
    </p>
    <div class="flex flex-wrap items-start gap-10">
      <span class={col}><Link href="#el-atelier-link">Akzent</Link><span class={caption}>Ruhe · Überfahren: neutraler Strich</span></span>
      <span class={col}><Link href="#el-atelier-link" tone="leise">Leise</Link><span class={caption}>tone leise</span></span>
      <span class={col}><span class="font-at-zahl text-at-zeichen font-semibold"><Link href="#el-atelier-link" tone="erbt">Atelier</Link></span><span class={caption}>erbt (Zeichen der App)</span></span>
      <span class={col}><Link href="#el-atelier-link" current>Projekte</Link><span class={caption}>aktuelle Seite</span></span>
      <span class={col}><Link href="#el-atelier-link" disabled reason="Nur mit Verbindung zur Leitstelle">Auftrag zeigen</Link><span class="h-8"></span><span class={caption}>gesperrt, Grund bei Fokus</span></span>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/icon-link">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={col}><IconLink href="#el-atelier-icon-link" icon="folder-open">Ort in der Kellerwolke zeigen</IconLink><span class={caption}>Akzent</span></span>
    <span class={col}><IconLink href="#el-atelier-icon-link" icon="images" tone="leise">Original im ImageVault</IconLink><span class={caption}>leise</span></span>
    <span class={col}><IconLink href="#el-atelier-icon-link" icon="circle-question" external>Tastenkürzel</IconLink><span class={caption}>extern</span></span>
    <span class={col}><IconLink href="#el-atelier-icon-link" icon="server" disabled reason="Leitstelle nicht erreichbar">Aufträge der Leitstelle</IconLink><span class="h-8"></span><span class={caption}>gesperrt mit Grund</span></span>
  </div>
</Specimen>

<Specimen id="atelier/filter-chip">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={col}>
      <span class="flex flex-wrap gap-at-l3">
        <FilterChip label="Gauß" bind:pressed={weich} />
        <FilterChip label="Unscharf maskieren" bind:pressed={scharf} />
        <FilterChip label="Rauschen" icon="braille" bind:pressed={rauschen} />
      </span>
      <span class={caption}>Gewählt: {[weich && 'Gauß', scharf && 'Unscharf maskieren', rauschen && 'Rauschen'].filter(Boolean).join(', ') || 'nichts'}</span>
    </span>
    <span class={col}><span class="flex gap-at-l3"><FilterChip label="Ruhe" /><FilterChip label="Gewählt" pressed /><FilterChip label="Mit Zahl" count={12} /></span><span class={caption}>Ruhe · gewählt · Zahl</span></span>
    <span class={col}><FilterChip label="Tiefenschärfe" icon="wand-magic-sparkles" disabled reason="Nur mit Verbindung zur Leitstelle" /><span class="h-8"></span><span class={caption}>gesperrt mit Grund</span></span>
  </div>
</Specimen>

<Specimen id="atelier/filter-chip-group">
  <div class="space-y-5 pb-8">
    <div>
      <p class={[HEADLINE, 'mb-2']}>Mehrfachwahl mit "Alle"</p>
      <FilterChipGroup label="Absicht" multiple clearable options={absichtOptionen} bind:value={absichten} />
      <p class={['mt-1', caption]}>Gewählt: {absichten.length ? absichtOptionen.filter((o) => absichten.includes(o.value)).map((o) => o.label).join(', ') : 'Alle'}</p>
    </div>
    <div class="w-64">
      <p class={[HEADLINE, 'mb-2']}>Einfachwahl, schmal: bricht um</p>
      <FilterChipGroup label="Filterart" options={kategorien} bind:value={kategorie} />
      <p class={['mt-1', caption]}>Gewählt: {kategorien.find((o) => o.value === kategorie)?.label}</p>
    </div>
  </div>
</Specimen>
