<script>
  // kiste/truncate - Namen in einer Zeile kürzen (Zeilen, Navigation, Baum, Titel). from="start" kürzt vorn: bei
  // Pfaden bleibt das Ende sichtbar. from="wrap" kürzt nie, sondern bricht Werte an beliebiger Stelle um (0.2).
  // mono setzt die Mono-Schrift (Pfad, Code). Beim Kürzen steht der volle Text im title.
  import { TRUNCATE, TRUNCATE_START, WRAP_ANYWHERE } from './classes.js';
  import { MONO } from '../foundations/classes.js';

  /** @type {{ text: string, from?: 'end' | 'start' | 'wrap', mono?: boolean, as?: string, class?: string }} */
  let { text, from = 'end', mono = false, as = 'span', class: className = '' } = $props();

  const styles = { end: TRUNCATE, start: TRUNCATE_START, wrap: WRAP_ANYWHERE };
</script>

<svelte:element this={as} data-el="kiste/truncate" title={from === 'wrap' ? undefined : text} class={['block', styles[from], mono && MONO, className]}>
  {#if from === 'start'}<bdi>{text}</bdi>{:else}{text}{/if}
</svelte:element>
