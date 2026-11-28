<script>
  // Eine Wiedergabeliste: Titel als Tabelle mit Album und Künstler. Leer (neue eigene Liste) zeigt der Leerzustand,
  // wie Titel hineinkommen.
  import { EmptyState, Button } from '@designkatalog/kiste';
  import { hrefFor } from '../lib/router.svelte.js';
  import TrackTable from '../parts/TrackTable.svelte';

  /** @type {{ list: import('../data.js').Playlist }} */
  let { list } = $props();
</script>

{#if list.tracks.length}
  <TrackTable refs={list.tracks} source={list.id} caption="Titel der Liste" showAlbum />
{:else}
  <EmptyState icon="list-check" title="Noch keine Titel" text="Lege Titel über die Suche oder die Sammlung in diese Liste.">
    {#snippet action()}<Button href={hrefFor('suche')} icon="magnifying-glass">Titel suchen</Button>{/snippet}
  </EmptyState>
{/if}
