<script>
  // Album: Titelliste als Tabelle, daneben (am Rechner rechts, schmaler darunter) das Titelbild eingepasst und die
  // Eigenschaften (Künstler, Jahr, Richtung, Länge, Code). Handlungen stehen im Seitenkopf (App).
  import { AspectRatio, Panel, Properties, Grid, Link } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { albumRefs, coverOf, formatLong, totalSecs } from '../data.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import TrackTable from '../parts/TrackTable.svelte';

  /** @type {{ album: import('../data.js').Album }} */
  let { album } = $props();

  const props = $derived([
    { key: 'Künstler', value: album.artist },
    { key: 'Jahr', value: String(album.year) },
    { key: 'Richtung', value: album.genre },
    { key: 'Titel', value: `${album.tracks.length} Stück` },
    { key: 'Länge', value: formatLong(totalSecs(album.tracks)), computed: true },
    { key: 'Code', value: album.code, note: 'steht auf dem Etikett im Plattenregal' },
  ]);
</script>

<Grid pattern="detail">
  <TrackTable refs={albumRefs(album)} source={album.id} caption="Inhalt" />
  {#snippet side()}
    <AspectRatio ratio="square" label="Kein Titelbild">
      {#snippet cover()}<Bild bild={coverOf(album.id)} alt="Titelbild von {album.title}" eager />{/snippet}
    </AspectRatio>
    <Panel title="Eigenschaften">
      <Properties items={props} label="Eigenschaften von {album.title}" />
      {#snippet footer()}
        <Link href={hrefFor('kuenstler', album.artistId)} iconRight="chevron-right">Mehr von {album.artist}</Link>
      {/snippet}
    </Panel>
  {/snippet}
</Grid>
