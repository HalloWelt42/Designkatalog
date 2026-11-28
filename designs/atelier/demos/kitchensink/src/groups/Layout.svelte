<script>
  import {
    Container,
    Grid,
    Raster,
    Stack,
    Spacer,
    Divider,
    AspectRatio,
    Section,
    Surface,
    Icon,
    Badge,
    Button,
    IconButton,
    NumberField,
    HEADLINE,
  } from '@designkatalog/atelier';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const token = 'font-at-code text-at-einheit text-at-text-3';
  const caption = 'text-at-status text-at-text-3';
  const cell = 'flex h-full flex-col gap-at-l4 p-at-l8';

  const containers = [
    ['suche', 'Befehlssuche', '560 px'],
    ['dialog', 'Dialog', '640 px'],
    ['einstellungen', 'Einstellungsfenster', '760 px'],
    ['datei', 'Dateidialog', '860 px'],
  ];
  const layers = ['Offline wissen', 'Pfeil', 'Licht', 'Farbe', 'Buch', 'Hintergrund'];
  const presets = [
    ['Titelbild', '1200 x 630', 'Querformat für Artikel'],
    ['Quadrat', '1080 x 1080', 'Kachel und Vorschau'],
    ['Banner', '1920 x 480', 'schmaler Streifen über die volle Breite, bricht bei wenig Platz sauber um'],
    ['Druck A4', '2480 x 3508', 'Hochformat mit 300 dpi'],
  ];
  let deckkraft = $state(100);
  let flaeche = $state(100);
</script>

