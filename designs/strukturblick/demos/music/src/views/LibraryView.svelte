<script>
  // Bibliothek: Segmentwahl zwischen Alben und gemerkten Titeln, Filter nach Richtung (auch aus der Adresse) und "nur gespeicherte".
  // Die Zahl der Treffer steht am Filter; leer nennt die Ansicht, warum, und bietet das Zurücksetzen an.
  import { Button, EmptyState, Grid, Heading, Segmented, Switch } from '@designkatalog/strukturblick';
  import { albumRefs, albums, genres, refFromKey } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { library } from '../lib/library.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import CollectionCard from '../parts/CollectionCard.svelte';
  import TrackList from '../parts/TrackList.svelte';

  /** @type {{ id?: string | null }} Richtung aus der Adresse (?seite=bibliothek&id=Jazz) */
  let { id = null } = $props();

  let view = $state('alben');
  let genre = $state('alle');
  $effect(() => {
    genre = id && genres.includes(id) ? id : 'alle';
  });
  let onlySaved = $state(false);

  const shown = $derived(albums.filter((a) => (genre === 'alle' || a.genre === genre) && (!onlySaved || library.savedAlbums.has(a.id))));
  const liked = $derived([...library.liked].map(refFromKey));
  const size = $derived(layout.mode === 'phone' ? 'lg' : 'md');

  function reset() {
    genre = 'alle';
    onlySaved = false;
  }
</script>

<div data-el="strukturblick/music-library" class="flex flex-col gap-4">
  {#if layout.mode !== 'phone'}<Heading level={1} variant="page">Bibliothek</Heading>{/if}
  <Segmented
    label="Ansicht der Bibliothek"
    bind:value={view}
    {size}
    wrap={layout.cardCols === 1}
    options={[
      { value: 'alben', label: 'Alben', icon: 'compact-disc', count: albums.length },
      { value: 'titel', label: 'Gemerkte Titel', icon: 'heart', count: library.liked.size },
    ]}
  />
  {#if view === 'alben'}
    <div class="flex flex-wrap items-center gap-3 bg-sb-panel-2 p-2 sb-erhaben-flach">
      <Segmented
        label="Richtung"
        bind:value={genre}
        {size}
        scroll
        options={[{ value: 'alle', label: 'Alle' }, ...genres.map((g) => ({ value: g, label: g }))]}
        class={size === 'lg' ? 'min-w-0 basis-full' : 'min-w-0'}
      />
      <Switch bind:checked={onlySaved}>Nur gespeicherte</Switch>
      <span class="ml-auto font-sb-mono text-sb-marke whitespace-nowrap text-sb-text-3">{shown.length} von {albums.length}</span>
    </div>
    {#if shown.length}
      <Grid cols={{ base: layout.cardCols, '@xl': 3, '@4xl': 4 }} gap={3}>
        {#each shown as album (album.id)}
          <CollectionCard
            id={album.id}
            title={album.title}
            meta="{album.artist} · {album.year}{library.savedAlbums.has(album.id) ? ' · gespeichert' : ''}"
            href={hrefFor('album', album.id)}
            refs={albumRefs(album)}
          />
        {/each}
      </Grid>
    {:else}
      <EmptyState variant="center" icon="filter" title="Kein Album passt">
        Unter den gespeicherten Alben ist keins aus der Richtung {genre}.
        {#snippet actions()}<Button icon="rotate-left" onclick={reset}>Filter zurücksetzen</Button>{/snippet}
      </EmptyState>
    {/if}
  {:else if liked.length}
    <TrackList refs={liked} showAlbum label="Gemerkte Titel" />
  {:else}
    <EmptyState variant="center" icon="heart" title="Noch nichts gemerkt">Das Herz an einem Titel legt ihn hier ab.</EmptyState>
  {/if}
</div>
