<script>
  // Telemetrie-Kachel: Bezeichnung mit Symbol, Zustand als Pille, Wert mit Einheit (schwankt jede Sekunde),
  // Verlauf der letzten Minute als feine Linie, Balken zwischen Minimum und Maximum mit Marke am Grenzwert.
  // Warnung und kritisch färben Wert, Ring und Schein. Die Kachel führt zur Detailansicht.
  import { Icon } from '@designkatalog/mirage';
  import { history } from '../lib/mission.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { formatValue, formatBound, statusText, limitText } from '../data.js';
  import { PILL, DOT, BAR, TILE, VALUE, STROKE } from '../lib/status.js';

  /** @type {{ reading: ReturnType<typeof import('../lib/mission.svelte.js').missionState.reading> }} */
  let { reading } = $props();

  const W = 120;
  const H = 32;
  const span = $derived(reading.max - reading.min || 1);
  const percent = $derived(Math.max(0, Math.min(100, ((reading.current - reading.min) / span) * 100)));
  const limit = $derived(reading.warn?.above ?? reading.warn?.below);
  const limitPercent = $derived(limit === undefined ? null : ((limit - reading.min) / span) * 100);

  // Linie der letzten 60 Sekunden, auf ihren eigenen Wertebereich gestreckt
  const spark = $derived.by(() => {
    const samples = history(reading, 60, 60);
    const values = samples.map((s) => s.v);
    const lo = Math.min(...values);
    const hi = Math.max(...values);
    const range = hi - lo || 1;
    return samples
      .map((s, i) => `${((i / (samples.length - 1)) * W).toFixed(1)},${(H - 2 - ((s.v - lo) / range) * (H - 4)).toFixed(1)}`)
      .join(' ');
  });
</script>

<a
  data-el="mirage/mission-telemetry-tile"
  href={href('telemetrie', reading.id)}
  class={[
    'group relative flex flex-col rounded-2xl bg-gray-100 p-4 ring-1 transition duration-300 hover:bg-gray-200/70 sm:p-5 dark:bg-mirage dark:hover:bg-haiti',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70',
    TILE[reading.status],
  ]}
  aria-label="{reading.label}: {formatValue(reading, reading.current)} {reading.unit}, {statusText[reading.status]}. Verlauf öffnen"
>
  <div class="flex items-start justify-between gap-2">
    <p class="flex min-w-0 items-center gap-2 text-sm text-gray-600 dark:text-zinc-400">
      <Icon name={reading.icon} class="w-4 shrink-0 text-center text-[0.8rem] opacity-70" />
      <span class="truncate">{reading.label}</span>
    </p>
    <span class={['hidden shrink-0 items-center rounded-full px-2 py-0.5 text-[11px] font-medium sm:inline-flex', PILL[reading.status]]}>{statusText[reading.status]}</span>
    <span class={['mt-1.5 size-2 shrink-0 rounded-full sm:hidden', DOT[reading.status]]} aria-hidden="true"></span>
  </div>

  <p class={['mt-3 font-mono text-2xl font-semibold tracking-tight tabular-nums sm:text-[1.7rem]', VALUE[reading.status]]}>
    {formatValue(reading, reading.current)}<wbr /><span class="ml-1 font-sans text-sm font-medium text-gray-500 dark:text-gray-400">{reading.unit}</span>
  </p>

  <svg viewBox="0 0 {W} {H}" class="mt-2 h-8 w-full overflow-visible" preserveAspectRatio="none" aria-hidden="true">
    <polyline points={spark} fill="none" stroke-width="1.5" stroke-linejoin="round" vector-effect="non-scaling-stroke" class={['opacity-80', STROKE[reading.status]]} />
  </svg>

  <div class="mt-3">
    <div class="relative h-1.5 rounded-full bg-gray-200 dark:bg-gray-800">
      <div class={['absolute inset-y-0 left-0 rounded-full transition-[width] duration-700 motion-reduce:transition-none', BAR[reading.status]]} style:width="{percent}%"></div>
      {#if limitPercent !== null}
        <span class="absolute -top-1 h-3.5 w-0.5 rounded-full bg-gray-500 dark:bg-gray-300" style:left="{limitPercent}%" title={limitText(reading)}></span>
      {/if}
    </div>
    <div class="mt-1.5 flex justify-between font-mono text-[10px] text-gray-400 tabular-nums dark:text-gray-500">
      <span>{formatBound(reading.min)}</span>
      <span>{formatBound(reading.max)}</span>
    </div>
  </div>
</a>
