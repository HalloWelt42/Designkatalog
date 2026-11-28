<script>
  // kiste/visually-hidden - Text nur für Vorleser (Abschnitt 4: .ki-sr), etwa die Beschriftung eines Symbols.
  import { VISUALLY_HIDDEN } from './classes.js';

  /** @type {{ as?: string, children: import('svelte').Snippet }} */
  let { as = 'span', children } = $props();
</script>

<svelte:element this={as} data-el="kiste/visually-hidden" class={VISUALLY_HIDDEN}>{@render children()}</svelte:element>
