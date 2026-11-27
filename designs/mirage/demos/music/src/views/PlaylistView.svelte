<script>
  // Einzelne Wiedergabeliste (?seite=liste&id=pl1): Kopf, Titelliste mit Album-Spalte; eigene leere Liste mit Hinweis.
  import { Avatar, Button, EmptyState } from '@designkatalog/mirage';
  import { formatLong, listener, totalSecs, trackOf } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import CollectionHeader from '../parts/CollectionHeader.svelte';
  import TrackList from '../parts/TrackList.svelte';

  /** @type {{ id: string | null }} */
  let { id } = $props();

  const list = $derived(library.playlist(id));
  const refs = $derived(list?.tracks ?? []);
  const active = $derived(player.holds(refs));
  const secs = $derived(totalSecs(refs.map(trackOf)));
</script>

{#if list}
  <div data-el="mirage/music-playlist" class="flex flex-col gap-10">
    <CollectionHeader seed={list.id} kind="Wiedergabeliste" title={list.title} text={list.text}>
      {#snippet meta()}
        <span class="inline-flex items-center gap-2 font-medium text-gray-900 dark:text-white"><Avatar name={listener.name} size="xs" tone="cyan" />{listener.name}</span>
        <span aria-hidden="true">·</span><span>{refs.length} Titel{#if refs.length}, {formatLong(secs)}{/if}</span>
      {/snippet}
      {#snippet actions()}
        <Button variant="contrast" shape="pill" size="lg" disabled={!refs.length} icon={active && player.playing ? 'pause' : 'play'} onclick={() => player.toggleList(refs)}>
          {active && player.playing ? 'Anhalten' : active ? 'Fortsetzen' : 'Abspielen'}
        </Button>
        <Button variant="soft" shape="pill" size="lg" icon="shuffle" disabled={!refs.length} onclick={() => ((player.shuffle = true), player.playList(refs))}>Zufällig</Button>
      {/snippet}
    </CollectionHeader>

    {#if refs.length}
      <TrackList {refs} showAlbum label="Titel der Liste {list.title}" />
    {:else}
      <EmptyState icon="list-ul" title="Diese Liste ist noch leer">
        Öffne ein Album und lege Titel über ihr Menü in diese Liste.
        {#snippet actions()}<Button href={hrefFor('bibliothek')} variant="contrast" shape="pill">Zur Bibliothek</Button>{/snippet}
      </EmptyState>
    {/if}
  </div>
{:else}
  <EmptyState icon="list-ul" title="Liste nicht gefunden">
    Diese Liste gibt es nicht oder nicht mehr.
    {#snippet actions()}<Button href={hrefFor('listen')} variant="contrast" shape="pill">Alle Listen</Button>{/snippet}
  </EmptyState>
{/if}
