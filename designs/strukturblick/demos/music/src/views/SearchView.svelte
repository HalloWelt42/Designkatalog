<script>
  // Suche: das Feld filtert Alben, Titel und Listen beim Tippen, getroffene Stellen markiert. Leer zeigt es Kacheln
  // zum Stöbern nach Richtung (öffnen die Bibliothek gefiltert); ohne Treffer nennt es den Begriff und bietet das Leeren an.
  import { Button, Card, EmptyState, Grid, Heading, Icon, Mark, SearchInput, Section } from '@designkatalog/strukturblick';
  import { albumRefs, albums, genreIcons, genres } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import { library } from '../lib/library.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import CollectionCard from '../parts/CollectionCard.svelte';
  import TrackList from '../parts/TrackList.svelte';

  const term = $derived(library.query.trim().toLowerCase());
  const hit = (text) => text.toLowerCase().includes(term);

  const foundAlbums = $derived(term ? albums.filter((a) => hit(a.title) || hit(a.artist) || hit(a.genre)) : []);
  const foundTracks = $derived(
    term ? albums.flatMap((a) => albumRefs(a).filter((ref) => hit(a.tracks[ref.track].title) || hit(a.artist))).slice(0, 12) : [],
  );
  const foundLists = $derived(term ? library.playlists.filter((l) => hit(l.title) || hit(l.text)) : []);
  const total = $derived(foundAlbums.length + foundTracks.length + foundLists.length);
</script>

<div data-el="strukturblick/music-search" class="flex flex-col gap-4">
  {#if layout.mode !== 'phone'}<Heading level={1} variant="page">Suche</Heading>{/if}
  <!-- Ab Tablet sucht das Feld der Kopfleiste (derselbe Begriff), am Telefon steht es hier -->
  {#if layout.mode === 'phone'}
    <SearchInput
      bind:value={library.query}
      label="Alben, Titel und Listen durchsuchen"
      placeholder="Titel, Album oder Künstler"
      size="lg"
    >
      {#snippet end()}{#if term}<span class="pr-2 font-sb-mono text-sb-marke whitespace-nowrap text-sb-text-3">{total} Treffer</span>{/if}{/snippet}
    </SearchInput>
  {:else if term}
    <p class="m-0 text-sb-klein text-sb-text-2">{total} Treffer für <span class="font-semibold text-sb-text-1">{library.query.trim()}</span></p>
  {/if}

  {#if !term}
    <Section title="Stöbern nach Richtung">
      <Grid cols={{ base: layout.cardCols, '@2xl': 3 }} gap={3}>
        {#each genres as genre (genre)}
          {@const count = albums.filter((a) => a.genre === genre).length}
          <Card title={genre} icon={genreIcons[genre]} titleSize="titel" href={hrefFor('bibliothek', genre)}>
            <p class="m-0 text-sb-klein text-sb-text-2">{count} {count === 1 ? 'Album' : 'Alben'}</p>
          </Card>
        {/each}
      </Grid>
    </Section>
  {:else if total}
    {#if foundAlbums.length}
      <Section title="Alben · {foundAlbums.length}">
        <Grid cols={{ base: layout.cardCols, '@xl': 3, '@4xl': 4 }} gap={3}>
          {#each foundAlbums as album (album.id)}
            <CollectionCard id={album.id} title={album.title} meta="{album.artist} · {album.genre}" href={hrefFor('album', album.id)} refs={albumRefs(album)} />
          {/each}
        </Grid>
      </Section>
    {/if}
    {#if foundTracks.length}
      <Section title="Titel · {foundTracks.length}">
        <TrackList refs={foundTracks} showAlbum label="Gefundene Titel" />
      </Section>
    {/if}
    {#if foundLists.length}
      <Section title="Listen · {foundLists.length}">
        <ul class="m-0 flex list-none flex-col gap-1 p-0">
          {#each foundLists as list (list.id)}
            <li>
              <a href={hrefFor('liste', list.id)} class="flex min-h-11 items-center gap-3 bg-sb-panel px-3 py-2 text-sb-text-1 no-underline sb-erhaben hover:bg-sb-panel-2 sb-fokus">
                <Icon name="list-ul" class="text-sb-akzent" />
                <span class="min-w-0 flex-1"><Mark text={list.title} query={term} /></span>
                <span class="font-sb-mono text-sb-marke text-sb-text-3">{list.tracks.length} Titel</span>
              </a>
            </li>
          {/each}
        </ul>
      </Section>
    {/if}
  {:else}
    <EmptyState variant="center" icon="magnifying-glass" title="Nichts gefunden">
      Zu "{library.query.trim()}" gibt es kein Album, keinen Titel und keine Liste.
      {#snippet actions()}<Button icon="xmark" onclick={() => (library.query = '')}>Suche leeren</Button>{/snippet}
    </EmptyState>
  {/if}
</div>
