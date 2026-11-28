<script>
  // atelier/grid - Raster mit minmax(0, 1fr). Spaltenzahl fest, je Feldbreite (Containerabfrage) oder als
  // Mindestbreite (so viele Spalten wie passen). Die Wurzel ist der Container, das Raster liegt darin.
  // Einträge einer Reihe werden gleich hoch (items-stretch). Lücken aus den festen Lücken der Werkbank (px).
  // Für das Raster in ganzen Teilen (nie 3 + 1) gibt es Raster.
  import { GRID_COLS, GRID_MIN, GAP, GAP_X, GAP_Y } from './classes.js';
  import { responsive } from './responsive.js';

  /**
   * @type {{
   *   cols?: number | Record<string, number>, min?: 8 | 12 | 16 | 20,
   *   gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12, gapX?: number, gapY?: number,
   *   as?: string, class?: string, children: import('svelte').Snippet
   * }}
   */
  let { cols = 2, min, gap = 8, gapX, gapY, as = 'div', class: className = '', children } = $props();
</script>

<div data-el="atelier/grid" class="@container min-w-0">
  <svelte:element
    this={as}
    class={[
      'grid items-stretch',
      min ? GRID_MIN[min] : responsive(cols, GRID_COLS),
      GAP[gap],
      gapX !== undefined && GAP_X[gapX],
      gapY !== undefined && GAP_Y[gapY],
      className,
    ]}
  >
    {@render children()}
  </svelte:element>
</div>
