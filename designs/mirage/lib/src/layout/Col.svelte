<script>
  // mirage/grid-col - Spalte im Raster: Breite (span) und Beginn (start) je Umbruchpunkt.
  import { COL_SPAN, COL_START } from './classes.js';
  import { responsive } from './responsive.js';

  /** @type {{ span?: number | Record<string, number>, start?: number | Record<string, number>, as?: string, class?: string, children: import('svelte').Snippet }} */
  let { span = 12, start, as = 'div', class: className = '', children } = $props();

  const classes = $derived(['min-w-0', ...responsive(span, COL_SPAN), ...responsive(start, COL_START), className]);
</script>

<svelte:element this={as} data-el="mirage/grid-col" class={classes}>
  {@render children()}
</svelte:element>
