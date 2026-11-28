<script>
  // strukturblick/counter - Zähler in Mono (.zahl): Anzahl hinter Knöpfen, Ordnern, Rezepten und Kartentiteln.
  // Zahlen erscheinen mit deutschem Tausenderpunkt und brechen nie um.
  import { COUNTER_BASE, COUNTER_TONES } from './classes.js';

  /** @type {{ value: number | string, tone?: 'muted' | 'strong' | 'accent', label?: string, class?: string }} */
  let { value, tone = 'muted', label, class: className = '' } = $props();

  const text = $derived(typeof value === 'number' ? value.toLocaleString('de-DE') : value);
</script>

<span data-el="strukturblick/counter" title={label} class={[COUNTER_BASE, COUNTER_TONES[tone], className]}>
  {text}{#if label}<span class="sb-nur-vorleser"> {label}</span>{/if}
</span>
