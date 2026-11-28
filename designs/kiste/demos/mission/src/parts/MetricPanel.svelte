<script>
  // kiste/mission-metric - Messwert als Fläche: Name als Mono-Beschriftung, Zustand als Marke, Wert groß in der
  // Titelschrift mit Einheit und Verlauf als Säulen. Klein (Liste) führt die ganze Fläche zum Einzelwert; groß
  // (Einzelwert) zeigt dazu die Lage im Messbereich als Balken, Sollbereich, System, kleinsten und größten Wert. Gewählt steht
  // die Fläche als Tintenfläche (Wahl, 1.13), Fokus als Messingfläche.
  import { Panel, Badge, Progress, Properties, Icon, FOCUS, FOCUS_ON_INK, SELECTED } from '@designkatalog/kiste';
  import { href } from '../lib/router.svelte.js';
  import { reading, history } from '../lib/control.svelte.js';
  import { formatValue, limitText } from '../data.js';
  import Trend from './Trend.svelte';

  /** @type {{ metric: any, large?: boolean, selected?: boolean }} */
  let { metric, large = false, selected = false } = $props();

  const r = $derived(reading(metric));
  const values = $derived(history(metric));
  const share = $derived(Math.round(((r.current - metric.min) / (metric.max - metric.min)) * 100));
  const WORD = { gut: 'im Soll', warn: 'Warnung', gefahr: 'Gefahr' };
  const BAR = { gut: 'tinte', warn: 'warn', gefahr: 'gefahr' };
</script>

{#snippet body()}
  <span class="flex flex-wrap items-center justify-between gap-2">
    <span class="inline-flex items-center gap-2 font-ki-code text-ki-winzig tracking-[0.14em] uppercase"><Icon name={metric.icon} />{metric.label}</span>
    <Badge tone={r.status}>{WORD[r.status]}</Badge>
  </span>
  <span class="flex flex-wrap items-baseline gap-x-2">
    <span class={['ki-titelschrift ki-zahl leading-none whitespace-nowrap', large ? 'text-ki-zahl' : 'text-ki-titel-2']}>{r.text}</span>
    <span class="whitespace-nowrap text-ki-klein">{metric.unit}</span>
  </span>
  <Trend {metric} {values} {large} onInk={selected && !large} />
  {#if large}
    <Progress value={share} tone={BAR[r.status]} label="Lage im Messbereich" detail="{formatValue(metric, metric.min)} bis {formatValue(metric, metric.max)} {metric.unit}" />
  {/if}
{/snippet}

<div data-el="kiste/mission-metric" class={["min-w-0", !large && "h-full"]}>
  {#if large}
    <Panel title="Einzelwert" class="h-full">
      <div class="grid gap-3">{@render body()}</div>
      <Properties
        label="Angaben zu {metric.label}"
        items={[
          { key: 'Soll', value: limitText(metric) },
          { key: 'System', value: metric.system },
          { key: 'Kleinster', value: `${formatValue(metric, Math.min(...values))} ${metric.unit}`, note: 'in den letzten zwei Minuten' },
          { key: 'Größter', value: `${formatValue(metric, Math.max(...values))} ${metric.unit}`, note: 'in den letzten zwei Minuten' },
        ]}
      />
    </Panel>
  {:else}
    <a
      href={href('telemetrie', metric.id)}
      aria-current={selected ? 'true' : undefined}
      class={[
        'ki-taste grid h-full gap-3 rounded-ki-2 border border-ki-papier-linie p-4 no-underline shadow-ki-hub',
        selected ? [SELECTED, FOCUS_ON_INK] : ['bg-ki-papier-weich text-ki-tinte hover:bg-ki-papier-tief', FOCUS, 'focus-visible:[&_*]:text-ki-auf-messing'],
      ]}
    >
      {@render body()}
    </a>
  {/if}
</div>
