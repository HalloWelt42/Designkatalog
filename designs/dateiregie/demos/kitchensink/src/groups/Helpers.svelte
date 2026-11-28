<script>
  import {
    FocusArea,
    VisuallyHidden,
    Truncate,
    StretchedLink,
    Surface,
    Grid,
    Icon,
    Button,
    Segmented,
    StateBadge,
    FOCUS_FIELD,
    STRETCHED_SURFACE,
    SELECTED,
    LABEL,
  } from '@designkatalog/dateiregie';
  import Specimen from '../Specimen.svelte';

  const token = 'dr-code text-dr-text-3';
  const caption = 'text-dr-marke text-dr-text-3';
  let order = $state('name');
  const orders = [
    { value: 'name', label: 'Name' },
    { value: 'datum', label: 'Datum' },
    { value: 'groesse', label: 'Größe' },
  ];
  const path = '/Users/beispiel/Ablage/Bücher/Reihen/Märchen/Band 10/Märchen Band 10.epub';
</script>

<Specimen id="dateiregie/focus">
  <p class="mb-3 text-dr-klein text-dr-text-2">Mit Tab hineinspringen: jedes Teil zeigt den Fokus als Fläche und Schrift, nie als Ring.</p>
  <div class="mb-5 flex flex-wrap items-center gap-6">
    <span class={LABEL}>So erscheint der Fokus</span>
    <span class="inline-flex h-dr-h2 items-center rounded-dr-r2 border border-dr-rand bg-dr-akzent-weich px-3 text-dr-klein font-semibold text-dr-akzent">Knopf</span>
    <span class="inline-flex h-dr-h2 items-center rounded-dr-r2 bg-dr-akzent-fokus px-3 text-dr-klein font-semibold text-dr-auf-akzent">Primärknopf</span>
    <span class="inline-flex h-dr-h2 items-center rounded-dr-r2 bg-dr-akzent-weich-2 px-3 text-dr-klein font-semibold text-dr-akzent">gewählter Eintrag</span>
    <span class="inline-flex h-dr-h2 w-48 items-center rounded-dr-r2 border border-dr-rand-stark bg-dr-feld-fokus px-3 text-dr-klein">Feld</span>
  </div>
  <div class="flex flex-wrap items-start gap-6">
    <span class="flex flex-col items-start gap-2"><Button icon="eraser">Zurücksetzen</Button><span class={caption}>Knopf</span></span>
    <span class="flex flex-col items-start gap-2"><Segmented label="Reihenfolge" bind:value={order} options={orders} /><span class={caption}>Segment</span></span>
    <span class="flex flex-col items-start gap-2">
      <FocusArea class="flex h-dr-h2 w-48 items-center gap-2 rounded-dr-r2 border-0 bg-transparent px-2 text-left text-dr-klein font-medium hover:bg-dr-flaeche-2">
        <Icon name="folder" class="text-dr-ordner" />Belege 2026
      </FocusArea>
      <code class={token}>variant="surface"</code>
    </span>
    <span class="flex flex-col items-start gap-2">
      <FocusArea variant="selected" class={['flex h-dr-h2 w-48 items-center gap-2 rounded-dr-r2 border-0 px-2 text-left text-dr-klein', SELECTED]}>
        <Icon name="folder-open" class="text-dr-ordner" />Bücher
      </FocusArea>
      <code class={token}>variant="selected"</code>
    </span>
    <span class="flex flex-col items-start gap-2">
      <input class={['h-dr-h2 w-56 rounded-dr-r2 border border-dr-rand-feld bg-dr-feld px-3 text-dr-gross placeholder:text-dr-text-3', FOCUS_FIELD]} placeholder="anna, 2026" aria-label="Name enthält" />
      <span class={caption}>Feld mit <code class="dr-code">FOCUS_FIELD</code></span>
    </span>
    <span class="flex flex-col items-start gap-2">
      <FocusArea variant="field" as="label" class="flex h-dr-h2 w-56 items-center gap-2 rounded-dr-r2 border border-dr-rand-feld bg-dr-feld px-3">
        <Icon name="magnifying-glass" class="text-dr-text-3" />
        <input class={['h-full min-w-0 flex-1 border-0 bg-transparent p-0', FOCUS_FIELD]} placeholder="Im Ordner suchen" aria-label="Im Ordner suchen" />
      </FocusArea>
      <span class={caption}>Feldrahmen, <code class="dr-code">variant="field"</code></span>
    </span>
  </div>
</Specimen>

<Specimen id="dateiregie/visually-hidden">
  <div class="flex items-center gap-4">
    <span class="inline-flex size-dr-h2 items-center justify-center rounded-dr-r2 border border-dr-rand bg-dr-flaeche">
      <Icon name="circle-check" class="text-dr-gut" />
      <VisuallyHidden>Alle Dateien umbenannt</VisuallyHidden>
    </span>
    <span class="text-dr-klein text-dr-text-2">Das Symbol sagt Vorlesern "Alle Dateien umbenannt"; sichtbar bleibt nur das Symbol.</span>
  </div>
</Specimen>

<Specimen id="dateiregie/truncate">
  <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
    <Surface class="flex h-full flex-col gap-2 p-3">
      <span class={LABEL}>Name am Ende gekürzt</span>
      <Truncate text="Bildschirmfoto 2026-11-02 um 22.08.14 vom Besprechungsraum.png" class="max-w-xs text-dr-klein" />
    </Surface>
    <Surface class="flex h-full flex-col gap-2 p-3">
      <span class={LABEL}>Pfad vorn gekürzt</span>
      <Truncate text={path} from="start" code class="max-w-xs" />
    </Surface>
    <Surface class="flex h-full flex-col gap-2 p-3">
      <span class={LABEL}>Pfad umbrechend</span>
      <Truncate text={path} from="wrap" code class="max-w-xs" />
    </Surface>
  </Grid>
</Specimen>

<Specimen id="dateiregie/stretched-link">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={3}>
    {#each [['Verlauf vom 12.11.2026, 10:30', '4 umbenannt, 2 nicht umbenannt', 'bestaetigt'], ['Verlauf vom 27.09.2026, 20:05', 'unterbrochen nach 3 von 9', 'offen']] as [title, detail, state] (title)}
      <Surface class={['flex h-full flex-col gap-1 p-3 hover:bg-dr-bereich', STRETCHED_SURFACE]}>
        <span class="flex items-center gap-2">
          <StretchedLink href="#el-dateiregie-stretched-link" class="font-semibold">{title}</StretchedLink>
          <StateBadge {state} class="ml-auto" />
        </span>
        <span class="text-dr-klein text-dr-text-2">{detail}</span>
      </Surface>
    {/each}
  </Grid>
</Specimen>
