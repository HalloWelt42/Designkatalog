<script>
  // Bibliothek: Raster der Spielkacheln mit Suche, Genre-Filter (Pillen ab sm, Auswahl am Telefon),
  // Merkliste und Sortierung. Leerer Zustand mit Taste zum Zurücksetzen.
  import { SearchInput, Select, Button, EmptyState, Icon } from '@designkatalog/mirage';
  import GameTile from './GameTile.svelte';
  import { games, genres, sortOptions, sortGames } from '../data.js';
  import { favorite } from '../lib/store.svelte.js';

  /** @type {{ id?: string, class?: string }} */
  let { id = 'bibliothek', class: className = '' } = $props();

  const ALL = 'alle';
  const FAVORITES = 'gemerkt';
  let genre = $state(ALL);
  let sort = $state('recent');
  let query = $state('');

  const filters = [
    { value: ALL, label: 'Alle' },
    { value: FAVORITES, label: 'Gemerkt', icon: 'heart' },
    ...genres.map((g) => ({ value: g, label: g })),
  ];

  const visible = $derived.by(() => {
    const needle = query.trim().toLocaleLowerCase('de');
    const matches = games.filter((game) => {
      if (genre === FAVORITES && !favorite.has(game.id)) return false;
      if (genre !== ALL && genre !== FAVORITES && game.genre !== genre) return false;
      if (!needle) return true;
      return [game.title, game.genre, ...game.tags].some((text) => text.toLocaleLowerCase('de').includes(needle));
    });
    return sortGames(matches, sort);
  });

  function reset() {
    genre = ALL;
    query = '';
  }
</script>

<section data-el="mirage/gaming-library" {id} aria-labelledby="{id}-title" class={['@container scroll-mt-24', className]}>
  <div class="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
    <div class="flex flex-col gap-1">
      <p class="text-lg text-gray-600 dark:text-zinc-400">Deine Spiele</p>
      <h2 id="{id}-title" class="text-2xl font-bold text-gray-800 lg:text-3xl dark:text-white">
        Bibliothek <span class="text-base font-medium text-gray-400 tabular-nums dark:text-zinc-500">{visible.length} von {games.length}</span>
      </h2>
    </div>
    <div class="grid w-full grid-cols-1 gap-3 sm:w-auto sm:grid-cols-[minmax(0,16rem)_minmax(0,11rem)]">
      <SearchInput bind:value={query} placeholder="Spiel oder Genre" label="Bibliothek durchsuchen" />
      <div class="grid grid-cols-2 gap-3 sm:block">
        <Select bind:value={genre} options={filters} aria-label="Genre filtern" class="sm:hidden" />
        <Select bind:value={sort} options={sortOptions} aria-label="Sortieren nach" />
      </div>
    </div>
  </div>

  <div class="mt-5 hidden flex-wrap gap-2 sm:flex" role="group" aria-label="Genre filtern">
    {#each filters as filter (filter.value)}
      {@const active = genre === filter.value}
      <button
        type="button"
        aria-pressed={active}
        onclick={() => (genre = filter.value)}
        class={[
          'inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm transition duration-200 lg:min-h-9',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-night',
          active
            ? 'bg-zinc-800 font-medium text-white dark:bg-white dark:text-black'
            : 'bg-white/50 text-slate-600 ring-1 ring-slate-200 hover:bg-white hover:text-black dark:bg-cloud/30 dark:text-gray-400 dark:ring-slate-700/80 dark:hover:bg-cloud/50 dark:hover:text-white',
        ]}
      >
        {#if filter.icon}<Icon name={filter.icon} class="text-[0.75rem]" />{/if}
        {filter.label}
      </button>
    {/each}
  </div>

  {#if visible.length}
    <!-- unter 17rem Breite (große Schrift am Telefon) eine Spalte, damit Marken und Titel in die Kachel passen -->
    <ul class="mt-5 grid grid-cols-2 gap-3 @max-[17rem]:grid-cols-1 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
      {#each visible as game (game.id)}
        <li class="flex *:w-full"><GameTile {game} /></li>
      {/each}
    </ul>
  {:else}
    <EmptyState icon="gamepad" title="Kein Spiel gefunden" class="mt-5">
      {#if genre === FAVORITES && !query}Du hast noch nichts gemerkt. Tippe auf das Herz einer Kachel.{:else}Mit diesem Filter und dieser Suche passt kein Spiel.{/if}
      {#snippet actions()}
        <Button variant="secondary" icon="rotate-left" onclick={reset}>Filter zurücksetzen</Button>
      {/snippet}
    </EmptyState>
  {/if}
</section>
