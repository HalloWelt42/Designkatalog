<script>
  // atelier/counter - Zahl in Chakra Petch mit festen Ziffernbreiten (.zahl): Anzahl hinter Knöpfen und Segmentteilen,
  // Werte in der Statuszeile. Deutsche Tausenderpunkte, nie umbrochen. Ton erbt, leise, stark oder akzent;
  // boxed stellt sie als Marke auf --at-flaeche-2 (Zähler der Postfächer).
  import { COUNTER_BASE, COUNTER_TONES, COUNTER_BOXED } from './classes.js';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';

  /**
   * @type {{ value: number | string, tone?: 'inherit' | 'leise' | 'stark' | 'akzent', boxed?: boolean, label?: string, class?: string }}
   */
  let { value, tone = 'inherit', boxed = false, label, class: className = '' } = $props();

  const text = $derived(typeof value === 'number' ? value.toLocaleString('de-DE') : value);
</script>

<span data-el="atelier/counter" title={label} class={[COUNTER_BASE, COUNTER_TONES[tone], boxed && COUNTER_BOXED, className]}>
  {text}{#if label}<span class={VISUALLY_HIDDEN}> {label}</span>{/if}
</span>
