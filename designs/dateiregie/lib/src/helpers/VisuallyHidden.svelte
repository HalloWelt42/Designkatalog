<script>
  // dateiregie/visually-hidden - Text nur für Vorleser (.sr der Vorlage), etwa die Beschriftung eines Symbolknopfs.
  import { VISUALLY_HIDDEN } from './classes.js';

  /** @type {{ as?: string, children: import('svelte').Snippet }} */
  let { as = 'span', children } = $props();
</script>

<svelte:element this={as} data-el="dateiregie/visually-hidden" class={VISUALLY_HIDDEN}>{@render children()}</svelte:element>
