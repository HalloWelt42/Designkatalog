<script>
  // Suche über Alben, Titel und Künstler: Suchfeld, Filter als Pillen mit Zahl, Treffer als Karten (Alben),
  // Tabelle (Titel) und Zeilen (Künstler). Ohne Begriff stehen die Richtungen als Pillen zum Antippen da.
  import { EmptyState, EntryCard, EntryList, EntryRow, Grid, SearchInput, Section, Segmented } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { albums, allRefs, artists, coverOf, trackKey, trackOf } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import TrackTable from '../parts/TrackTable.svelte';

  let filter = $state('alle');
  const needle = $derived(library.query.trim().toLocaleLowerCase('de-DE'));
  const hit = (/** @type {string[]} */ ...texts) => !!needle && texts.some((t) => t.toLocaleLowerCase('de-DE').includes(needle));
  const foundAlbums = $derived(albums.filter((a) => hit(a.title, a.artist, a.genre)));
  const foundTracks = $derived(allRefs.filter((ref) => {
    const t = trackOf(ref);
    return hit(t.title, t.album.title, t.album.artist);
  }));
  const foundArtists = $derived(artists.filter((a) => hit(a.name, a.city)));
  const total = $derived(foundAlbums.length + foundTracks.length + foundArtists.length);
  const options = $derived([
    { value: 'alle', label: 'Alle', count: total },
    { value: 'alben', label: 'Alben', count: foundAlbums.length },
    { value: 'titel', label: 'Titel', count: foundTracks.length },
    { value: 'kuenstler', label: 'Künstler', count: foundArtists.length },
  ]);
  const genres = [...new Set(albums.map((a) => a.genre))];
  const show = (/** @type {string} */ part) => filter === 'alle' || filter === part;
</script>

<div class="grid min-w-0 gap-3">
  <SearchInput bind:value={library.query} label="Sammlung durchsuchen" placeholder="Album, Titel, Künstler, Richtung" />
  {#if needle}
    <Segmented {options} bind:value={filter} label="Treffer zeigen" look="pills" />
  {:else}
    <Segmented
      options={genres.map((g) => ({ value: g, label: g }))}
      value=""
      label="Richtung suchen"
      look="pills"
      onchange={(g) => (library.query = g)}
    />
  {/if}
</div>

{#if !needle}
  <EmptyState icon="magnifying-glass" title="Wonach suchst du?" text="Ein Wort reicht: Titel, Album, Künstler oder Richtung." />
{:else if !total}
  <EmptyState icon="magnifying-glass" title="Nichts gefunden" text="Kein Treffer für &quot;{library.query}&quot;. Prüfe die Schreibweise." />
{:else}
  {#if show('alben') && foundAlbums.length}
    <Section title="Alben" count="{foundAlbums.length} Treffer">
      <Grid min={13}>
        {#each foundAlbums as album (album.id)}
          <EntryCard name={album.title} sub={album.artist} icon={album.icon} tone={album.tone} code={album.code} amount={[{ value: album.tracks.length, unit: 'Titel' }]} href={hrefFor('album', album.id)}>
            {#snippet cover()}<Bild bild={coverOf(album.id)} alt="" eager />{/snippet}
          </EntryCard>
        {/each}
      </Grid>
    </Section>
  {/if}
  {#if show('titel') && foundTracks.length}
    {#key foundTracks.map(trackKey).join()}
      <TrackTable refs={foundTracks} source="suche" caption="Titel" showAlbum />
    {/key}
  {/if}
  {#if show('kuenstler') && foundArtists.length}
    <Section title="Künstler" count="{foundArtists.length} Treffer">
      <EntryList label="Künstler">
        {#each foundArtists as artist (artist.id)}
          <EntryRow name={artist.name} sub="{artist.albums.length} Album · {artist.city}" icon="user" href={hrefFor('kuenstler', artist.id)} />
        {/each}
      </EntryList>
    </Section>
  {/if}
{/if}
