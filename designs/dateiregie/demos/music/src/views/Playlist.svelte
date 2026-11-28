<script>
  // dateiregie/music-playlist - Listenansicht: Kopf mit Titelbild (eigene Listen ohne Bild), Aktionsleiste mit Titelzahl,
  // Dauer und Alben sowie Zufall und Abspielen, darunter die Titelliste mit Spalte Album. Aus eigenen Listen lassen sich
  // Titel über ihr Menü herausnehmen. Eine leere Liste nennt den nächsten Schritt.
  import { ActionBar, Badge, Button, EmptyState, IconButton, Panel } from '@designkatalog/dateiregie';
  import { coverOf, formatLong, totalSecs, trackOf } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { library } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import CollectionHead from '../parts/CollectionHead.svelte';
  import TrackList from '../parts/TrackList.svelte';

  /** @type {{ id?: string | null }} */
  let { id = null } = $props();

  const list = $derived(library.playlist(id));
  const refs = $derived(list?.tracks ?? []);
  const phone = $derived(layout.mode === 'phone');
  const size = $derived(phone ? 'lg' : 'md');
  const holds = $derived(list ? player.holds(list.id, refs) : false);
  const albumCount = $derived(new Set(refs.map((ref) => ref.album)).size);

  /** @param {number} index */
  function remove(index) {
    list?.tracks.splice(index, 1);
  }
</script>

{#if list}
  <div data-el="dateiregie/music-playlist" class="grid min-w-0 gap-4">
    <CollectionHead eyebrow={list.own ? 'Eigene Liste' : 'Liste'} eyebrowIcon={list.own ? 'list-check' : 'list-ul'} title={list.title} text={list.text} image={list.own ? null : coverOf(list.id)}>
      {#snippet badges()}
        <Badge tone="neutral" icon="music">{refs.length} Titel</Badge>
        {#if list.own}<Badge tone="akzent" icon="pen">Von dir angelegt</Badge>{/if}
      {/snippet}
    </CollectionHead>
    <ActionBar
      layout={layout.bar}
      stats={[
        { label: 'Titel', value: refs.length },
        { label: 'Dauer', value: refs.length ? formatLong(totalSecs(refs.map(trackOf))) : null },
        { label: 'Alben', value: albumCount },
      ]}
      note={refs.length ? undefined : 'Abspielen geht, sobald die Liste Titel enthält.'}
    >
      {#snippet actions()}
        {#if phone}
          <IconButton size="lg" icon="shuffle" label="Zufall" disabled={!refs.length} onclick={() => ((player.shuffle = true), player.playList(refs, 0, list.id))} />
        {:else}
          <Button {size} icon="shuffle" disabled={!refs.length} onclick={() => ((player.shuffle = true), player.playList(refs, 0, list.id))}>Zufall</Button>
        {/if}
        <Button {size} variant="primary" disabled={!refs.length} icon={holds && player.playing ? 'pause' : 'play'} onclick={() => player.toggleList(list.id, refs)}>
          {holds && player.playing ? 'Anhalten' : holds ? 'Fortsetzen' : 'Abspielen'}
        </Button>
      {/snippet}
    </ActionBar>
    {#if refs.length}
      <TrackList {refs} source={list.id} title="Titel der Liste" showAlbum onremove={list.own ? remove : undefined} />
    {:else}
      <Panel>
        <EmptyState icon="list-check" tone="leise" title="Noch keine Titel in dieser Liste">
          Öffne ein Album und lege Titel über ihr Menü in "{list.title}".
          {#snippet action()}<Button {size} icon="layer-group" href={hrefFor('bibliothek')}>Zur Bibliothek</Button>{/snippet}
        </EmptyState>
      </Panel>
    {/if}
  </div>
{:else}
  <EmptyState variant="start" icon="list-ul" title="Liste nicht gefunden">
    Zu dieser Kennung gibt es keine Wiedergabeliste.
    {#snippet action()}<Button variant="primary" {size} icon="list-ul" href={hrefFor('listen')}>Zu den Listen</Button>{/snippet}
  </EmptyState>
{/if}
