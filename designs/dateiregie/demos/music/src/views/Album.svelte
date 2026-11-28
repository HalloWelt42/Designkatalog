<script>
  // dateiregie/music-album - Albumansicht: Kopf mit Titelbild und Schildchen, Aktionsleiste mit Titelzahl, Dauer,
  // gemerkten Titeln und Jahr sowie Speichern (Umschalter), Zufall und Abspielen, darunter die Titelliste und weitere
  // Alben. Unbekannte Kennung: Leerzustand mit Weg zur Bibliothek.
  import { ActionBar, Badge, Button, EmptyState, FileKindBadge, Grid, IconButton, Section, ToggleButton } from '@designkatalog/dateiregie';
  import { albumById, albumRefs, albums, coverOf, formatLong, totalSecs, trackKey } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { library, toasts } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import CollectionCard from '../parts/CollectionCard.svelte';
  import CollectionHead from '../parts/CollectionHead.svelte';
  import TrackList from '../parts/TrackList.svelte';

  /** @type {{ id?: string | null }} */
  let { id = null } = $props();

  const album = $derived(albumById(id));
  const refs = $derived(album ? albumRefs(album) : []);
  const phone = $derived(layout.mode === 'phone');
  const size = $derived(phone ? 'lg' : 'md');
  const holds = $derived(album ? player.holds(album.id, refs) : false);
  const liked = $derived(refs.filter((ref) => library.liked.has(trackKey(ref))).length);
  const others = $derived(albums.filter((a) => a.id !== album?.id).slice(0, 4));

  function toggleSave() {
    if (!album) return;
    const now = library.toggleSaved(album.id);
    toasts.push(now ? `"${album.title}" gespeichert` : `"${album.title}" nicht mehr gespeichert`, 'gut');
  }

  function shuffle() {
    if (!album) return;
    player.shuffle = true;
    player.playList(refs, 0, album.id);
  }
</script>

{#if album}
  <div data-el="dateiregie/music-album" class="grid min-w-0 gap-4">
    <CollectionHead eyebrow="Album" eyebrowIcon="compact-disc" title={album.title} text="{album.artist} · {album.year}" image={coverOf(album.id)}>
      {#snippet badges()}
        <Badge tone="neutral" icon="music">{album.genre}</Badge>
        <FileKindBadge ending={album.ending} />
        {#if library.savedAlbums.has(album.id)}<Badge tone="akzent" icon="bookmark">Gespeichert</Badge>{/if}
      {/snippet}
    </CollectionHead>
    <ActionBar
      layout={layout.bar}
      stats={[
        { label: 'Titel', value: refs.length },
        { label: 'Dauer', value: formatLong(totalSecs(album.tracks)) },
        { label: 'Gemerkt', value: liked, tone: 'akzent' },
        { label: 'Jahr', value: String(album.year), tone: 'leise' },
      ]}
    >
      {#snippet actions()}
        {#if phone}
          <IconButton size="lg" icon="bookmark" label={library.savedAlbums.has(album.id) ? 'Gespeichert' : 'Speichern'} pressed={library.savedAlbums.has(album.id)} onclick={toggleSave} />
          <IconButton size="lg" icon="shuffle" label="Zufall" onclick={shuffle} />
        {:else}
          <ToggleButton pressed={library.savedAlbums.has(album.id)} onchange={toggleSave} {size} icon="bookmark">
            {library.savedAlbums.has(album.id) ? 'Gespeichert' : 'Speichern'}
          </ToggleButton>
          <Button {size} icon="shuffle" onclick={shuffle}>Zufall</Button>
        {/if}
        <Button {size} variant="primary" icon={holds && player.playing ? 'pause' : 'play'} onclick={() => player.toggleList(album.id, refs)}>
          {holds && player.playing ? 'Anhalten' : holds ? 'Fortsetzen' : 'Abspielen'}
        </Button>
      {/snippet}
    </ActionBar>
    <TrackList {refs} source={album.id} title="Titel des Albums" />
    <Section title="Weitere Alben" icon="layer-group">
      <Grid cols={{ base: 1, '@xs': 2, '@3xl': 4 }}>
        {#each others as other (other.id)}<CollectionCard kind="album" id={other.id} {size} />{/each}
      </Grid>
    </Section>
  </div>
{:else}
  <EmptyState variant="start" icon="compact-disc" title="Album nicht gefunden">
    Zu dieser Kennung gibt es kein Album in der Sammlung.
    {#snippet action()}<Button variant="primary" {size} icon="layer-group" href={hrefFor('bibliothek')}>Zur Bibliothek</Button>{/snippet}
  </EmptyState>
{/if}
