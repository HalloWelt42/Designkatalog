<script>
  // strukturblick/mission-telemetry-tile - Kachel eines Messwerts: Wert groß in Mono mit Einheit (Zustandsfarbe bei
  // Warnung und Störung), Name, Zustandsmarke, Verlauf der letzten zwei Minuten als Säulen und Lage im Messbereich.
  // Die ganze Kachel führt zur Telemetrie dieses Messwerts.
  import { StatTile, Badge, ColumnBars, Meter } from '@designkatalog/strukturblick';
  import { history } from '../lib/control.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { levelLabel } from '../data.js';

  /** @type {{ metric: ReturnType<typeof import('../lib/control.svelte.js').reading>, selected?: boolean }} */
  let { metric, selected = false } = $props();

  const tones = { ok: undefined, warn: 'warn', crit: 'error' };
  const badge = { ok: 'good', warn: 'warn', crit: 'error' };
  const spark = $derived.by(() => {
    const values = history(metric, 120, 30);
    const lo = Math.min(...values);
    const hi = Math.max(...values);
    return values.map((v) => (hi === lo ? 1 : 0.15 + ((v - lo) / (hi - lo)) * 0.85));
  });
</script>

<a
  data-el="strukturblick/mission-telemetry-tile"
  href={href('telemetrie', metric.id)}
  aria-current={selected ? 'true' : undefined}
  class={['flex h-full flex-col text-sb-text-1 no-underline sb-fokus hover:[&>div]:bg-sb-panel-2', selected && 'outline-2 outline-offset-2 outline-sb-akzent-flaeche']}
>
  <StatTile value={metric.text} unit={metric.unit} label={metric.label} tone={tones[metric.status]} class="h-full">
    <div class="flex flex-col gap-2">
      <ColumnBars values={spark} size="sm" label="Verlauf {metric.label}, zwei Minuten" />
      <div class="flex items-center gap-2">
        <Meter value={metric.current - metric.min} max={metric.max - metric.min} size="xs" tone={badge[metric.status] === 'good' ? 'accent' : badge[metric.status]} label="Lage im Messbereich" class="min-w-0 flex-1" />
        <Badge tone={badge[metric.status]} font="sans">{metric.status === 'ok' ? 'im Soll' : levelLabel[metric.status]}</Badge>
      </div>
    </div>
  </StatTile>
</a>
