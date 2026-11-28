<script>
  import { GlowText, FadeMask, Pattern, Surface, Button, Segmented, StatusDot, Chip, Icon, Grid } from '@designkatalog/strukturblick';
  import Specimen from '../Specimen.svelte';

  const code = 'font-sb-mono text-sb-marke text-sb-text-3';
  let view = $state('baum');
  const views = [
    { value: 'baum', label: 'Baum', icon: 'folder-tree' },
    { value: 'tabelle', label: 'Tabelle', icon: 'table' },
  ];
  const filters = [
    ['ort', 'Leipzig'],
    ['plz', '04109 bis 04179'],
    ['monat', 'November 2026'],
    ['umsatz', '500,00 bis 3.000,00'],
    ['bezahlt', 'ja'],
    ['kanal', 'Laden'],
  ];
</script>

<Specimen id="strukturblick/light-lines">
  <div data-el="strukturblick/light-lines">
    <Grid cols={{ base: 1, '@3xl': 3 }} gap={4}>
      <div class="flex h-full flex-col gap-2">
        <div class="h-16 bg-sb-panel sb-lichtkante"></div>
        <span class="text-sb-klein font-semibold">Lichtkante oben innen</span>
        <code class={code}>inset 0 1px 0 Weiß, Rand ringsum</code>
      </div>
      <div class="flex h-full flex-col gap-2">
        <div class="h-16 bg-sb-mulde sb-mulde"></div>
        <span class="text-sb-klein font-semibold">helle Unterkante der Mulde</span>
        <code class={code}>inset 0 -1px 0 Weiß</code>
      </div>
      <div class="flex h-full flex-col gap-2">
        <div class="sb-regler flex h-16 gap-3" style:--sb-glanz="0">
          <div class="flex-1 bg-sb-panel sb-lichtkante"></div>
          <div class="flex-1 bg-sb-mulde sb-mulde"></div>
        </div>
        <span class="text-sb-klein font-semibold">Glanz aus</span>
        <code class={code}>--sb-glanz: 0</code>
      </div>
    </Grid>
  </div>
</Specimen>

<Specimen id="strukturblick/glow">
  <div data-el="strukturblick/glow" class="flex flex-wrap items-center gap-8">
    <span class="flex flex-col items-start gap-2"><Button variant="primary" icon="check">Übernehmen</Button><code class={code}>16 px Lichthof</code></span>
    <span class="flex flex-col items-start gap-2"><Segmented label="Ansicht" bind:value={view} options={views} /><code class={code}>Schein der Schrift, 10 px</code></span>
    <span class="flex flex-col items-start gap-2">
      <span class="flex min-h-(--sb-knopf-hoehe) items-center gap-3"><StatusDot label="Leitstelle bereit" /><StatusDot tone="warn" label="Wird abgelegt" /></span>
      <code class={code}>Lampe, 8 px</code>
    </span>
    <span class="flex flex-col items-start gap-2">
      <span class="flex min-h-(--sb-knopf-hoehe) items-center gap-2 text-sb-klein font-semibold"><Icon name="file-code" class="text-sb-akzent sb-schein-symbol" />bestellungen.json</span>
      <code class={code}>Symbol des gewählten Eintrags</code>
    </span>
    <p class="m-0 basis-full text-sb-marke text-sb-text-2">Jeder Schein wird mit <code class="font-sb-mono">--sb-leuchten</code> multipliziert: im Mittelton 0,35, im Dunkel 1.</p>
  </div>
</Specimen>

<Specimen id="strukturblick/glow-text">
  <div class="flex flex-wrap items-baseline gap-8">
    <GlowText class="text-sb-seitentitel font-semibold">Strukturblick</GlowText>
    <GlowText class="font-sb-mono text-sb-titel">60 %</GlowText>
    <span class="text-sb-klein">Ein Wort im Satz <GlowText class="font-semibold">leuchtet</GlowText> im Akzent.</span>
  </div>
</Specimen>

<Specimen id="strukturblick/fade-mask">
  <div class="grid grid-cols-1 gap-4 @container">
    <Surface recipe="flat-2" class="max-w-xl px-2 py-2">
      <FadeMask class="gap-2">
        {#each filters as [field, label] (field)}<Chip {field} {label} onremove={() => {}} />{/each}
      </FadeMask>
    </Surface>
    <p class="m-0 text-sb-marke text-sb-text-2">Die Reihe rollt waagrecht ohne Leiste; das Ende blendet weich aus, solange noch Chips folgen.</p>
  </div>
</Specimen>

<Specimen id="strukturblick/background-pattern">
  <Grid cols={{ base: 1, '@3xl': 3 }} gap={4}>
    {#each [['dots', 'Punktraster der Leinwand'], ['hatch', 'Schraffur leerer Zellen'], ['grid', 'Gitter hinter Diagrammen']] as [pattern, label] (pattern)}
      <div class="flex h-full flex-col gap-2">
        <Pattern {pattern} class="h-28 bg-sb-panel sb-lichtkante" />
        <span class="text-sb-klein font-semibold">{label}</span>
        <code class={code}>pattern="{pattern}"</code>
      </div>
    {/each}
  </Grid>
</Specimen>
