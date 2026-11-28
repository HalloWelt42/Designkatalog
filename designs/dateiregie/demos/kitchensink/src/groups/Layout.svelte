<script>
  import { Container, Grid, Raster, Stack, Spacer, Divider, AspectRatio, Section, Surface, Button, IconButton, Segmented, StateBadge, FileKindBadge, LABEL, RASTER_PART } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const token = 'dr-code text-dr-text-3';
  const caption = 'text-dr-marke text-dr-text-3';
  const cell = 'flex h-dr-h2 items-center justify-center rounded-dr-r2 border border-dr-rand bg-dr-flaeche text-dr-klein';

  // Raster in ganzen Teilen: Breite des Felds wählen und zusehen, wie es nur auf ganze Teilungen springt
  let width = $state('40');
  const widths = [
    { value: '40', label: '40rem' },
    { value: '24', label: '24rem' },
    { value: '12', label: '12rem' },
  ];
  const widthCls = { 40: 'w-[40rem]', 24: 'w-[24rem]', 12: 'w-[12rem]' };
</script>

<Specimen id="dateiregie/container">
  <div class="space-y-3">
    {#each [['narrow', '34rem, Willkommen'], ['dialog', '38rem, kleines Fenster'], ['wide', '60rem, großes Fenster'], ['page', '71.25rem, Seite']] as [size, note] (size)}
      <Container size={size} class="border-x border-dashed border-dr-rand-stark">
        <Surface class="flex h-dr-h2 items-center justify-between px-3 text-dr-klein">
          <code class={token}>size="{size}"</code><span class="text-dr-text-2">{note}</span>
        </Surface>
      </Container>
    {/each}
  </div>
</Specimen>

<Specimen id="dateiregie/grid">
  <div class="space-y-5">
    <div>
      <p class={[LABEL, 'mb-2']}>Spalten je Feldbreite: eine, ab 28rem zwei, ab 48rem vier</p>
      <Grid cols={{ base: 1, '@md': 2, '@3xl': 4 }} gap={3}>
        {#each ['Ausgewählt', 'Im Filter', 'Von Hand', 'Im Ordner'] as name (name)}
          <Surface class="h-full p-3 text-dr-klein">{name}</Surface>
        {/each}
      </Grid>
    </div>
    <div>
      <p class={[LABEL, 'mb-2']}>Mindestbreite 16rem, Tafeln einer Reihe gleich hoch</p>
      <Grid min={16} gap={3}>
        <Surface class="flex h-full flex-col gap-2 p-3"><span class="font-semibold">Bücher</span><span class="text-dr-klein text-dr-text-2">12 Dateien</span></Surface>
        <Surface class="flex h-full flex-col gap-2 p-3">
          <span class="font-semibold">Fotos 2026</span>
          <span class="text-dr-klein text-dr-text-2">48 Dateien, davon 6 ohne Aufnahmedatum; die Vorschau benennt sie nach dem Datum der Änderung.</span>
          <span class="mt-auto"><StateBadge state="hand" /></span>
        </Surface>
        <Surface class="flex h-full flex-col gap-2 p-3"><span class="font-semibold">Belege</span><span class="mt-auto"><StateBadge state="bereit" /></span></Surface>
      </Grid>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/raster">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-3">
      <span class="text-dr-klein text-dr-text-2">Breite des Felds</span>
      <Segmented label="Breite des Felds" size="sm" bind:value={width} options={widths} />
      <span class="text-dr-klein text-dr-text-2">Gewählt: {widths.find((w) => w.value === width)?.label}</span>
    </div>
    <div class={['max-w-full space-y-4', widthCls[width]]}>
      <div>
        <p class={[LABEL, 'mb-2']}>vier: Einfügen</p>
        <Raster teile={4}>
          {#each ['Name', 'Nummer', 'Datum', 'Ordner'] as name (name)}<Button size="sm">{name}</Button>{/each}
        </Raster>
      </div>
      <div>
        <p class={[LABEL, 'mb-2']}>drei: Teilfelder der Nummer</p>
        <Raster teile={3}>
          {#each [['ab', '1'], ['Schritt', '1'], ['Stellen', '3']] as [name, value] (name)}
            <span class={[RASTER_PART, 'grid grid-cols-[var(--dr-teil-b)_minmax(0,1fr)] items-center gap-2']}>
              <span class="text-dr-klein text-dr-text-2">{name}</span>
              <span class="flex h-dr-h2 items-center rounded-dr-r2 border border-dr-rand-feld bg-dr-feld px-3 dr-zahl">{value}</span>
            </span>
          {/each}
        </Raster>
      </div>
      <div>
        <p class={[LABEL, 'mb-2']}>zwei: Profilknöpfe</p>
        <Raster teile={2}>
          <Button size="sm" icon="layer-group">Profil umbenennen</Button>
          <Button size="sm" icon="xmark">Profil entfernen</Button>
        </Raster>
      </div>
    </div>
    <p class="text-dr-marke text-dr-text-2">Vier springt auf zwei und eins, drei auf eins, nie 3 + 1; gerechnet wird aus der Breite des Felds.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/gutters">
  <div data-el="dateiregie/gutters" class="space-y-4">
    {#each [['gap-2', '8 px', 'im Raster, zwischen Knöpfen'], ['gap-3', '12 px', 'zwischen Tafeln, auf der Fläche'], ['gap-4', '16 px', 'im Fensterinhalt']] as [gap, px, use] (gap)}
      <div class="flex flex-wrap items-center gap-4">
        <code class={[token, 'w-28 shrink-0']}>{gap} · {px}</code>
        <div class={['grid w-80 grid-cols-3', gap]}>
          <span class={cell}>1</span><span class={cell}>2</span><span class={cell}>3</span>
        </div>
        <span class="text-dr-marke text-dr-text-2">{use}</span>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="dateiregie/stack">
  <div class="flex flex-wrap items-start gap-8">
    <div class="w-64">
      <p class={[LABEL, 'mb-2']}>senkrecht, Abstand 3</p>
      <Stack gap={3}>
        <Surface class="p-3 text-dr-klein">Titelzeile</Surface>
        <Surface class="p-3 text-dr-klein">Tafeln</Surface>
        <Surface class="p-3 text-dr-klein">Aktionsleiste</Surface>
      </Stack>
    </div>
    <div class="w-96">
      <p class={[LABEL, 'mb-2']}>waagrecht, Abstand 2, umbrechend</p>
      <Stack direction="horizontal" gap={2} wrap align="center">
        <FileKindBadge ending="epub" /><FileKindBadge ending="pdf" /><FileKindBadge ending="jpg" /><FileKindBadge ending="m4a" /><FileKindBadge ending="csv" /><FileKindBadge ending="zip" />
      </Stack>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/spacer">
  <div class="space-y-4">
    {#each [1, 2, 3, 4, 5] as size (size)}
      <div class="flex items-center">
        <span class={cell + ' w-24'}>Teil</span>
        <span class="flex h-dr-h2 bg-dr-akzent-weich"><Spacer axis="horizontal" {size} /></span>
        <span class={cell + ' w-24'}>Teil</span>
        <code class={[token, 'ml-4']}>size={'{'}{size}{'}'}</code>
      </div>
    {/each}
    <Surface class="flex items-center gap-2 p-2">
      <Button size="sm" icon="arrow-left">Zur Auswahl</Button><Spacer grow /><Button size="sm" variant="primary">4 Dateien umbenennen</Button>
    </Surface>
  </div>
</Specimen>

<Specimen id="dateiregie/divider">
  <Grid cols={{ base: 1, '@3xl': 3 }} gap={4}>
    <Surface class="h-full p-3 text-dr-klein">
      <span>Darstellung</span>
      <Divider />
      <span>Leitstelle</span>
    </Surface>
    <Surface class="h-full p-3 text-dr-klein">
      <Divider label="Zuletzt an die Leitstelle" />
      <span>alle E-Books, außer Entwürfe</span>
    </Surface>
    <Surface class="flex h-full items-center gap-3 p-3 text-dr-klein">
      <span>Verlauf</span><Divider orientation="vertical" /><span>Vorlagen</span><Divider orientation="vertical" /><span>Einstellungen</span>
    </Surface>
  </Grid>
</Specimen>

<Specimen id="dateiregie/aspect-ratio">
  <Grid cols={{ base: 1, '@2xl': 2, '@5xl': 4 }} gap={4}>
    {#each [['video', 'b1'], ['photo', 'b2'], ['square', 'b3']] as [ratio, image] (ratio)}
      <div class="flex flex-col gap-2">
        <AspectRatio {ratio}>
          {#snippet cover()}<Bild bild={bildFuer(image)} />{/snippet}
        </AspectRatio>
        <code class={token}>ratio="{ratio}"</code>
      </div>
    {/each}
    <div class="flex flex-col gap-2">
      <AspectRatio ratio="photo" label="Keine Vorschau" />
      <span class={caption}>Ohne Bild</span>
    </div>
  </Grid>
</Specimen>

<Specimen id="dateiregie/section">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={3}>
    <Surface class="h-full p-4">
      <Section title="Darstellung" icon="palette">
        <p class="text-dr-klein text-dr-text-2">Farbschema und Schriftgröße gelten sofort und bleiben gespeichert.</p>
      </Section>
    </Surface>
    <Surface class="h-full p-4">
      <Section title="Regel" icon="pen-ruler">
        {#snippet actions()}<IconButton label="Als Vorlage speichern" icon="bookmark" iconVariant="regular" />{/snippet}
        <p class="text-dr-klein text-dr-text-2">Neuer Name, Einfügen, Ersetzen und Nummer stehen in einer Formtabelle.</p>
      </Section>
    </Surface>
  </Grid>
</Specimen>
