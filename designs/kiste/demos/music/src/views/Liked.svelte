<script>
  // Gemerkte Titel als Tabelle; ohne gemerkte Titel der Leerzustand mit dem Weg zur Sammlung.
  import { Button, EmptyState } from '@designkatalog/kiste';
  import { refFromKey } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import TrackTable from '../parts/TrackTable.svelte';

  const refs = $derived([...library.liked].map(refFromKey));
</script>

{#if refs.length}
  <TrackTable {refs} source="gemerkt" caption="Gemerkte Titel" showAlbum />
{:else}
  <EmptyState icon="heart" title="Nichts gemerkt" text="Tippe bei einem Titel auf das Herz, dann steht er hier.">
    {#snippet action()}<Button href={hrefFor('sammlung')} icon="record-vinyl">Zur Sammlung</Button>{/snippet}
  </EmptyState>
{/if}
