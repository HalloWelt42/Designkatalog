<script>
  // strukturblick/visually-hidden - Text nur für Vorleser, etwa die Beschriftung eines Symbolknopfs.
  import { VISUALLY_HIDDEN } from './classes.js';

  /** @type {{ as?: string, children: import('svelte').Snippet }} */
  let { as = 'span', children } = $props();
</script>

<svelte:element this={as} data-el="strukturblick/visually-hidden" class={VISUALLY_HIDDEN}>{@render children()}</svelte:element>
