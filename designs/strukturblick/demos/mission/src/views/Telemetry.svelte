<script>
  // Telemetrie: alle Messwerte als wählbare Tabelle (am Telefon als Kacheln), der gewählte im Einzelnen und das
  // letzte Paket als Baum. Die Wahl steht in der Adresse (&id=).
  import { Card, Table, Badge, Tree } from '@designkatalog/strukturblick';
  import MetricDetail from '../parts/MetricDetail.svelte';
  import TelemetryTile from '../parts/TelemetryTile.svelte';
  import { readings, metricById, packet } from '../lib/control.svelte.js';
  import { navigate, href } from '../lib/router.svelte.js';
  import { viewport } from '../lib/viewport.svelte.js';
  import { rangeText, levelLabel } from '../data.js';

  /** @type {{ id: string }} */
  let { id } = $props();
  const list = $derived(readings());
  const metric = $derived(metricById(id) ?? metricById('temp'));
  const index = $derived(list.findIndex((m) => m.id === metric.id));
  const tones = { ok: 'good', warn: 'warn', crit: 'error' };
  const columns = [
    { key: 'label', label: 'Messwert' },
    { key: 'text', label: 'Wert', kind: 'number' },
    { key: 'unit', label: 'Einheit', kind: 'mono' },
    { key: 'soll', label: 'Sollbereich' },
    { key: 'status', label: 'Zustand' },
  ];
  const rows = $derived(list.map((m) => ({ ...m, soll: rangeText(m) })));
  let selectedPath = $state('.messwerte');
  const data = $derived(packet());
</script>

<div class="@container flex flex-col gap-3">
  {#if viewport.wide}
    <Card title="Messwerte" icon="gauge">
      <Table {columns} {rows} selected={index} onselect={(i) => navigate(href('telemetrie', list[i].id))} caption="Messwerte, wählbar">
        {#snippet cell(value, col)}
          {#if col.key === 'status'}<Badge tone={tones[value]} font="sans">{value === 'ok' ? 'im Soll' : levelLabel[value]}</Badge>{:else}{value}{/if}
        {/snippet}
      </Table>
    </Card>
  {:else}
    <section aria-label="Messwerte" class="grid grid-cols-1 gap-3 @sm:grid-cols-2">
      {#each list as m (m.id)}<TelemetryTile metric={m} selected={m.id === metric.id} />{/each}
    </section>
  {/if}
  <div class="grid grid-cols-1 gap-3 @4xl:grid-cols-2">
    {#key metric.id}<MetricDetail {metric} />{/key}
    <Card title="Letztes Paket" icon="sitemap">
      <Tree {data} label="Telemetriepaket" level="2" bind:selected={selectedPath} bodyClass="max-h-[26rem]" />
    </Card>
  </div>
</div>
