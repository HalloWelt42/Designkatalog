<script>
  import {
    FocusArea,
    Reason,
    VisuallyHidden,
    Truncate,
    StretchedLink,
    Surface,
    Grid,
    Icon,
    Button,
    IconButton,
    Segmented,
    NumberField,
    AspectRatio,
    FOCUS_FIELD,
    STRETCHED_SURFACE,
    SELECTED,
    HEADLINE,
    TIP_ANCHOR,
  } from '@designkatalog/atelier';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const token = 'font-at-code text-at-einheit text-at-text-3';
  const caption = 'text-at-status text-at-text-3';
  let form = $state('verlauf');
  const forms = [
    { value: 'verlauf', label: 'Verlauf' },
    { value: 'muster', label: 'Muster' },
  ];
  let size = $state(62);
  const path = '/Ablage/Projekte/2026/Artikelbilder/Offline-Wissen/Titelbild bei Nacht (Endfassung).png';
</script>

<Specimen id="atelier/focus">
  <p class="mb-3 text-at-basis text-at-text-2">Mit Tab hineinspringen: jedes Teil zeigt den Fokus als Fläche und Schrift, nie als Ring.</p>
  <div class="mb-5 flex flex-wrap items-center gap-6">
    <span class={HEADLINE}>So erscheint der Fokus</span>
    <span class="inline-flex h-at-knopf items-center rounded-at-r2 border border-at-rand-stark bg-at-hover px-at-l10">Knopf</span>
    <span class="inline-flex h-at-knopf items-center rounded-at-r2 bg-at-akzent-fokus px-at-l10 font-semibold text-at-auf-akzent">Hauptknopf</span>
    <span class="inline-flex h-at-ebene w-40 items-center bg-at-wahl-fokus px-at-l8 font-semibold">gewählte Ebene</span>
    <span class="inline-flex h-at-klein w-32 items-center justify-end border border-at-rand bg-at-flaeche-2 px-at-l4 font-at-zahl text-at-zahl">100</span>
  </div>
  <div class="flex flex-wrap items-start gap-6">
    <span class="flex flex-col items-start gap-2"><Button icon="rotate-left">Zurücksetzen</Button><span class={caption}>Knopf</span></span>
    <span class="flex flex-col items-start gap-2"><Segmented label="Füllart" bind:value={form} options={forms} /><span class={caption}>Segment</span></span>
    <span class="flex flex-col items-start gap-2">
      <FocusArea class="flex h-at-ebene w-48 items-center gap-at-l6 border-0 bg-transparent px-at-l8 text-left hover:bg-at-hover">
        <Icon name="eye" class="text-at-text-2" />Pfeil
      </FocusArea>
      <code class={token}>variant="surface"</code>
    </span>
    <span class="flex flex-col items-start gap-2">
      <FocusArea variant="selected" class={['flex h-at-ebene w-48 items-center gap-at-l6 border-0 px-at-l8 text-left', SELECTED]}>
        <Icon name="eye" class="text-at-text-2" />Buch
      </FocusArea>
      <code class={token}>variant="selected"</code>
    </span>
    <span class="flex flex-col items-start gap-2">
      <input class={['h-at-feld w-48 rounded-at-r1 border border-at-rand bg-at-feld px-at-l4 placeholder:text-at-text-3', FOCUS_FIELD]} placeholder="Name der Ebene" aria-label="Name der Ebene" />
      <span class={caption}>Feld mit <code class={token}>FOCUS_FIELD</code></span>
    </span>
    <span class="flex flex-col items-start gap-2">
      <NumberField label="Zoom" showLabel={false} bind:value={size} unit="%" min={1} max={3200} width="b62" />
      <span class={caption}>Feldrahmen, <code class={token}>FOCUS_FIELD_WITHIN</code></span>
    </span>
  </div>
</Specimen>

<Specimen id="atelier/reason">
  <div class="space-y-4 pb-10">
    <p class="text-at-basis text-at-text-2">Überfahren (nach 400 ms) oder Fokus mit Tab zeigt den Grund unter dem gesperrten Teil; rechts dauerhaft gezeigt.</p>
    <div class="flex flex-wrap items-start gap-x-10 gap-y-12">
      <Button icon="scissors" disabled reason="Erst eine Auswahl ziehen">Ausschneiden</Button>
      <IconButton label="Maske aus Auswahl" icon="mask" disabled reason="Erst eine Auswahl ziehen" />
      <Button variant="primary" icon="paper-plane" disabled reason="Nur mit Verbindung zur Leitstelle">Auftrag senden</Button>
      <Button icon="trash-can" iconVariant="regular" disabled reason="Die Hintergrundebene ist gesperrt" reasonShown>Ebene löschen</Button>
      <button type="button" aria-disabled="true" aria-describedby="grund-eigen" class={[TIP_ANCHOR, 'at-fokus inline-flex h-at-zeile cursor-default items-center gap-at-l6 border-0 bg-transparent px-at-l8 text-at-text-3']}>
        <Icon name="newspaper" />Absicht Redaktion
        <Reason id="grund-eigen" text="Nicht im Profil Redaktion" />
      </button>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/visually-hidden">
  <div class="flex items-center gap-4">
    <span class="inline-flex h-at-ikon-h w-at-ikon-b items-center justify-center text-at-gut">
      <Icon name="cloud-arrow-up" />
      <VisuallyHidden>Gesichert um 14:32</VisuallyHidden>
    </span>
    <span class="text-at-basis text-at-text-2">Das Symbol sagt Vorlesern "Gesichert um 14:32"; sichtbar bleibt nur das Symbol.</span>
  </div>
</Specimen>

<Specimen id="atelier/truncate">
  <Grid cols={{ base: 1, '@4xl': 3 }} gap={12}>
    <div>
      <p class={['mb-1', caption]}>Ende kürzen (Reiter, Ebenenname)</p>
      <Surface class="w-48 max-w-full">
        <p class="flex h-at-ebene items-center gap-at-l6 px-at-l8"><Icon name="eye" class="shrink-0 text-at-text-2" /><Truncate text="Weichzeichnen (Gauß) Hintergrund weich" /></p>
      </Surface>
    </div>
    <div>
      <p class={['mb-1', caption]}>vorn kürzen (Pfad, das Ende bleibt)</p>
      <Surface class="w-64 max-w-full px-at-l8 py-at-l6"><Truncate text={path} from="start" code /></Surface>
    </div>
    <div>
      <p class={['mb-1', caption]}>umbrechen statt kürzen</p>
      <Surface class="w-64 max-w-full px-at-l8 py-at-l6"><Truncate text={path} from="wrap" code /></Surface>
    </div>
  </Grid>
</Specimen>

<Specimen id="atelier/stretched-link">
  <div class="flex flex-wrap gap-6">
    {#each [['Offline-Wissen Titelbild', 'b3', '1200 x 630'], ['Speicherpreise Grafik', 'b2', '1600 x 900']] as [name, bild, size] (name)}
      <Surface class={[STRETCHED_SURFACE, 'w-56 hover:bg-at-hover']}>
        <AspectRatio ratio="karte">
          {#snippet cover()}<Bild bild={bildFuer(bild)} class="size-full object-cover" />{/snippet}
        </AspectRatio>
        <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l2 px-at-l8 py-at-l6">
          <StretchedLink href="#el-atelier-stretched-link" class="font-semibold">{name}</StretchedLink>
          <span class="font-at-zahl text-at-status text-at-text-3">{size} px</span>
        </div>
      </Surface>
    {/each}
  </div>
</Specimen>
