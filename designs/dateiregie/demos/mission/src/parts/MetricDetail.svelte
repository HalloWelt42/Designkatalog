<script>
  // dateiregie/mission-metric-detail - Messwert im Einzelnen: Wert groß mit Einheit und Zustandsschildchen, Verlauf als
  // Säulen mit wählbarer Zeitspanne (Segment), daneben System, Sollbereich, kleinster, größter und mittlerer Wert der
  // Spanne als Begriffsliste. Breit stehen Verlauf und Angaben nebeneinander, schmal untereinander (Containerabfrage).
  import { Panel, Segmented, Badge, DescriptionList, Alert } from '@designkatalog/dateiregie';
  import Sparkbars from './Sparkbars.svelte';
  import { history, reading } from '../lib/control.svelte.js';
  import { statusOf, formatValue, rangeText, STATUS, SPANS } from '../data.js';

  /** @type {{ metric: import('../data.js').Metric, phone?: boolean }} */
  let { metric, phone = false } = $props();

  let span = $state('600');
  const now = $derived(reading(metric));
  const values = $derived(history(metric, Number(span), 60));
  const states = $derived(values.map((v) => statusOf(metric, v)));
  const f = (v) => `${formatValue(metric, v)} ${metric.unit}`;
  const mean = $derived(values.reduce((s, v) => s + v, 0) / values.length);
  const outside = $derived(states.filter((s) => s !== 'ok').length);
  const spanLabel = $derived(SPANS.find((s) => s.value === span)?.label ?? '');
  const items = $derived([
    { term: 'System', value: metric.system },
    { term: 'Soll', value: rangeText(metric) },
    { term: 'Kleinster', value: f(Math.min(...values)), kind: 'zahl' },
    { term: 'Größter', value: f(Math.max(...values)), kind: 'zahl' },
    { term: 'Mittel', value: f(Math.round(mean * 10 ** metric.digits) / 10 ** metric.digits), kind: 'zahl' },
    { term: 'Messbereich', value: `${metric.min.toLocaleString('de-DE')} bis ${metric.max.toLocaleString('de-DE')} ${metric.unit}` },
  ]);
</script>

<div data-el="dateiregie/mission-metric-detail" class="min-w-0">
  <Panel title={metric.label} icon={metric.icon}>
    {#snippet head()}
      <Segmented options={SPANS} bind:value={span} label="Zeitspanne des Verlaufs" size={phone ? 'md' : 'sm'} />
    {/snippet}
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div class="grid gap-1">
        <p class="flex items-baseline gap-2 whitespace-nowrap">
          <b class={['dr-zahl text-[2.25rem] leading-none font-semibold', now.status === 'warn' && 'text-dr-warn', now.status === 'crit' && 'text-dr-gefahr']}>{now.text}</b>
          <span class="dr-zahl text-dr-gross text-dr-text-2">{metric.unit}</span>
        </p>
        <p class="dr-klein">{metric.note}</p>
      </div>
      <Badge tone={STATUS[now.status].tone} icon={now.status === 'ok' ? 'circle-check' : 'triangle-exclamation'}>{STATUS[now.status].label}</Badge>
    </div>
    <div class="grid gap-4 @min-[40rem]/tafel:grid-cols-[minmax(0,1fr)_17rem]">
      <div class="grid content-start gap-2">
        <Sparkbars {values} {states} height="lg" label="Verlauf {metric.label}, letzte {spanLabel}" />
        <p class="flex justify-between text-dr-marke text-dr-text-3"><span>vor {spanLabel}</span><span>jetzt</span></p>
      </div>
      <DescriptionList {items} />
    </div>
    {#if outside}
      <Alert tone="warn" icon="triangle-exclamation">In dieser Spanne lagen {outside} von {values.length} Messpunkten außerhalb des Solls.</Alert>
    {:else}
      <Alert tone="gut">In dieser Spanne lagen alle Messpunkte im Soll.</Alert>
    {/if}
  </Panel>
</div>
