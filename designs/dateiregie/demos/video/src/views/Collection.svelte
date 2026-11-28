<script>
  // Weiterschauen und Merkliste: angefangene Titel als Zeilen mit Fortschritt bzw. gemerkte Titel als Karten,
  // ohne Titel ein Leerzustand mit Weg zur Mediathek.
  import { TitleRow, Panel, EmptyState, Button } from '@designkatalog/dateiregie';
  import { titleById, continueIds } from '../library.js';
  import { list } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import ContinueList from '../parts/ContinueList.svelte';
  import VideoCards from '../parts/VideoCards.svelte';

  /** @type {{ kind: 'weiterschauen' | 'merkliste', layout: 'phone' | 'tablet' | 'desktop' }} */
  let { kind, layout } = $props();
  const phone = $derived(layout === 'phone');
  const saved = $derived(list.saved.map((id) => titleById(id)).filter(Boolean));
</script>

<div class="grid grid-cols-[minmax(0,1fr)] gap-3">
  {#if kind === 'weiterschauen'}
    <TitleRow title="Weiterschauen" text="Angefangene Titel, jeweils an der Stelle, an der du aufgehört hast." />
    <Panel title="{continueIds.length} angefangene Titel" icon="clock-rotate-left"><ContinueList ids={continueIds} {phone} /></Panel>
  {:else}
    <TitleRow title="Merkliste" text="Titel, die du dir für später vorgemerkt hast." />
    {#if saved.length}
      <VideoCards items={saved} {phone} eager={4} min={16} />
    {:else}
      <Panel>
        <EmptyState icon="bookmark" title="Die Merkliste ist leer">
          Das Lesezeichen an einer Karte setzt einen Titel darauf.
          {#snippet action()}<Button variant="primary" icon="film" size={phone ? 'lg' : 'md'} href={href()}>Zur Mediathek</Button>{/snippet}
        </EmptyState>
      </Panel>
    {/if}
  {/if}
</div>