<Specimen id="atelier/container">
  <div class="space-y-3">
    {#each containers as [size, name, px] (size)}
      <Container size={/** @type {any} */ (size)}>
        <Surface class="flex h-at-dialogkopf items-center gap-at-l8 px-at-l12">
          <span class="font-semibold">{name}</span><code class={token}>size="{size}"</code><span class="ml-auto font-at-zahl text-at-status">{px}</span>
        </Surface>
      </Container>
    {/each}
    <p class={caption}>Höchstbreiten mal Schriftfaktor; schmaler, wenn das umgebende Feld schmaler ist.</p>
  </div>
</Specimen>

<Specimen id="atelier/grid">
  <div class="space-y-5">
    <div>
      <p class={[HEADLINE, 'mb-2']}>Eine, zwei oder vier Spalten nach Feldbreite</p>
      <Grid cols={{ base: 1, '@md': 2, '@3xl': 4 }} gap={8}>
        {#each presets as [name, size, note] (name)}
          <Surface class={cell}>
            <span class="font-semibold">{name}</span>
            <span class="font-at-zahl text-at-zahl">{size} px</span>
            <span class="text-at-status text-at-text-2">{note}</span>
            <span class="mt-auto pt-at-l4"><Button size="sm" icon="plus">Anlegen</Button></span>
          </Surface>
        {/each}
      </Grid>
      <p class={['mt-2', caption]}>Karten einer Reihe sind gleich hoch, der Knopf steht unten.</p>
    </div>
    <div>
      <p class={[HEADLINE, 'mb-2']}>So viele Spalten, wie mit 8rem passen</p>
      <Grid min={8} gap={4}>
        {#each layers as name (name)}
          <Surface recipe="feld" class="flex h-at-ebene items-center gap-at-l6 px-at-l8"><Icon name="layer-group" class="text-at-text-3" />{name}</Surface>
        {/each}
      </Grid>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/raster">
  <div class="space-y-4">
    {#each [['100 %', 'w-full'], ['15rem', 'w-[15rem]'], ['12rem', 'w-[12rem]']] as [label, w] (label)}
      <div class={w}>
        <p class={['mb-1', caption]}>Feldbreite {label}</p>
        <Raster teile={4}>
          {#each ['Links', 'Mitte', 'Rechts', 'Block'] as name (name)}
            <Surface class="flex h-at-ebene items-center justify-center">{name}</Surface>
          {/each}
        </Raster>
      </div>
    {/each}
    <p class={caption}>Vier Teile springen auf zwei und eins, nie auf drei und einen.</p>
  </div>
</Specimen>

<Specimen id="atelier/gutters">
  <div data-el="atelier/gutters" class="space-y-4">
    {#each [[12, 2, 'zwischen Spalten 12 px, zwischen Zeilen 2 px'], [4, 8, 'zwischen Spalten 4 px, zwischen Zeilen 8 px']] as [gx, gy, note] (note)}
      <div>
        <p class={['mb-1', caption]}>{note}</p>
        <Grid cols={3} gap={0} gapX={/** @type {number} */ (gx)} gapY={/** @type {number} */ (gy)}>
          {#each Array(6) as _, i (i)}
            <Surface class="flex h-at-zeile items-center px-at-l8 text-at-status">Zelle {i + 1}</Surface>
          {/each}
        </Grid>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="atelier/stack">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={12}>
    <div>
      <p class={['mb-1', caption]}>senkrecht, Lücke 4 px (Tafelinhalt)</p>
      <Surface class="w-at-tafel max-w-full px-at-l8 py-at-l6">
        <Stack gap={4}>
          <NumberField label="Deckkraft:" bind:value={deckkraft} unit="%" min={0} max={100} vorgabe={100} width="b48" />
          <NumberField label="Fläche:" bind:value={flaeche} unit="%" min={0} max={100} vorgabe={100} width="b48" />
          <span class="text-at-status text-at-text-3">Werte ziehen am Namen</span>
        </Stack>
      </Surface>
    </div>
    <div>
      <p class={['mb-1', caption]}>waagrecht, Lücke 6 px, mittig</p>
      <Stack direction="horizontal" gap={6} align="center" wrap>
        <Button icon="rotate-left">Zurücksetzen</Button>
        <Button>Abbrechen</Button>
        <Button variant="primary">Übernehmen</Button>
      </Stack>
    </div>
  </Grid>
</Specimen>

<Specimen id="atelier/spacer">
  <div class="space-y-3">
    <div class="flex h-at-reiterzeile w-full items-center bg-at-leiste px-at-l4 shadow-[inset_0_-1px_0_var(--at-rand)]">
      <span class="px-at-l8 font-semibold">Ebenen</span><span class="px-at-l8 text-at-text-3">Masken</span>
      <Spacer grow />
      <IconButton size="tab" label="Tafelmenü" icon="bars" />
      <IconButton size="tab" label="Einklappen" icon="angles-up" />
    </div>
    <div class="flex items-start gap-8">
      {#each [2, 4, 6, 12] as size (size)}
        <span class="flex flex-col items-center">
          <span class="h-3 w-10 bg-at-flaeche shadow-[0_0_0_1px_var(--at-rand)]"></span>
          <Spacer size={/** @type {any} */ (size)} />
          <span class="h-3 w-10 bg-at-flaeche shadow-[0_0_0_1px_var(--at-rand)]"></span>
          <span class={['mt-1', caption]}>{size} px</span>
        </span>
      {/each}
    </div>
  </div>
</Specimen>

<Specimen id="atelier/divider">
  <Grid cols={{ base: 1, '@3xl': 3 }} gap={12}>
    <div>
      <p class={['mb-1', caption]}>senkrecht in der Optionsleiste</p>
      <div class="flex h-at-optionen items-center gap-at-l10 bg-at-leiste px-at-l8">
        <span class="inline-flex items-center gap-at-l6 font-semibold"><Icon name="crop-simple" />Zuschneiden</span>
        <Divider orientation="vertical" />
        <span class="text-at-text-2">Seitenverhältnis</span>
      </div>
    </div>
    <div>
      <p class={['mb-1', caption]}>waagrecht im Menü</p>
      <Surface recipe="menue" class="w-at-menue-b max-w-full py-at-l4">
        <p class="px-at-l12 py-at-l4">Rückgängig</p>
        <p class="px-at-l12 py-at-l4">Wiederholen</p>
        <Divider />
        <p class="px-at-l12 py-at-l4">Ausschneiden</p>
      </Surface>
    </div>
    <div>
      <p class={['mb-1', caption]}>als Abschnitt in einer Tafel</p>
      <Surface class="px-at-l8 py-at-l6">
        <p>Modus Normal</p>
        <Divider orientation="section" />
        <p>Deckkraft 100 %</p>
      </Surface>
    </div>
  </Grid>
</Specimen>

<Specimen id="atelier/aspect-ratio">
  <Grid cols={{ base: 2, '@3xl': 5 }} gap={12}>
    {#each [['leinwand', 'Leinwand 1200/630', 'b5'], ['video', 'Variante 16/9', 'b3'], ['karte', 'Projektkarte 16/10', 'b2'], ['quadrat', 'Kachel 1/1', 'b6']] as [ratio, name, bild] (ratio)}
      <span class="flex flex-col gap-at-l4">
        <AspectRatio ratio={/** @type {any} */ (ratio)}>
          {#snippet cover()}<Bild bild={bildFuer(bild)} class="size-full object-cover" />{/snippet}
        </AspectRatio>
        <span class={caption}>{name}</span>
      </span>
    {/each}
    <span class="flex flex-col gap-at-l4">
      <AspectRatio ratio="quadrat" label="Noch kein Bild" />
      <span class={caption}>ohne Bild: Platzhalter</span>
    </span>
  </Grid>
</Specimen>

<Specimen id="atelier/section">
  <div class="flex flex-wrap items-start gap-8">
    <Surface class="w-at-tafel max-w-full px-at-l8 py-at-l6">
      <Section title="Transformieren: Verschieben" icon="arrows-up-down-left-right">
        {#snippet aside()}<Badge plain icon="microchip">Im Browser</Badge>{/snippet}
        <NumberField label="Drehen:" value={0} unit="°" min={-180} max={180} width="b50" />
      </Section>
      <Section title="Weichzeichnen (Gauß)" icon="droplet" line>
        {#snippet aside()}<Badge plain tone="flieder" icon="server">Leitstelle</Badge>{/snippet}
        <NumberField label="Radius:" value={4} unit="px" min={0} max={250} step={0.1} width="b54" />
      </Section>
    </Surface>
    <p class="max-w-[40ch] text-at-status text-at-text-2">Tafeltitel 600 mit Symbol, rechts der Rechenort; der zweite Abschnitt beginnt mit der Abschnittslinie.</p>
  </div>
</Specimen>
