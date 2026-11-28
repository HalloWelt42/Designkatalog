<script>
  // kiste/mission-trend - Verlauf eines Messwerts als Säulen: je Messpunkt eine Säule in Tinte, Werte jenseits der
  // Warngrenze in Messing, jenseits der Gefahrgrenze in Ochsenblut. Die Höhe ist fest (klein in der Fläche, groß im
  // Einzelwert), die Breite folgt dem Behälter. onInk hellt die Säulen für eine Tintenfläche (gewählt) auf. Für Vorleser steht kleinster und größter Wert als Satz dabei.
  import { statusOf, formatValue } from '../data.js';

  /** @type {{ metric: any, values: number[], large?: boolean, onInk?: boolean }} */
  let { metric, values, large = false, onInk = false } = $props();

  const low = $derived(Math.min(...values));
  const high = $derived(Math.max(...values));
  // etwas Luft über und unter dem Verlauf, damit kleine Schwankungen sichtbar bleiben
  const span = $derived(Math.max(high - low, Math.abs(high) * 0.002, 0.01));
  const floor = $derived(low - span * 0.3);
  const top = $derived(high + span * 0.15);
  const TONE = $derived({ gut: onInk ? 'fill-ki-auf-tinte' : 'fill-ki-tinte-weich', warn: 'fill-ki-messing', gefahr: onInk ? 'fill-ki-ochsenblut-weich' : 'fill-ki-gefahr' });
  const H = 40;
</script>

<figure data-el="kiste/mission-trend" class="m-0 grid gap-1">
  <svg viewBox="0 0 {values.length * 4} {H}" preserveAspectRatio="none" class={['block w-full', large ? 'h-24' : 'h-10']} role="img" aria-label="{metric.label} in den letzten zwei Minuten: {formatValue(metric, low)} bis {formatValue(metric, high)} {metric.unit}">
    {#each values as v, i (i)}
      {@const h = Math.max(2, ((v - floor) / (top - floor)) * H)}
      <rect x={i * 4 + 0.5} y={H - h} width="3" height={h} rx="0.5" class={TONE[statusOf(metric, v)]} />
    {/each}
  </svg>
  <figcaption class={['flex justify-between gap-2 font-ki-code text-ki-winzig', onInk ? 'text-ki-auf-tinte' : 'text-ki-tinte-leise']}>
    <span class="whitespace-nowrap">vor 2 Min.</span><span class="whitespace-nowrap">jetzt</span>
  </figcaption>
</figure>
