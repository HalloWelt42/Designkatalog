<script>
  import { FocusRing, VisuallyHidden, Truncate, StretchedLink, Surface, Grid, Icon, Button, Segmented, HintBadge, FOCUS_RING_FIELD, SURFACE } from '@designkatalog/strukturblick';
  import Specimen from '../Specimen.svelte';

  const code = 'font-sb-mono text-sb-marke text-sb-text-3';
  let level = $state('2');
  const path = '.bestellungen[1].positionen[0].artikel.lager.fach.preis';
</script>

<Specimen id="strukturblick/focus-ring">
  <p class="mt-0 mb-3 text-sb-klein text-sb-text-2">Mit Tab hineinspringen: jeder Teil zeigt den Ring in der Akzentfläche.</p>
  <div class="mb-5 flex flex-wrap items-center gap-6">
    <span class="sb-etikett">So erscheint der Ring</span>
    <span class="inline-flex min-h-(--sb-knopf-hoehe) items-center rounded-sb-knopf bg-sb-panel-2 px-3 text-sb-klein font-medium outline-2 outline-offset-2 outline-sb-akzent-flaeche sb-verlauf sb-knopf-schatten">außen</span>
    <span class="inline-flex rounded-sb-knopf bg-sb-mulde p-[3px] sb-mulde"><span class="inline-flex min-h-[calc(var(--sb-knopf-hoehe)-0.375rem)] items-center rounded-sb-teil px-3 text-sb-klein font-medium text-sb-text-2 outline-2 -outline-offset-2 outline-sb-akzent-flaeche">innen</span></span>
    <span class="inline-flex min-h-(--sb-knopf-hoehe) w-40 items-center bg-sb-eingabe px-3 text-sb-text-3 shadow-[var(--sb-vertieft),0_0_0_2px_var(--sb-akzent-flaeche)]">Feld</span>
  </div>
  <div class="flex flex-wrap items-center gap-6">
    <span class="flex flex-col items-start gap-2"><Button icon="copy">Pfad kopieren</Button><code class={code}>außen, 2 px Abstand</code></span>
    <span class="flex flex-col items-start gap-2">
      <Segmented label="Ebenen" bind:value={level} options={['1', '2', '3', '4'].map((v) => ({ value: v, label: v })).concat([{ value: 'alle', label: 'Alle' }])} />
      <code class={code}>innen im Segment</code>
    </span>
    <span class="flex flex-col items-start gap-2">
      <label class={[SURFACE.field, FOCUS_RING_FIELD, 'flex min-h-(--sb-knopf-hoehe) w-56 items-center gap-2 px-3']}>
        <Icon name="magnifying-glass" class="text-sb-text-3" />
        <input class="min-w-0 flex-1 border-0 bg-transparent p-0 outline-0 focus:ring-0" placeholder="Im Baum suchen" />
      </label>
      <code class={code}>Feld in Bearbeitung</code>
    </span>
    <span class="flex flex-col items-start gap-2">
      <FocusRing variant="outside" class="border-0 bg-sb-panel px-4 py-3 text-left sb-erhaben">Fokussierbare Karte</FocusRing>
      <code class={code}>FocusRing an eigener Fläche</code>
    </span>
  </div>
</Specimen>

<Specimen id="strukturblick/visually-hidden">
  <div class="flex items-center gap-4">
    <span class="inline-flex size-(--sb-knopf-hoehe) items-center justify-center bg-sb-panel sb-lichtkante">
      <Icon name="circle-check" class="text-sb-gut" />
      <VisuallyHidden>Keine Fehler im Dokument</VisuallyHidden>
    </span>
    <span class="text-sb-klein text-sb-text-2">Das Symbol sagt Vorlesern "Keine Fehler im Dokument"; sichtbar bleibt nur das Symbol.</span>
  </div>
</Specimen>

<Specimen id="strukturblick/truncate">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={4}>
    <Surface class="flex h-full flex-col gap-2 p-3">
      <span class="sb-etikett">Name am Ende gekürzt</span>
      <Truncate text="Kundenimport aus dem Ladengeschäft mit allen Filialen und Lagerorten.csv" class="max-w-xs text-sb-klein" />
    </Surface>
    <Surface class="flex h-full flex-col gap-2 p-3">
      <span class="sb-etikett">Pfad vorn gekürzt</span>
      <Truncate text={path} from="start" mono class="max-w-xs text-sb-klein" />
    </Surface>
  </Grid>
</Specimen>

<Specimen id="strukturblick/stretched-link">
  <Grid cols={{ base: 1, '@3xl': 2 }} gap={3}>
    {#each [['Zeile 2: Feld fehlt', 'kunde.plz wird erwartet', 'problem'], ['Zeile 7: Komma zu viel', 'nach "menge": 6', 'changed']] as [title, detail, kind] (title)}
      <Surface class="relative flex h-full flex-col gap-1 p-3 hover:bg-sb-panel-2">
        <span class="flex items-center gap-2">
          <StretchedLink href="#el-strukturblick-stretched-link" class="font-semibold">{title}</StretchedLink>
          <HintBadge {kind} class="ml-auto" />
        </span>
        <span class="font-sb-mono text-sb-klein text-sb-text-2">{detail}</span>
      </Surface>
    {/each}
  </Grid>
</Specimen>
