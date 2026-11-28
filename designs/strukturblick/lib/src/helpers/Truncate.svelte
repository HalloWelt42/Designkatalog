<script>
  // strukturblick/truncate - Text in einer Zeile kürzen. from="start" kürzt vorn (Pfade: das Ende bleibt sichtbar).
  // Der volle Text steht im title, damit er beim Überfahren lesbar bleibt.
  import { TRUNCATE, TRUNCATE_START } from './classes.js';

  /** @type {{ text: string, from?: 'end' | 'start', mono?: boolean, as?: string, class?: string }} */
  let { text, from = 'end', mono = false, as = 'span', class: className = '' } = $props();
</script>

<svelte:element
  this={as}
  data-el="strukturblick/truncate"
  title={text}
  class={['block', from === 'start' ? TRUNCATE_START : TRUNCATE, mono && 'font-sb-mono', className]}
>
  {#if from === 'start'}<bdi>{text}</bdi>{:else}{text}{/if}
</svelte:element>
