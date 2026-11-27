<script>
  // Meine Liste (?seite=liste): gemerkte Titel als Raster, sortierbar; leer mit Hinweis.
  import { Button, EmptyState, Segmented } from '@designkatalog/mirage';
  import { itemById } from '../data.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { watch } from '../lib/watch.svelte.js';
  import VideoCard from '../parts/VideoCard.svelte';

  let order = $state('neu');
  const list = $derived.by(() => {
    const saved = [...watch.saved].map(itemById).filter(Boolean);
    if (order === 'kurz') return saved.toSorted((a, b) => a.minutes - b.minutes);
    if (order === 'name') return saved.toSorted((a, b) => a.title.localeCompare(b.title, 'de'));
    return saved.toReversed();
  });
</script>

<div data-el="mirage/video-my-list" class="mx-auto w-full max-w-5xl px-5 pt-6 pb-20 lg:px-3 xl:max-w-7xl 2xl:max-w-360">
  <header class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <h1 class="text-3xl font-bold text-gray-900 sm:text-4xl dark:text-white">Meine Liste</h1>
      <p class="mt-2 text-gray-600 dark:text-zinc-400">{list.length} gemerkte Titel</p>
    </div>
    {#if list.length > 1}
      <Segmented
        label="Sortierung"
        bind:value={order}
        options={[
          { value: 'neu', label: 'Zuletzt gemerkt' },
          { value: 'kurz', label: 'Kürzeste' },
          { value: 'name', label: 'A bis Z' },
        ]}
      />
    {/if}
  </header>

  {#if list.length}
    <ul class="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-5">
      {#each list as item (item.id)}
        <li><VideoCard {item} /></li>
      {/each}
    </ul>
  {:else}
    <EmptyState icon="bookmark" title="Noch nichts gemerkt" class="mt-8">
      Mit der Plus-Taste an einem Titel landet er hier.
      {#snippet actions()}<Button href={hrefFor('start')} variant="contrast" shape="pill">Zur Mediathek</Button>{/snippet}
    </EmptyState>
  {/if}
</div>
