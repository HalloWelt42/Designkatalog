<script>
  // Albumansicht: Kopf mit Titelbild, Angaben und Aktionen (Abspielen, Zufall, Speichern), Titelliste und weitere Alben.
  import { Button, EmptyState, Grid, Section, ToggleButton } from '@designkatalog/strukturblick';
  import { albumById, albumRefs, albums, formatLong, totalSecs } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { library } from '../lib/library.svelte.js';
  import { notify } from '../lib/notice.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import CollectionCard from '../parts/CollectionCard.svelte';
  import CollectionHeader from '../parts/CollectionHeader.svelte';
  import TrackList from '../parts/TrackList.svelte';

  /** @type {{ id: string | null }} */
  let { id } = $props();

  const album = $derived(albumById(id ?? 'm1'));
  const refs = $derived(album ? albumRefs(album) : []);
  const running = $derived(player.holds(album?.id, refs) && player.playing);
  const others = $derived(albums.filter((a) => a.id !== album?.id).slice(0, 4));

  function toggleSaved() {
    const saved = library.toggleSaved(album.id);
    notify(saved ? `"${album.title}" in der Bibliothek gespeichert` : `"${album.title}" aus der Bibliothek genommen`, {
      undo: () => library.toggleSaved(album.id),
    });
  }
</script>

<div data-el="strukturblick/music-album" class="flex flex-col gap-6">
  {#if album}
    <CollectionHeader
      id={album.id}
      kind="Album · {album.genre}"
      title={album.title}
      subtitle={album.artist}
      facts={[String(album.year), `${album.tracks.length} Titel`, formatLong(totalSecs(album.tracks))]}
    >
      {#snippet actions()}
        <Button variant="primary" icon={running ? 'pause' : 'play'} onclick={() => player.toggleList(album.id, refs)}>{running ? 'Anhalten' : 'Abspielen'}</Button>
        <Button icon="shuffle" onclick={() => ((player.shuffle = true), player.playList(refs, 0, album.id))}>Zufall</Button>
        <ToggleButton icon="bookmark" pressed={library.savedAlbums.has(album.id)} onchange={toggleSaved}>
          {library.savedAlbums.has(album.id) ? 'Gespeichert' : 'Speichern'}
        </ToggleButton>
      {/snippet}
    </CollectionHeader>
    <TrackList {refs} source={album.id} label="Titel von {album.title}" />
    <Section title="Weitere Alben">
      <Grid cols={{ base: layout.cardCols, '@2xl': 4 }} gap={3}>
        {#each others as other (other.id)}
          <CollectionCard id={other.id} title={other.title} meta="{other.artist} · {other.year}" href={hrefFor('album', other.id)} refs={albumRefs(other)} />
        {/each}
      </Grid>
    </Section>
  {:else}
    <EmptyState variant="center" icon="compact-disc" title="Album nicht gefunden">
      Unter dieser Adresse liegt kein Album.
      {#snippet actions()}<Button href={hrefFor('bibliothek')} icon="layer-group">Zur Bibliothek</Button>{/snippet}
    </EmptyState>
  {/if}
</div>
