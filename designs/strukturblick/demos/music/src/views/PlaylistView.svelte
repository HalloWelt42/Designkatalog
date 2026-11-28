<script>
  // Listenansicht: Kopf mit Bild, Beschreibung, Anzahl und Dauer, Abspielen und Zufall, Titelliste mit Spalte Album.
  // Eine leere eigene Liste nennt den nächsten Schritt.
  import { Button, EmptyState } from '@designkatalog/strukturblick';
  import { formatLong, totalSecs, trackOf } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import CollectionHeader from '../parts/CollectionHeader.svelte';
  import TrackList from '../parts/TrackList.svelte';

  /** @type {{ id: string | null }} */
  let { id } = $props();

  const list = $derived(library.playlist(id ?? 'pl1'));
  const running = $derived(!!list && player.holds(list.id, list.tracks) && player.playing);
</script>

<div data-el="strukturblick/music-playlist" class="flex flex-col gap-6">
  {#if list}
    <CollectionHeader
      id={list.id}
      kind={list.own ? 'Eigene Liste' : 'Wiedergabeliste'}
      title={list.title}
      text={list.text}
      facts={[`${list.tracks.length} Titel`, formatLong(totalSecs(list.tracks.map(trackOf)))]}
    >
      {#snippet actions()}
        <Button variant="primary" icon={running ? 'pause' : 'play'} disabled={!list.tracks.length} onclick={() => player.toggleList(list.id, list.tracks)}>
          {running ? 'Anhalten' : 'Abspielen'}
        </Button>
        <Button icon="shuffle" disabled={!list.tracks.length} onclick={() => ((player.shuffle = true), player.playList(list.tracks, 0, list.id))}>Zufall</Button>
      {/snippet}
    </CollectionHeader>
    {#if list.tracks.length}
      <TrackList refs={list.tracks} source={list.id} showAlbum label="Titel in {list.title}" />
    {:else}
      <EmptyState variant="center" icon="list-ul" title="Die Liste ist noch leer">
        Öffne ein Album und lege Titel über ihr Menü in diese Liste.
        {#snippet actions()}<Button href={hrefFor('bibliothek')} icon="layer-group">Zur Bibliothek</Button>{/snippet}
      </EmptyState>
    {/if}
  {:else}
    <EmptyState variant="center" icon="list-ul" title="Liste nicht gefunden">
      Unter dieser Adresse liegt keine Liste.
      {#snippet actions()}<Button href={hrefFor('listen')} icon="list-ul">Zu den Listen</Button>{/snippet}
    </EmptyState>
  {/if}
</div>
