<script>
  // mirage/visually-hidden - Text nur für Vorleseprogramme (sr-only), etwa als Beschriftung reiner Symboltasten.
  /** @type {{ as?: string, children: import('svelte').Snippet }} */
  let { as = 'span', children } = $props();
</script>

<svelte:element this={as} data-el="mirage/visually-hidden" class="sr-only">{@render children()}</svelte:element>
