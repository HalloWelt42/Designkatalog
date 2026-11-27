<script>
  // Bibliothek (?seite=bibliothek, ?seite=bibliothek&id=gemerkt): Umschalter Alben / gemerkte Titel.
  // Alben lassen sich nach Richtung filtern und auf gespeicherte beschränken.
  import { Button, EmptyState, Segmented, Switch, ToggleButton } from '@designkatalog/mirage';
  import { albumRefs, albums, genreIcons, genres, refFromKey } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor, navigate } from '../lib/router.svelte.js';
  import AlbumCard from '../parts/AlbumCard.svelte';
  import TrackList from '../parts/TrackList.svelte';

  /** @type {{ id: string | null }} */
  let { id } = $props();

  const tab = $derived(id === 'gemerkt' ? 'gemerkt' : 'alben');
  let genre = $state('');
  let onlySaved = $state(false);

  const shown = $derived(albums.filter((album) => (!genre || album.genre === genre) && (!onlySaved || library.savedAlbums.has(album.id))));
  const likedRefs = $derived([...library.liked].map(refFromKey));
</script>

<div data-el="mirage/music-library" class="flex flex-col gap-6">
  <header class="flex flex-col gap-4 @2xl:flex-row @2xl:items-end @2xl:justify-between">
    <div>
      <h1 class="text-3xl font-bold text-gray-800 sm:text-4xl dark:text-white">Bibliothek</h1>
      <p class="mt-2 text-gray-600 dark:text-zinc-400">{library.savedAlbums.size} gespeicherte Alben, {library.liked.size} gemerkte Titel</p>
    </div>
    <Segmented
      label="Ansicht der Bibliothek"
      value={tab}
      options={[
        { value: 'alben', label: 'Alben' },
        { value: 'gemerkt', label: 'Gemerkte Titel' },
      ]}
      onchange={(value) => navigate('bibliothek', value === 'gemerkt' ? 'gemerkt' : null)}
    />
  </header>

  {#if tab === 'alben'}
    <div class="flex flex-col gap-4 @3xl:flex-row @3xl:items-center @3xl:justify-between">
      <div class="flex flex-wrap gap-2" role="group" aria-label="Nach Richtung filtern">
        <ToggleButton shape="pill" size="sm" bind:pressed={() => genre === '', () => (genre = '')} class="min-h-11 @3xl:min-h-9">Alle</ToggleButton>
        {#each genres as name (name)}
          <ToggleButton shape="pill" size="sm" icon={genreIcons[name]} bind:pressed={() => genre === name, () => (genre = genre === name ? '' : name)} class="min-h-11 @3xl:min-h-9">{name}</ToggleButton>
        {/each}
      </div>
      <Switch bind:checked={onlySaved} label="Nur gespeicherte" />
    </div>

    {#if shown.length}
      <ul class="grid grid-cols-2 gap-3 sm:gap-4 @lg:grid-cols-3 @3xl:grid-cols-4 @5xl:grid-cols-5">
        {#each shown as album (album.id)}
          {@const refs = albumRefs(album)}
          <li>
            <AlbumCard
              href={hrefFor('album', album.id)}
              seed={album.id}
              title={album.title}
              subtitle="{album.artist} · {album.genre}"
              active={player.holds(refs)}
              playing={player.holds(refs) && player.playing}
              onplay={() => player.toggleList(refs)}
            />
          </li>
        {/each}
      </ul>
    {:else}
      <EmptyState icon="compact-disc" title="Keine passenden Alben">
        Mit diesem Filter ist nichts gespeichert.
        {#snippet actions()}<Button variant="soft" shape="pill" onclick={() => ((genre = ''), (onlySaved = false))}>Filter zurücksetzen</Button>{/snippet}
      </EmptyState>
    {/if}
  {:else if likedRefs.length}
    <div class="flex items-center justify-between gap-4">
      <p class="text-sm text-gray-500 dark:text-zinc-400">{likedRefs.length} Titel, zuletzt gemerkt unten</p>
      <Button variant="contrast" shape="pill" size="sm" icon="play" onclick={() => player.playList(likedRefs)}>Alle abspielen</Button>
    </div>
    <TrackList refs={likedRefs} showAlbum label="Gemerkte Titel" />
  {:else}
    <EmptyState icon="heart" title="Noch nichts gemerkt">
      Tippe bei einem Titel auf das Herz, dann steht er hier.
      {#snippet actions()}<Button href={hrefFor('start')} variant="contrast" shape="pill">Musik entdecken</Button>{/snippet}
    </EmptyState>
  {/if}
</div>
