<script>
  // Startansicht: Kopfbereich mit dem Titelbild der Seite und dem laufenden Titel, zuletzt gehört, Alben und
  // Wiedergabelisten. Die wichtigste Ansicht, ohne Parameter in der Adresse.
  import { Bild } from '@designkatalog/demo-kit';
  import { titelbild } from '@designkatalog/demo-content';
  import { Button, Grid, Hero, Section } from '@designkatalog/strukturblick';
  import { albumById, albumRefs, albums, appName, formatLong, recent, totalSecs, trackOf } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { library } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import CollectionCard from '../parts/CollectionCard.svelte';
  import RecentTile from '../parts/RecentTile.svelte';

  const bild = titelbild('strukturblick', 'music');
  const trackCount = albums.reduce((sum, album) => sum + album.tracks.length, 0);

  const tiles = $derived(
    recent.map((item) => {
      if (item.kind === 'album') {
        const album = albumById(item.id);
        return { id: album.id, title: album.title, meta: `Album · ${album.artist}`, href: hrefFor('album', album.id), refs: albumRefs(album) };
      }
      const list = library.playlist(item.id);
      return { id: list.id, title: list.title, meta: `Liste · ${list.tracks.length} Titel`, href: hrefFor('liste', list.id), refs: list.tracks };
    }),
  );
</script>

{#snippet cover()}<Bild {bild} eager />{/snippet}

<div data-el="strukturblick/music-home" class="flex flex-col gap-6">
  <Hero
    title="Deine Sammlung"
    eyebrow={appName}
    icon="record-vinyl"
    lead="{albums.length} Alben, {library.playlists.length} Listen und {trackCount} Titel. Zuletzt lief {player.track.title} von {player.track.album.artist}."
    ratio="video"
    {cover}
    class="hyphens-auto [overflow-wrap:anywhere]"
  >
    {#snippet actions()}
      <Button variant="primary" icon={player.playing ? 'pause' : 'play'} onclick={() => player.toggle()}>
        {player.playing ? 'Anhalten' : 'Weiterhören'}
      </Button>
      <Button icon="shuffle" onclick={() => ((player.shuffle = true), player.playList(albums.flatMap(albumRefs)))}>Alles gemischt</Button>
    {/snippet}
  </Hero>

  <Section title="Zuletzt gehört">
    <Grid cols={{ base: 1, '@md': 2 }} gap={3}>
      {#each tiles as tile (tile.id)}
        <RecentTile {...tile} />
      {/each}
    </Grid>
  </Section>

  <Section title="Alben">
    {#snippet actions()}<Button variant="quiet" size="sm" href={hrefFor('bibliothek')} iconRight="chevron-right">Alle</Button>{/snippet}
    <Grid cols={{ base: layout.cardCols, '@xl': 3, '@4xl': 6 }} gap={3}>
      {#each albums as album (album.id)}
        <CollectionCard
          id={album.id}
          title={album.title}
          meta="{album.artist} · {album.year}"
          href={hrefFor('album', album.id)}
          refs={albumRefs(album)}
        />
      {/each}
    </Grid>
  </Section>

  <Section title="Wiedergabelisten">
    {#snippet actions()}<Button variant="quiet" size="sm" href={hrefFor('listen')} iconRight="chevron-right">Alle</Button>{/snippet}
    <Grid cols={{ base: layout.cardCols, '@3xl': 4 }} gap={3}>
      {#each library.playlists.filter((list) => !list.own) as list (list.id)}
        <CollectionCard
          id={list.id}
          kind="Liste"
          title={list.title}
          meta="{list.tracks.length} Titel · {formatLong(totalSecs(list.tracks.map(trackOf)))}"
          href={hrefFor('liste', list.id)}
          refs={list.tracks}
        />
      {/each}
    </Grid>
  </Section>
</div>
