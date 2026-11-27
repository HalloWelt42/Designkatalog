<script>
  // mirage/grid - Raster mit bis zu 12 Spalten (minmax(0, 1fr)), Spaltenzahl und Abstand je Umbruchpunkt.
  import { GRID_COLS, GAP, GAP_X, GAP_Y } from './classes.js';
  import { responsive } from './responsive.js';

  /**
   * @type {{
   *   cols?: number | Record<string, number>,
   *   gap?: number | Record<string, number>,
   *   gapX?: number | Record<string, number>,
   *   gapY?: number | Record<string, number>,
   *   as?: string, class?: string, children: import('svelte').Snippet
   * }}
   */
  let { cols = 12, gap = 6, gapX, gapY, as = 'div', class: className = '', children } = $props();

  const wrap = (table) => ({ base: table });
  const classes = $derived([
    'grid',
    ...responsive(cols, GRID_COLS),
    ...responsive(gap, wrap(GAP)),
    ...responsive(gapX, wrap(GAP_X)),
    ...responsive(gapY, wrap(GAP_Y)),
    className,
  ]);
</script>

<svelte:element this={as} data-el="mirage/grid" class={classes}>
  {@render children()}
</svelte:element>
