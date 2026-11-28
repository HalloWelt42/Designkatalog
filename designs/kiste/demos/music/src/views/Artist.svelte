<script>
  // Künstler: alle Titel als Tabelle mit Album darunter; rechts (schmaler darunter) die Alben als Karten mit Bild.
  import { EntryCard, Grid } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { albumRefs, coverOf } from '../data.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import TrackTable from '../parts/TrackTable.svelte';

  /** @type {{ artist: import('../data.js').Artist }} */
  let { artist } = $props();

  const refs = $derived(artist.albums.flatMap(albumRefs));
</script>

<Grid pattern="detail">
  <TrackTable {refs} source="kuenstler-{artist.id}" caption="Alle Titel" showAlbum />
  {#snippet side()}
    {#each artist.albums as album (album.id)}
      <EntryCard
        name={album.title}
        sub="{album.genre} · {album.year}"
        icon={album.icon}
        tone={album.tone}
        code={album.code}
        amount={[{ value: album.tracks.length, unit: 'Titel' }]}
        href={hrefFor('album', album.id)}
      >
        {#snippet cover()}<Bild bild={coverOf(album.id)} alt="Titelbild von {album.title}" eager />{/snippet}
      </EntryCard>
    {/each}
  {/snippet}
</Grid>
