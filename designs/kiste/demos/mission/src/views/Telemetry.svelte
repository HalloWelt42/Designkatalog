<script>
  // Messwerte (?seite=telemetrie&id=temp): alle Messwerte als Flächen mit Verlauf, der gewählte als Tintenfläche; die
  // Seitenspalte zeigt ihn im Einzelnen. Am Telefon steht der Einzelwert oben, darunter die Liste.
  import { Grid, Heading, Lead } from '@designkatalog/kiste';
  import { metrics } from '../data.js';
  import { warnings } from '../lib/control.svelte.js';
  import MetricPanel from '../parts/MetricPanel.svelte';

  /** @type {{ id: string, phone: boolean }} */
  let { id, phone } = $props();

  const selected = $derived(metrics.find((m) => m.id === id) ?? metrics.find((m) => m.id === 'temp'));
</script>

{#snippet list()}
  <Grid cols={{ base: 1, '@lg': 2 }} gap={3}>
    {#each metrics as m (m.id)}
      <MetricPanel metric={m} selected={m.id === selected.id} />
    {/each}
  </Grid>
{/snippet}

{#if phone}
  <div class="grid gap-1">
    <Heading level={1}>Messwerte</Heading>
    <Lead><b>{metrics.length}</b> Messwerte, <b>{warnings().length}</b> mit Warnung</Lead>
  </div>
  {#key selected.id}<MetricPanel metric={selected} large />{/key}
  {@render list()}
{:else}
  <Grid pattern="detail">
    {@render list()}
    {#snippet side()}
      {#key selected.id}<MetricPanel metric={selected} large />{/key}
    {/snippet}
  </Grid>
{/if}
