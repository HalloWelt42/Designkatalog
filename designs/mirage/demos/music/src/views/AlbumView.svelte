<script>
  // Albumansicht (?seite=album&id=m1): Kopf mit großem Titelbild, Gesamtdauer, Aktionen, Titelliste, weitere Alben.
  import { Avatar, Button, EmptyState, Menu, ToggleButton } from '@designkatalog/mirage';
  import { albumById, albumRefs, albums, formatLong, totalSecs } from '../data.js';
  import { library, toasts } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import AlbumCard from '../parts/AlbumCard.svelte';
  import CollectionHeader from '../parts/CollectionHeader.svelte';
  import SectionHead from '../parts/SectionHead.svelte';
  import TrackList from '../parts/TrackList.svelte';

  /** @type {{ id: string | null }} */
  let { id } = $props();

  const album = $derived(albumById(id));
  const refs = $derived(album ? albumRefs(album) : []);
  const active = $derived(player.holds(refs));
  const others = $derived(albums.filter((other) => other.id !== id).slice(0, 5));

  function enqueueAll() {
    refs.forEach((ref) => player.enqueue(ref));
    toasts.push({ tone: 'success', title: 'Zur Warteschlange hinzugefügt', text: `${album.title}, ${refs.length} Titel` });
  }

  function shuffleAll() {
    player.shuffle = true;
    player.playList(refs);
  }
</script>

{#if album}
  <div data-el="mirage/music-album" class="flex flex-col gap-10">
    <CollectionHeader seed={album.id} kind="Album" title={album.title}>
      {#snippet meta()}
        <span class="inline-flex items-center gap-2 font-medium text-gray-900 dark:text-white"><Avatar name={album.artist} size="xs" tone="indigo" />{album.artist}</span>
        <span aria-hidden="true">·</span><span>{album.year}</span>
        <span aria-hidden="true">·</span><span>{album.genre}</span>
        <span aria-hidden="true">·</span><span>{album.tracks.length} Titel, {formatLong(totalSecs(album.tracks))}</span>
      {/snippet}
      {#snippet actions()}
        <Button variant="contrast" shape="pill" size="lg" icon={active && player.playing ? 'pause' : 'play'} onclick={() => player.toggleList(refs)}>
          {active && player.playing ? 'Anhalten' : active ? 'Fortsetzen' : 'Abspielen'}
        </Button>
        <Button variant="soft" shape="pill" size="lg" icon="shuffle" onclick={shuffleAll}>Zufällig</Button>
        <ToggleButton shape="pill" icon="plus" iconPressed="check" pressed={library.savedAlbums.has(album.id)} onchange={() => library.toggleSaved(album.id)} class="min-h-11">
          {library.savedAlbums.has(album.id) ? 'Gespeichert' : 'Speichern'}
        </ToggleButton>
        <Menu
          label="Weitere Aktionen"
          iconOnly
          items={[
            { label: 'Alle zur Warteschlange', icon: 'list', onselect: enqueueAll },
            { label: 'Link kopieren', icon: 'link', onselect: () => toasts.push({ tone: 'info', title: 'Link kopiert', text: album.title }) },
          ]}
        />
      {/snippet}
    </CollectionHeader>

    <section aria-label="Titel">
      <TrackList {refs} label="Titel von {album.title}" />
      <p class="mt-4 px-3 text-sm text-gray-500 dark:text-zinc-400">Erschienen {album.year} · {album.tracks.length} Titel · {formatLong(totalSecs(album.tracks))}</p>
    </section>

    <section aria-labelledby="weitere" class="flex flex-col gap-4">
      <SectionHead id="weitere" title="Mehr zum Entdecken" href={hrefFor('bibliothek')} linkLabel="Zur Bibliothek" />
      <ul class="grid grid-cols-2 gap-3 sm:gap-4 @lg:grid-cols-3 @3xl:grid-cols-4 @5xl:grid-cols-5">
        {#each others as other (other.id)}
          {@const otherRefs = albumRefs(other)}
          <li>
            <AlbumCard
              href={hrefFor('album', other.id)}
              seed={other.id}
              title={other.title}
              subtitle="{other.artist} · {other.year}"
              active={player.holds(otherRefs)}
              playing={player.holds(otherRefs) && player.playing}
              onplay={() => player.toggleList(otherRefs)}
            />
          </li>
        {/each}
      </ul>
    </section>
  </div>
{:else}
  <EmptyState icon="compact-disc" title="Album nicht gefunden">
    Dieses Album gibt es hier nicht.
    {#snippet actions()}<Button href={hrefFor('start')} variant="contrast" shape="pill">Zur Startseite</Button>{/snippet}
  </EmptyState>
{/if}
