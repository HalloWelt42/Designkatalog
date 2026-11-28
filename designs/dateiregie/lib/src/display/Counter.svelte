<script>
  // dateiregie/counter - Zahl in Chakra Petch mit festen Ziffernbreiten (.zahl): Anzahl im Segment ("Alle 7"),
  // in der Endungskachel, hinter Knöpfen. Zahlen erscheinen mit deutschem Tausenderpunkt und brechen nie um.
  // Ton erbt die Umgebung, leise (--dr-text-3), stark oder akzent.
  import { COUNTER_BASE, COUNTER_TONES } from './classes.js';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';

  /** @type {{ value: number | string, tone?: 'inherit' | 'leise' | 'stark' | 'akzent', label?: string, class?: string }} */
  let { value, tone = 'inherit', label, class: className = '' } = $props();

  const text = $derived(typeof value === 'number' ? value.toLocaleString('de-DE') : value);
</script>

<span data-el="dateiregie/counter" title={label} class={[COUNTER_BASE, COUNTER_TONES[tone], className]}>
  {text}{#if label}<span class={VISUALLY_HIDDEN}> {label}</span>{/if}
</span>
