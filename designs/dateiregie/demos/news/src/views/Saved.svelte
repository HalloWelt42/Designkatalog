<script>
  // Gemerkt: alle gemerkten Meldungen als Karten, ohne Meldungen ein Leerzustand mit Weg zur Titelseite.
  import { TitleRow, EmptyState, Button, Panel } from '@designkatalog/dateiregie';
  import { storyById } from '../stories.js';
  import { reading } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import StoryCards from '../parts/StoryCards.svelte';

  /** @type {{ layout: 'phone' | 'tablet' | 'desktop' }} */
  let { layout } = $props();
  const list = $derived(reading.saved.map((id) => storyById(id)).filter(Boolean));
</script>

<div class="grid grid-cols-[minmax(0,1fr)] gap-3">
  <TitleRow title="Gemerkt" text="Meldungen, die du dir in dieser Sitzung zum Lesen vorgemerkt hast." />
  {#if list.length}
    <StoryCards items={list} phone={layout === 'phone'} />
  {:else}
    <Panel>
      <EmptyState icon="bookmark" title="Noch nichts gemerkt">
        Das Lesezeichen an einer Meldung merkt sie vor.
        {#snippet action()}<Button variant="primary" icon="newspaper" size={layout === 'phone' ? 'lg' : 'md'} href={href()}>Zur Titelseite</Button>{/snippet}
      </EmptyState>
    </Panel>
  {/if}
</div>
