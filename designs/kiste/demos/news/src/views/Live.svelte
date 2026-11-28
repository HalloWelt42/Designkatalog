<script>
  // Liveticker: alle Einträge mit Uhrzeit; der Takt der App liefert alle 12 Sekunden einen neuen, solange er läuft.
  import { Grid, Heading, Lead } from '@designkatalog/kiste';
  import MostRead from '../parts/MostRead.svelte';
  import { live } from '../lib/state.svelte.js';
  import LiveTicker from '../parts/LiveTicker.svelte';
  import Breaking from '../parts/Breaking.svelte';

  /** @type {{ phone?: boolean }} */
  let { phone = false } = $props();
  $effect(() => {
    void live.entries.length;
    live.unseen = 0;
  });
</script>

{#if phone}
  <div class="grid gap-1"><Heading level={1}>Liveticker</Heading><Lead>Sturmtief an der Küste</Lead></div>
{/if}
<Breaking {phone} />
<Grid pattern="detail">
  <LiveTicker title="Sturmtief an der Küste" />
  {#snippet side()}<MostRead />{/snippet}
</Grid>
