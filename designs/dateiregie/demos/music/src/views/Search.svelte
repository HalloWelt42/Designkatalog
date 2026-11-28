<script>
  // dateiregie/music-search - Suche: Suchfeld mit Trefferzahl filtert beim Tippen Alben, Titel und Listen (Titel,
  // Künstler, Album, Richtung). Ohne Begriff stehen Richtungen zum Stöbern als Raster in ganzen Teilen; ohne Treffer ein
  // Leerzustand mit Leeren. Kopfleiste und Ansicht teilen den Begriff.
  import { Button, EmptyState, Grid, Panel, Raster, SearchInput, Section, TitleRow } from '@designkatalog/dateiregie';
  import { albums, allRefs, genres, trackOf } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { library } from '../lib/library.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import CollectionCard from '../parts/CollectionCard.svelte';
  import TrackList from '../parts/TrackList.svelte';

  const phone = $derived(layout.mode === 'phone');
  const size = $derived(phone ? 'lg' : 'md');
  const needle = $derived(library.query.trim().toLocaleLowerCase('de-DE'));
  const hit = (/** @type {string[]} */ ...parts) => parts.some((p) => p.toLocaleLowerCase('de-DE').includes(needle));

  const foundAlbums = $derived(needle ? albums.filter((a) => hit(a.title, a.artist, a.genre)) : []);
  const foundTracks = $derived(
    needle
      ? allRefs.filter((ref) => {
          const t = trackOf(ref);
          return hit(t.title, t.album.artist, t.album.title);
        })
      : [],
  );
  const foundLists = $derived(needle ? library.playlists.filter((l) => hit(l.title, l.text)) : []);
  const count = $derived(foundAlbums.length + foundTracks.length + foundLists.length);
</script>

<div data-el="dateiregie/music-search" class="grid min-w-0 gap-4">
  <TitleRow title="Suche" text="Titel, Künstler, Alben und Listen in einem Feld." />
  <Panel title="Suchbegriff" icon="magnifying-glass">
    <SearchInput bind:value={library.query} label="Alben, Titel und Listen durchsuchen" placeholder="Titel oder Künstler" size={phone ? 'lg' : 'md'} count={needle ? count : undefined} />
  </Panel>

  {#if !needle}
    <Section title="Stöbern nach Richtung" icon="compass">
      <Raster teile={phone ? 2 : 3}>
        {#each genres as genre (genre)}
          <Button {size} icon="music" href={hrefFor('bibliothek', genre)} class="justify-start">{genre}</Button>
        {/each}
      </Raster>
    </Section>
  {:else if !count}
    <Panel>
      <EmptyState icon="magnifying-glass" tone="leise" title="Keine Treffer für &quot;{library.query.trim()}&quot;">
        Versuch einen Teil des Namens oder eine Richtung wie "Jazz".
        {#snippet action()}<Button {size} icon="eraser" onclick={() => (library.query = '')}>Suche leeren</Button>{/snippet}
      </EmptyState>
    </Panel>
  {:else}
    {#if foundAlbums.length}
      <Section title="Alben ({foundAlbums.length})" icon="compact-disc">
        <Grid cols={{ base: 1, '@xs': 2, '@3xl': 3 }}>
          {#each foundAlbums as album (album.id)}<CollectionCard kind="album" id={album.id} {size} />{/each}
        </Grid>
      </Section>
    {/if}
    {#if foundTracks.length}
      <TrackList refs={foundTracks} source="suche" title="Titel ({foundTracks.length})" showAlbum />
    {/if}
    {#if foundLists.length}
      <Section title="Listen ({foundLists.length})" icon="list-ul">
        <Grid cols={{ base: 1, '@xs': 2, '@3xl': 3 }}>
          {#each foundLists as list (list.id)}<CollectionCard kind="playlist" id={list.id} {size} />{/each}
        </Grid>
      </Section>
    {/if}
  {/if}
</div>
