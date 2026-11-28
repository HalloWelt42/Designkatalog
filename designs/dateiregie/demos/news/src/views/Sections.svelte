<script>
  // Ressorts: gleich hohe Tafeln je Ressort mit dem Bild der neuesten Meldung, Symbol in der Kategoriefarbe, Satz, neuester Meldung und Anzahl.
  import { TitleRow, Grid, Panel, Button, Icon, AspectRatio, ART_TEXT } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { sections, sectionInfoOf, inSection, todayIn, imageOf } from '../stories.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ layout: 'phone' | 'tablet' | 'desktop' }} */
  let { layout } = $props();
</script>

<div class="grid grid-cols-[minmax(0,1fr)] gap-3">
  <TitleRow title="Ressorts" text="{sections.length} Ressorts, je mit den Meldungen von heute und gestern." />
  <div data-el="dateiregie/news-section-list">
    <Grid min={16} gap={3}>
      {#each sections as name (name)}
        {@const info = sectionInfoOf(name)}
        {@const image = imageOf(inSection(name)[0])}
        <Panel>
          {#if image}<AspectRatio ratio="wide">{#snippet cover()}<Bild bild={image} eager />{/snippet}</AspectRatio>{/if}
          <h2 class="flex items-center gap-2 text-dr-gross font-bold">
            <span data-art={info.art} class={ART_TEXT}><Icon name={info.icon} /></span>{name}
          </h2>
          <p class="dr-klein">{info.text}</p>
          <p class="text-dr-klein"><span class="dr-etikett">Neu:</span> {inSection(name)[0]?.title}</p>
          {#snippet footer()}
            <Button size={layout === 'phone' ? 'lg' : 'md'} iconRight="arrow-right" href={href({ seite: 'ressort', id: name })}>
              {todayIn(name).length} heute, {inSection(name).length} insgesamt
            </Button>
          {/snippet}
        </Panel>
      {/each}
    </Grid>
  </div>
</div>
