<script>
  // Alle Wiedergabelisten (?seite=listen): gemerkte Titel als erste Kachel, dann die Listen, zuletzt "Neue Liste".
  import { Icon } from '@designkatalog/mirage';
  import { refFromKey } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import AlbumCard from '../parts/AlbumCard.svelte';

  /** @type {{ oncreate: () => void }} */
  let { oncreate } = $props();

  const likedRefs = $derived([...library.liked].map(refFromKey));
</script>

<div data-el="mirage/music-playlists" class="flex flex-col gap-8">
  <header>
    <h1 class="text-3xl font-bold text-gray-800 sm:text-4xl dark:text-white">Wiedergabelisten</h1>
    <p class="mt-2 text-gray-600 dark:text-zinc-400">{library.playlists.length} Listen und {library.liked.size} gemerkte Titel</p>
  </header>

  <ul class="grid grid-cols-2 gap-3 sm:gap-4 @lg:grid-cols-3 @3xl:grid-cols-4 @5xl:grid-cols-5">
    <li>
      <a
        href={hrefFor('bibliothek', 'gemerkt')}
        class="group flex h-full flex-col justify-end rounded-2xl bg-gradient-to-br from-violet-300 to-cyan-200 p-5 text-gray-900 ring-1 ring-black/5 transition duration-300 hover:ring-black/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70 dark:from-violet-600/60 dark:to-cyan-700/40 dark:text-white dark:ring-white/10 dark:hover:ring-cloud"
      >
        <Icon name="heart" class="text-2xl" />
        <span class="mt-auto block pt-10 text-lg font-semibold">Gemerkte Titel</span>
        <span class="block text-sm opacity-70">{library.liked.size} Titel</span>
      </a>
    </li>
    {#each library.playlists as list (list.id)}
      <li>
        <AlbumCard
          href={hrefFor('liste', list.id)}
          seed={list.id}
          title={list.title}
          subtitle="{list.tracks.length} Titel"
          active={player.holds(list.tracks)}
          playing={player.holds(list.tracks) && player.playing}
          onplay={() => player.toggleList(list.tracks)}
        />
      </li>
    {/each}
    <li>
      <button
        type="button"
        onclick={oncreate}
        class="flex aspect-[4/5] h-full w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-gray-400/70 text-gray-600 transition duration-200 hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70 dark:border-white/25 dark:text-zinc-400 dark:hover:bg-mirage dark:hover:text-white"
      >
        <span class="grid size-12 place-items-center rounded-full bg-white ring-1 ring-black/5 dark:bg-gray-900 dark:ring-white/10"><Icon name="plus" /></span>
        <span class="text-sm font-medium">Neue Liste</span>
      </button>
    </li>
  </ul>
  {#if likedRefs.length === 0}
    <p class="text-sm text-gray-500 dark:text-zinc-400">Mit dem Herz an einem Titel merkst du ihn dir.</p>
  {/if}
</div>
