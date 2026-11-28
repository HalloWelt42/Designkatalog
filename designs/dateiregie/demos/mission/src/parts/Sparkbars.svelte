<script>
  // dateiregie/mission-trend - Säulen eines Verlaufs (Teil der Telemetrie-Kachel und des Messwerts im Einzelnen): je Stützstelle eine Säule,
  // Höhe im Messbereich des Verlaufs, Werte außerhalb des Solls in Warn- oder Gefahrfarbe, sonst Akzent.
  // Reines SVG mit Marken als Farben, damit Hell und Dunkel stimmen.
  /** @type {{ values: number[], states: string[], label: string, height?: 'sm' | 'lg' }} */
  let { values, states, label, height = 'sm' } = $props();

  const lo = $derived(Math.min(...values));
  const hi = $derived(Math.max(...values));
  const span = $derived(hi - lo || 1);
  const H = 40;
  const fill = { ok: 'var(--dr-akzent)', warn: 'var(--dr-warn)', crit: 'var(--dr-gefahr)' };
</script>

<svg
  data-el="dateiregie/mission-trend"
  viewBox="0 0 {values.length * 4} {H}"
  preserveAspectRatio="none"
  role="img"
  aria-label={label}
  class={['block w-full', height === 'lg' ? 'h-40' : 'h-10']}
>
  {#each values as v, i (i)}
    {@const h = 4 + ((v - lo) / span) * (H - 4)}
    <rect x={i * 4 + 0.5} y={H - h} width="3" height={h} rx="0.6" fill={fill[states[i]] ?? fill.ok} opacity={i === values.length - 1 ? 1 : 0.75} />
  {/each}
</svg>
