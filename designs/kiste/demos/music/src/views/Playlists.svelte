<script>
  // Wiedergabelisten: Karten mit Bild (eigene Listen ohne Bild zeigen den Rahmen "Noch kein Bild"), Zahl der Titel
  // und Länge. Eine neue Liste legt der Seitenkopf an (App).
  import { EntryCard, Grid } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { coverOf, formatLong, totalSecs, trackOf } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
</script>

<Grid cols={{ base: 1, '@md': 2 }}>
  {#each library.playlists as list (list.id)}
    {@const cover = coverOf(list.id)}
    <EntryCard
      name={list.title}
      sub={list.own ? 'Eigene Liste' : formatLong(totalSecs(list.tracks.map(trackOf)))}
      icon={list.own ? 'list-check' : 'list-ul'}
      tone={list.own ? 'messing' : 'keiner'}
      amount={[{ value: list.tracks.length, unit: 'Titel' }]}
      href={hrefFor('liste', list.id)}
      photo
      coverLabel="Noch kein Bild"
      cover={cover ? listCover : undefined}
    />
    {#snippet listCover()}<Bild bild={cover} alt="" eager />{/snippet}
  {/each}
</Grid>
