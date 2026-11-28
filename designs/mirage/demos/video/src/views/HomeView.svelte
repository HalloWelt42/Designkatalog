<script>
  // Startansicht: großer Kopf mit hervorgehobenem Titel, Kategorie-Filter, Reihen als umbrechende Raster
  // (Weiterschauen mit Fortschritt, Neu, Wissen). Telefon zwei Spalten, Rechner fünf.
  import { Button, EmptyState } from '@designkatalog/mirage';
  import { categories, featured, isMain, itemById, items, rows } from '../data.js';
  import { watch } from '../lib/watch.svelte.js';
  import CategoryChips from '../parts/CategoryChips.svelte';
  import ContinueCard from '../parts/ContinueCard.svelte';
  import Hero from '../parts/Hero.svelte';
  import VideoCard from '../parts/VideoCard.svelte';

  let category = $state('Alle');
  // Ohne die weiteren Folgen einer Reihe, die nur auf der Abspielseite stehen
  const catalog = items.filter(isMain);

  const fits = (item) => category === 'Alle' || item.kind === category;
  const continuing = $derived(watch.continuing.map(itemById).filter(fits));
  const shelves = $derived(rows.filter((row) => row.title !== 'Weiterschauen').map((row) => ({ title: row.title, items: row.ids.map(itemById).filter(fits) })));
  const counts = $derived(
    Object.fromEntries(categories.map((name) => [name, catalog.filter((item) => name === 'Alle' || item.kind === name).length])),
  );
  const empty = $derived(!continuing.length && shelves.every((shelf) => !shelf.items.length));
</script>

<div data-el="mirage/video-home">
  <Hero id={featured.id} class="-mt-[4.5rem]" />

  <div class="mx-auto flex w-full max-w-5xl flex-col gap-10 px-5 pb-20 lg:px-3 xl:max-w-7xl 2xl:max-w-360">
    <CategoryChips options={categories} bind:value={category} {counts} />

    {#if continuing.length}
      <section aria-labelledby="weiterschauen" data-el="mirage/video-row">
        <h2 id="weiterschauen" class="text-xl font-bold text-gray-800 lg:text-2xl dark:text-white">Weiterschauen</h2>
        <ul class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {#each continuing as item (item.id)}
            <li><ContinueCard {item} /></li>
          {/each}
        </ul>
      </section>
    {/if}

    {#each shelves as shelf (shelf.title)}
      {#if shelf.items.length}
        <section aria-label={shelf.title} data-el="mirage/video-row">
          <div class="flex items-baseline justify-between gap-4">
            <h2 class="text-xl font-bold text-gray-800 lg:text-2xl dark:text-white">{shelf.title}</h2>
            <span class="text-sm text-gray-500 dark:text-zinc-400">{shelf.items.length} Titel</span>
          </div>
          <ul class="mt-4 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-5">
            {#each shelf.items as item (item.id)}
              <li><VideoCard {item} /></li>
            {/each}
          </ul>
        </section>
      {/if}
    {/each}

    {#if empty}
      <EmptyState icon="film" title="Nichts in dieser Kategorie">
        Gerade gibt es hier keine Titel aus "{category}".
        {#snippet actions()}<Button variant="soft" shape="pill" onclick={() => (category = 'Alle')}>Alle zeigen</Button>{/snippet}
      </EmptyState>
    {/if}
  </div>
</div>
