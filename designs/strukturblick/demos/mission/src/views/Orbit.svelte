<script>
  // Bahn: Bahnansicht groß, Bahnelemente und Phasen der Mission als Tabelle. Am Telefon zusätzlich die
  // Bodenstationen (dort gibt es keinen Inspektor).
  import { Card, DescriptionList, Table, Badge } from '@designkatalog/strukturblick';
  import { formatMet } from '@designkatalog/demo-content';
  import OrbitView from '../parts/OrbitView.svelte';
  import Stations from '../parts/Stations.svelte';
  import { currentPhase } from '../lib/control.svelte.js';
  import { viewport } from '../lib/viewport.svelte.js';
  import { orbit, phases } from '../data.js';

  const now = $derived(currentPhase());
  const columns = [
    { key: 'label', label: 'Phase' },
    { key: 'from', label: 'Beginn', kind: 'mono' },
    { key: 'to', label: 'Ende', kind: 'mono' },
    { key: 'stand', label: 'Stand' },
  ];
  const rows = $derived(
    phases.map((p, i) => ({
      label: p.label,
      from: formatMet(p.from),
      to: formatMet(p.to),
      stand: i < now.index ? 'done' : i === now.index ? 'now' : 'next',
    })),
  );
</script>

<div class="@container flex flex-col gap-3">
  <Card title="Transferbahn" icon="route"><OrbitView large /></Card>
  <div class="grid grid-cols-1 gap-3 @5xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
    <Card title="Bahnelemente" icon="compass-drafting" class="h-full"><DescriptionList items={orbit} /></Card>
    <Card title="Phasen" icon="flag-checkered" class="h-full">
      <Table {columns} {rows} selected={now.index} caption="Phasen der Mission">
        {#snippet cell(value, col)}
          {#if col.key === 'stand'}
            {#if value === 'done'}<Badge tone="good" icon="check" font="sans">abgeschlossen</Badge>
            {:else if value === 'now'}<Badge tone="accent" font="sans">läuft, {now.share} %</Badge>
            {:else}<Badge tone="null" font="sans">geplant</Badge>{/if}
          {:else}{value}{/if}
        {/snippet}
      </Table>
    </Card>
  </div>
  {#if !viewport.wide}
    <Card title="Bodenstationen" icon="tower-broadcast"><Stations /></Card>
  {/if}
</div>
