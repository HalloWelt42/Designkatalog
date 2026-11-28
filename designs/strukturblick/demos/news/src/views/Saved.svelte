<script>
  // Merkliste: gemerkte Meldungen dieser Sitzung, leer mit Einladung zur Titelseite.
  import { Heading, Lead, EmptyState, Button } from '@designkatalog/strukturblick';
  import { href } from '../lib/router.svelte.js';
  import { mode } from '../lib/screen.svelte.js';
  import { saved } from '../lib/state.svelte.js';
  import { stories } from '../stories.js';
  import StoryList from '../parts/StoryList.svelte';

  const list = $derived(stories.filter((s) => saved.ids.includes(s.id)));
</script>

<div class="flex min-w-0 flex-col gap-4">
  <header class="flex flex-col gap-1">
    <Heading level={1} variant="page" icon="bookmark">Merkliste</Heading>
    <Lead>Meldungen für später. Die Liste gilt nur für diese Sitzung.</Lead>
  </header>
  {#if list.length}
    <StoryList stories={list} label="Gemerkte Meldungen" columns />
  {:else}
    <EmptyState variant="center" icon="bookmark" title="Noch nichts gemerkt">
      Mit "Merken" in einer Meldung landet sie hier.
      {#snippet actions()}<Button icon="newspaper" href={href()} size={mode() === 'phone' ? 'lg' : 'md'}>Zur Titelseite</Button>{/snippet}
    </EmptyState>
  {/if}
</div>
