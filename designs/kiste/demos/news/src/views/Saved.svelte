<script>
  // Gemerkte Meldungen; leer ein Leerzustand mit dem Weg zur Titelseite.
  import { EmptyState, Button, Heading, Lead } from '@designkatalog/kiste';
  import { href } from '../lib/router.svelte.js';
  import { reading, view } from '../lib/state.svelte.js';
  import { stories } from '../stories.js';
  import StoryList from '../parts/StoryList.svelte';
  import ListBar from '../parts/ListBar.svelte';

  /** @type {{ phone?: boolean }} */
  let { phone = false } = $props();
  const list = $derived(stories.filter((s) => reading.saved.includes(s.id)));
</script>

{#if phone}
  <div class="grid gap-1"><Heading level={1}>Gemerkt</Heading><Lead><b>{list.length}</b> zum späteren Lesen</Lead></div>
{/if}
{#if list.length}
  <ListBar count={list.length} text={list.length === 1 ? 'gemerkte Meldung' : 'gemerkte Meldungen'} {phone} />
  <StoryList items={list} look={view.look} label="Gemerkt" />
{:else}
  <EmptyState icon="bookmark" title="Noch nichts gemerkt" text="Mit Merken legst du Meldungen für später hierher.">
    {#snippet action()}<Button variant="primary" icon="newspaper" href={href()}>Zur Titelseite</Button>{/snippet}
  </EmptyState>
{/if}
