<script>
  // Verlauf eines Messwerts als SVG-Linie in Pixelmaßen des Kastens (Schrift bleibt scharf): Gitter mit
  // Achsenwerten, Warnbereich getönt, Grenzwert gestrichelt, Fläche unter der Linie im Verlauf, aktueller
  // Wert als leuchtender Punkt. Zeiger über der Fläche zeigt Zeit und Wert der nächsten Stützstelle.
  import { history } from '../lib/mission.svelte.js';
  import { theme } from '../lib/theme.svelte.js';
  import { formatValue, formatMet } from '../data.js';

  /** @type {{ reading: NonNullable<ReturnType<typeof import('../lib/mission.svelte.js').missionState.reading>>, span?: number }} */
  let { reading, span = 300 } = $props();

  let width = $state(0);
  let height = $state(0);
  let hover = $state(/** @type {number | null} */ (null));

  const pad = { top: 14, right: 14, bottom: 26, left: 56 };
  const samples = $derived(history(reading, span, 240));
  const limits = $derived([reading.warn?.above, reading.warn?.below].filter((v) => v !== undefined));

  const domain = $derived.by(() => {
    const values = samples.map((s) => s.v);
    // Grenzwert einbeziehen, wenn er nahe liegt (sonst würde die Linie flach)
    const near = limits.filter((l) => Math.abs(l - values[values.length - 1]) < (Math.max(...values) - Math.min(...values)) * 3 + 1e-9);
    const lo = Math.min(...values, ...near);
    const hi = Math.max(...values, ...near);
    const margin = (hi - lo) * 0.15 || Math.abs(hi) * 0.01 || 1;
    return { lo: lo - margin, hi: hi + margin };
  });

  const innerW = $derived(Math.max(1, width - pad.left - pad.right));
  const innerH = $derived(Math.max(1, height - pad.top - pad.bottom));
  const x = (i) => pad.left + (i / Math.max(1, samples.length - 1)) * innerW;
  const y = (v) => pad.top + (1 - (v - domain.lo) / (domain.hi - domain.lo)) * innerH;

  const line = $derived(samples.map((s, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(s.v).toFixed(1)}`).join(' '));
  const area = $derived(`${line} L${x(samples.length - 1).toFixed(1)} ${pad.top + innerH} L${pad.left} ${pad.top + innerH} Z`);
  const ticks = $derived(Array.from({ length: 5 }, (_, i) => domain.lo + ((domain.hi - domain.lo) * i) / 4));
  // Zeitmarken in runden Schritten (15 s, 1 min, 3 min), sonst Viertel des Zeitraums
  const STEPS = { 60: 15, 300: 60, 900: 180 };
  const timeTicks = $derived.by(() => {
    const step = STEPS[span] ?? span / 4;
    return Array.from({ length: Math.round(span / step) + 1 }, (_, i) => ({ share: (i * step) / span, ago: Math.round(span - i * step) }));
  });
  const agoText = (secs) => (secs === 0 ? 'jetzt' : secs >= 60 ? `-${Math.round(secs / 60)} min` : `-${secs} s`);

  const last = $derived(samples[samples.length - 1]);
  const color = $derived(theme.dark ? '#00d3f2' : '#7f22fe');

  /** @param {PointerEvent} event */
  function onpointermove(event) {
    const rect = /** @type {SVGElement} */ (event.currentTarget).getBoundingClientRect();
    const share = (event.clientX - rect.left - pad.left) / innerW;
    hover = share < 0 || share > 1 ? null : Math.round(share * (samples.length - 1));
  }
  const hovered = $derived(hover === null ? null : samples[hover]);
  const uid = $props.id();
</script>

<div data-el="mirage/mission-history-chart" class="relative h-60 w-full sm:h-72 lg:h-80" bind:clientWidth={width} bind:clientHeight={height}>
  {#if width && height}
    <svg
      {width}
      {height}
      viewBox="0 0 {width} {height}"
      class="block touch-pan-y"
      role="img"
      aria-label="Verlauf {reading.label} der letzten {agoText(span).slice(1)}, aktuell {formatValue(reading, reading.current)} {reading.unit}"
      {onpointermove}
      onpointerleave={() => (hover = null)}
    >
      <defs>
        <linearGradient id="{uid}-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color={color} stop-opacity="0.28" />
          <stop offset="100%" stop-color={color} stop-opacity="0" />
        </linearGradient>
        <filter id="{uid}-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5" /></filter>
        <clipPath id="{uid}-clip"><rect x={pad.left} y={pad.top} width={innerW} height={innerH} /></clipPath>
      </defs>

      <!-- Warnbereich -->
      <g clip-path="url(#{uid}-clip)">
        {#if reading.warn?.above !== undefined}
          <rect x={pad.left} y={pad.top - 1} width={innerW} height={Math.max(0, y(reading.warn.above) - pad.top + 1)} class="fill-amber-400/12 dark:fill-amber-400/8" />
        {/if}
        {#if reading.warn?.below !== undefined}
          <rect x={pad.left} y={y(reading.warn.below)} width={innerW} height={Math.max(0, pad.top + innerH - y(reading.warn.below))} class="fill-amber-400/12 dark:fill-amber-400/8" />
        {/if}
      </g>

      <!-- Gitter und Achsen -->
      {#each ticks as tick, i (i)}
        <line x1={pad.left} x2={pad.left + innerW} y1={y(tick)} y2={y(tick)} stroke-width="1" class="stroke-black/[0.07] dark:stroke-white/[0.07]" />
        <text x={pad.left - 10} y={y(tick) + 4} text-anchor="end" class="fill-gray-500 font-mono text-[11px] dark:fill-gray-400">{formatValue(reading, tick)}</text>
      {/each}
      {#each timeTicks as tick (tick.share)}
        <text x={pad.left + tick.share * innerW} y={height - 6} text-anchor={tick.share === 0 ? 'start' : tick.share === 1 ? 'end' : 'middle'} class="fill-gray-500 text-[11px] dark:fill-gray-400">{agoText(tick.ago)}</text>
      {/each}

      <!-- Grenzwerte -->
      <g clip-path="url(#{uid}-clip)">
        {#each limits as limit (limit)}
          <line x1={pad.left} x2={pad.left + innerW} y1={y(limit)} y2={y(limit)} stroke-width="1.5" stroke-dasharray="6 5" class="stroke-amber-500 dark:stroke-amber-400" />
        {/each}
        <path d={area} fill="url(#{uid}-fill)" />
        <path d={line} fill="none" stroke={color} stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
      </g>

      {#if last}
        <circle cx={x(samples.length - 1)} cy={y(last.v)} r="10" fill={color} opacity="0.5" filter="url(#{uid}-glow)" />
        <circle cx={x(samples.length - 1)} cy={y(last.v)} r="4" fill={color} class="stroke-white dark:stroke-mirage" stroke-width="2" />
      {/if}

      {#if hovered}
        <line x1={x(hover)} x2={x(hover)} y1={pad.top} y2={pad.top + innerH} stroke-width="1" class="stroke-gray-400 dark:stroke-white/30" />
        <circle cx={x(hover)} cy={y(hovered.v)} r="3.5" fill={color} />
      {/if}
    </svg>

    {#if hovered}
      <div
        class="pointer-events-none absolute top-2 rounded-lg bg-zinc-800 px-2.5 py-1.5 text-xs text-white shadow-lg ring-1 ring-black/5 dark:bg-cloud dark:ring-white/10"
        style:left="{Math.min(width - 150, Math.max(pad.left, x(hover) - 70))}px"
      >
        <span class="font-mono tabular-nums">{formatMet(hovered.t)}</span>
        <span class="ml-2 font-semibold tabular-nums">{formatValue(reading, hovered.v)} {reading.unit}</span>
      </div>
    {/if}
  {/if}
</div>
