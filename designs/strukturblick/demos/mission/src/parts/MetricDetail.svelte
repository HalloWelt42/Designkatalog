<script>
  // strukturblick/mission-metric-detail - Messwert im Einzelnen: Wert groß, Sollbereich, Verlauf der letzten zehn
  // Minuten als Säulen (Zeitspanne wählbar), Kennzahlen der Spanne (kleinster, größter, Mittel) und das System.
  import { Card, StatTile, ColumnBars, DescriptionList, Segmented, Badge } from '@designkatalog/strukturblick';
  import { reading, history } from '../lib/control.svelte.js';
  import { rangeText, formatValue, levelLabel } from '../data.js';
  import { viewport } from '../lib/viewport.svelte.js';

  /** @type {{ metric: import('../data.js').Metric }} */
  let { metric } = $props();
  let span = $state('600');
  const spans = [
    { value: '120', label: '2 Min.' },
    { value: '600', label: '10 Min.' },
    { value: '3600', label: '1 Std.' },
  ];
  const now = $derived(reading(metric));
  const values = $derived(history(metric, Number(span), 48));
  const lo = $derived(Math.min(...values));
  const hi = $derived(Math.max(...values));
  const mean = $derived(values.reduce((a, b) => a + b, 0) / values.length);
  const bars = $derived(values.map((v) => (hi === lo ? 1 : 0.1 + ((v - lo) / (hi - lo)) * 0.9)));
  const tones = { ok: 'good', warn: 'warn', crit: 'error' };
  const f = (v) => `${formatValue(metric, Math.round(v * 10 ** metric.digits) / 10 ** metric.digits)} ${metric.unit}`;
</script>

<Card title={metric.label} icon="chart-column">
  {#snippet aside()}<Badge tone={tones[now.status]} font="sans">{now.status === 'ok' ? 'im Soll' : levelLabel[now.status]}</Badge>{/snippet}
  <div data-el="strukturblick/mission-metric-detail" class="@container flex flex-col gap-3">
    <div class="grid grid-cols-1 gap-3 @md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]">
      <StatTile value={now.text} unit={metric.unit} label={metric.note} tone={now.status === 'ok' ? undefined : tones[now.status]} />
      <DescriptionList
        items={[
          { term: 'System', value: metric.system },
          { term: 'Sollbereich', value: rangeText(metric) },
          { term: 'Kleinster', value: f(lo), mono: true },
          { term: 'Größter', value: f(hi), mono: true },
          { term: 'Mittel', value: f(mean), mono: true },
        ]}
      />
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <span class="min-w-0 flex-1 sb-etikett">Verlauf</span>
      <Segmented options={spans} bind:value={span} label="Zeitspanne" size={viewport.wide ? 'md' : 'lg'} />
    </div>
    <ColumnBars values={bars} size="lg" label="Verlauf {metric.label}" />
  </div>
</Card>
