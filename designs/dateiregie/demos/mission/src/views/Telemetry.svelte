<script>
  // Telemetrie: ein Messwert im Einzelnen. Rechner und Tablet wählen ihn in der Seitenleiste, das Telefon über eine Auswahl.
  import { TitleRow, Select, ListPanel } from '@designkatalog/dateiregie';
  import EventLog from '../parts/EventLog.svelte';
  import { ctrl } from '../lib/control.svelte.js';
  import MetricDetail from '../parts/MetricDetail.svelte';
  import { metrics } from '../data.js';
  import { href, navigate } from '../lib/router.svelte.js';

  /** @type {{ id: string, phone?: boolean }} */
  let { id, phone = false } = $props();

  const metric = $derived(metrics.find((m) => m.id === id) ?? metrics.find((m) => m.id === 'temp'));
  const related = $derived(ctrl.log.filter((e) => e.text.includes(metric.label)));
  const options = metrics.map((m) => ({ value: m.id, label: m.label }));
</script>

<TitleRow title="Telemetrie" text="Verlauf und Grenzen eines Messwerts. Die Säulen zeigen jeden Messpunkt der Spanne." />
{#if phone}
  <Select options={options} value={metric.id} size="lg" aria-label="Messwert wählen" onchange={(v) => navigate(href('telemetrie', v))} />
{/if}
{#key metric.id}<MetricDetail {metric} {phone} />{/key}

<ListPanel title="Meldungen zu {metric.label}">
  <EventLog entries={related} compact={phone} caption="Meldungen zu {metric.label}" empty="Bisher keine Meldung zu diesem Messwert." />
</ListPanel>
