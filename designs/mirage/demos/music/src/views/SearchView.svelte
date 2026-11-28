<script>
  // Suche (?seite=suche): Feld filtert Alben, Titel und Listen beim Tippen. Leer: Stöbern nach Richtung als Kacheln.
  import { EmptyState, Icon, SearchInput } from '@designkatalog/mirage';
  import { albumRefs, albums, genreIcons, genres } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { cover } from '../lib/theme.svelte.js';
  import AlbumCard from '../parts/AlbumCard.svelte';
  import SectionHead from '../parts/SectionHead.svelte';
  import TrackList from '../parts/TrackList.svelte';

  let query = $state('');
  const needle = $derived(query.trim().toLocaleLowerCase('de'));
  const has = (text) => text.toLocaleLowerCase('de').includes(needle);

  const foundAlbums = $derived(needle ? albums.filter((album) => has(album.title) || has(album.artist) || has(album.genre)) : []);
  const foundTracks = $derived(
    needle ? albums.flatMap((album) => album.tracks.map((track, index) => ({ track, ref: { album: album.id, track: index }, album }))).filter((row) => has(row.track.title) || has(row.album.artist)) : [],
  );
  const foundLists = $derived(needle ? library.playlists.filter((list) => has(list.title)) : []);
  const count = $derived(foundAlbums.length + foundTracks.length + foundLists.length);
</script>

<div data-el="mirage/music-search" class="flex flex-col gap-8">
  <header class="flex flex-col gap-4">
    <h1 class="text-3xl font-bold text-gray-800 sm:text-4xl dark:text-white">Suche</h1>
    <SearchInput bind:value={query} placeholder="Titel, Album oder Name" label="Musik durchsuchen" shortcut="k" class="max-w-xl" />
    {#if needle}<p class="text-sm text-gray-500 dark:text-zinc-400" aria-live="polite">{count} Treffer für "{query.trim()}"</p>{/if}
  </header>

  {#if !needle}
    <section aria-labelledby="stoebern" class="flex flex-col gap-4">
      <SectionHead id="stoebern" title="Stöbern nach Richtung" />
      <ul class="grid grid-cols-2 gap-3 @max-[19rem]:grid-cols-1 sm:gap-4 @lg:grid-cols-3 @5xl:grid-cols-6">
        {#each genres as name (name)}
          <li>
            <button
              type="button"
              onclick={() => (query = name)}
              class="relative flex aspect-[5/3] w-full flex-col justify-between overflow-hidden rounded-2xl p-4 text-left ring-1 ring-black/5 transition duration-300 hover:ring-black/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70 motion-safe:hover:-translate-y-0.5 dark:ring-white/10 dark:hover:ring-cloud"
              style:background={cover(`genre-${name}`)}
            >
              <span class="grid size-9 place-items-center rounded-lg bg-white/60 text-gray-900 backdrop-blur-sm dark:bg-black/30 dark:text-white"><Icon name={genreIcons[name]} /></span>
              <span class="w-fit max-w-full rounded-lg bg-white/70 px-2 py-0.5 text-base font-semibold text-gray-900 backdrop-blur-sm dark:bg-black/40 dark:text-white">{name}</span>
            </button>
          </li>
        {/each}
      </ul>
    </section>
  {:else if count === 0}
    <EmptyState icon="magnifying-glass" title="Nichts gefunden">Versuche einen anderen Namen oder eine Richtung wie "Jazz".</EmptyState>
  {:else}
    {#if foundAlbums.length}
      <section aria-labelledby="treffer-alben" class="flex flex-col gap-4">
        <SectionHead id="treffer-alben" title="Alben" />
        <ul class="grid grid-cols-2 gap-3 sm:gap-4 @lg:grid-cols-3 @3xl:grid-cols-4 @5xl:grid-cols-5">
          {#each foundAlbums as album (album.id)}
            {@const refs = albumRefs(album)}
            <li>
              <AlbumCard
                href={hrefFor('album', album.id)}
                seed={album.id}
                title={album.title}
                subtitle="{album.artist} · {album.year}"
                active={player.holds(refs)}
                playing={player.holds(refs) && player.playing}
                onplay={() => player.toggleList(refs)}
              />
            </li>
          {/each}
        </ul>
      </section>
    {/if}
    {#if foundTracks.length}
      <section aria-labelledby="treffer-titel" class="flex flex-col gap-3">
        <SectionHead id="treffer-titel" title="Titel" />
        <TrackList refs={foundTracks.map((row) => row.ref)} showAlbum label="Gefundene Titel" />
      </section>
    {/if}
    {#if foundLists.length}
      <section aria-labelledby="treffer-listen" class="flex flex-col gap-3">
        <SectionHead id="treffer-listen" title="Listen" />
        <ul class="flex flex-wrap gap-2">
          {#each foundLists as list (list.id)}
            <li>
              <a href={hrefFor('liste', list.id)} class="inline-flex min-h-11 items-center gap-2 rounded-full bg-gray-100 px-4 text-sm font-medium text-gray-800 transition duration-200 hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-violet-400/70 dark:bg-mirage dark:text-white dark:hover:bg-haiti">
                <Icon name="list-ul" class="opacity-60" />{list.title}
              </a>
            </li>
          {/each}
        </ul>
      </section>
    {/if}
  {/if}
</div>
