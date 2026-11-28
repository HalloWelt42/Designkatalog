<script>
  // atelier/truncate - Text in einer Zeile kürzen (1.8: Reiter, Ebenenname, Beschriftung der Regler, Dokumentreiter).
  // from="start" kürzt vorn: bei Pfaden bleibt das Ende sichtbar. from="wrap" kürzt nie, sondern bricht Namen und
  // Pfade an beliebiger Stelle um. Beim Kürzen steht der volle Text im title.
  import { TRUNCATE, TRUNCATE_START, WRAP_ANYWHERE } from './classes.js';
  import { CODE } from '../foundations/classes.js';

  /** @type {{ text: string, from?: 'end' | 'start' | 'wrap', code?: boolean, as?: string, class?: string }} */
  let { text, from = 'end', code = false, as = 'span', class: className = '' } = $props();

  const styles = { end: TRUNCATE, start: TRUNCATE_START, wrap: WRAP_ANYWHERE };
</script>

<svelte:element
  this={as}
  data-el="atelier/truncate"
  title={from === 'wrap' ? undefined : text}
  class={['block', styles[from], code && CODE, className]}
>
  {#if from === 'start'}<bdi>{text}</bdi>{:else}{text}{/if}
</svelte:element>
