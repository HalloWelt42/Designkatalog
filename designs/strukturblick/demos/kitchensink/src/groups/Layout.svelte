<script>
  import { Container, Grid, Stack, Spacer, Divider, AspectRatio, Section, Surface, Button, IconButton, Counter, FormatBadge } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  // Musterkästchen: erhaben bündig, damit Raster und Abstände auf dem Seitengrund sichtbar werden
  const box = 'flex min-h-(--sb-zeile) items-center justify-center bg-sb-panel px-2 font-sb-mono text-sb-marke sb-erhaben-flach';
  const code = 'font-sb-mono text-sb-marke text-sb-text-3';
</script>

<Specimen id="strukturblick/container">
  <div class="space-y-3 overflow-hidden">
    {#each [['page', 'Seite, 1120 px'], ['tool', 'Werkzeugfläche, 1180 px'], ['gallery', 'Galerie, 1200 px'], ['full', 'volle Breite']] as [size, label] (size)}
      <Container {size} class="shadow-[inset_0_0_0_1px_var(--sb-rand-2)]">
        <div class={box}>size="{size}" · {label}</div>
      </Container>
    {/each}
  </div>
</Specimen>

<Specimen id="strukturblick/grid">
  <div class="space-y-5">
    <div>
      <p class="mt-0 mb-2 text-sb-marke text-sb-text-2">Feste Spalten: cols={6}</p>
      <Grid cols={6} gap={2}>
        {#each Array(6) as _, i (i)}<div class={box}>{i + 1}</div>{/each}
      </Grid>
    </div>
    <div>
      <p class="mt-0 mb-2 text-sb-marke text-sb-text-2">Nach Feldbreite: 1 Spalte, ab @md 2, ab @3xl 4</p>
      <Grid cols={{ base: 1, '@md': 2, '@3xl': 4 }} gap={3}>
        {#each ['Validieren', 'Bereinigen', 'Reparieren', 'Konvertieren'] as name (name)}
          <Surface class="flex h-full flex-col p-3">
            <span class="font-semibold">{name}</span>
            <span class="text-sb-klein text-sb-text-2">{name === 'Bereinigen' ? 'Facetten, ähnliche Werte und Typen mit Vorschau vor dem Übernehmen.' : 'Werkzeug mit Befunden.'}</span>
            <span class="mt-auto pt-2 text-sb-marke text-sb-text-3">Fußzeile mit mt-auto</span>
          </Surface>
        {/each}
      </Grid>
    </div>
    <div class="w-[21rem] max-w-full">
      <p class="mt-0 mb-2 text-sb-marke text-sb-text-2">Feld 21rem: 1 Spalte, ab @xs (20rem) 2</p>
      <Grid cols={{ base: 1, '@xs': 2 }} gap={2}>
        {#each ['Spalte', 'Wert'] as name (name)}<div class={box}>{name}</div>{/each}
      </Grid>
    </div>
    <div>
      <p class="mt-0 mb-2 text-sb-marke text-sb-text-2">Nach Mindestbreite: min={16} (so viele Spalten, wie 16rem passen)</p>
      <Grid min={16} gap={3}>
        {#each ['bestellungen.json', 'kunden.csv', 'dienste.yaml', 'lager.tsv', 'ereignisse.ndjson'] as file (file)}
          <Surface recipe="flat" class="flex h-full items-center gap-2 px-3 py-2">
            <span class="min-w-0 truncate text-sb-klein">{file}</span>
            <FormatBadge format={file.split('.')[1]} class="ml-auto" />
          </Surface>
        {/each}
      </Grid>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/gutters">
  <div data-el="strukturblick/gutters" class="space-y-3">
    {#each [[1, '4 px'], [2, '8 px'], [3, '12 px, Vorgabe der Raster'], [5, '24 px']] as [gap, label] (gap)}
      <div>
        <p class="mt-0 mb-1 text-sb-marke text-sb-text-2">gap={gap} · {label}</p>
        <Grid cols={4} {gap}>
          {#each Array(4) as _, i (i)}<div class={box}>a{gap}</div>{/each}
        </Grid>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="strukturblick/spacer">
  <div class="flex flex-wrap items-start gap-8">
    {#each [1, 3, 5, 6] as size (size)}
      <div class="flex w-28 flex-col">
        <div class={box}>oben</div>
        <div class="bg-sb-akzent-weich"><Spacer {size} /></div>
        <div class={box}>size={size}</div>
      </div>
    {/each}
    <div class="flex min-w-72 flex-1 items-center bg-sb-panel-2 px-2 py-1 sb-erhaben-flach">
      <span class="text-sb-klein">Links</span>
      <Spacer grow />
      <Button size="sm" icon="check">Rechts mit grow</Button>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/stack">
  <div class="flex flex-wrap items-start gap-8">
    <div class="w-56">
      <p class="mt-0 mb-2 text-sb-marke text-sb-text-2">senkrecht, gap={2}</p>
      <Stack gap={2}>
        <div class={box}>Eins</div><div class={box}>Zwei</div><div class={box}>Drei</div>
      </Stack>
    </div>
    <div class="min-w-0 flex-1">
      <p class="mt-0 mb-2 text-sb-marke text-sb-text-2">waagrecht, gap={3}, align="center", wrap</p>
      <Stack direction="horizontal" gap={3} align="center" wrap>
        <div class={box}>Eins</div><div class={box}>Zwei</div><div class={box}>Drei</div><IconButton label="Mehr" icon="ellipsis" />
      </Stack>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/divider">
  <Surface class="max-w-2xl space-y-4 p-4">
    <p class="m-0 text-sb-klein">Text darüber</p>
    <Divider />
    <p class="m-0 text-sb-klein">stärkere Linie darunter</p>
    <Divider strong />
    <Divider label="Ordner" />
    <div class="flex min-h-(--sb-zeile) items-center gap-3 text-sb-klein">
      <span>Mittelton</span><span>Dunkel</span><Divider orientation="vertical" /><span>Klein</span><span>Mittel</span><span>Groß</span>
    </div>
  </Surface>
</Specimen>

<Specimen id="strukturblick/aspect-ratio">
  <Grid cols={{ base: 2, '@3xl': 5 }} gap={3}>
    {#each [['video', '16:9', 'b1'], ['photo', '4:3', 'b2'], ['square', '1:1', 'b3'], ['portrait', '3:4', 'b4']] as [ratio, label, image] (ratio)}
      <div class="flex flex-col gap-1">
        <AspectRatio {ratio}>
          {#snippet cover()}<Bild bild={bildFuer(image)} />{/snippet}
        </AspectRatio>
        <code class={code}>ratio="{ratio}" · {label}</code>
      </div>
    {/each}
    <div class="flex flex-col gap-1">
      <AspectRatio ratio="video" />
      <code class={code}>ohne Bild</code>
    </div>
  </Grid>
</Specimen>

<Specimen id="strukturblick/section">
  <Surface class="max-w-xl p-3">
    <Section title="Alle Werte dieses Pfads">
      {#snippet actions()}<Counter value={342} />{/snippet}
      <p class="m-0 font-sb-mono text-sb-klein text-sb-text-2">.bestellungen[].positionen[].preis</p>
    </Section>
    <Section title="Pfad kopieren" class="mt-3">
      {#snippet actions()}<IconButton label="Pfad kopieren" icon="copy" variant="quiet" size="sm" />{/snippet}
      <div class="flex flex-wrap gap-2">
        <Button size="sm">jq</Button><Button size="sm">JSONPath</Button><Button size="sm">Zeiger</Button>
      </div>
    </Section>
  </Surface>
</Specimen>
