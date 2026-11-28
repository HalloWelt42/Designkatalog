<script>
  // atelier/visually-hidden - Text nur für Vorleser (.at-vorleser der Vorgabe 4), etwa die Bedeutung eines Symbols.
  import { VISUALLY_HIDDEN } from './classes.js';

  /** @type {{ as?: string, children: import('svelte').Snippet }} */
  let { as = 'span', children } = $props();
</script>

<svelte:element this={as} data-el="atelier/visually-hidden" class={VISUALLY_HIDDEN}>{@render children()}</svelte:element>
