<script>
  // kiste/grid - Raster mit minmax(0, 1fr). Entweder ein Raster der Vorgabe (pattern: kacheln, karten, zwei, drei,
  // detail, handy-kacheln) oder frei: Spaltenzahl fest oder je Feldbreite (Containerabfrage), oder Mindestbreite
  // (min, so viele Spalten wie passen). Die Wurzel ist der Container, das Raster liegt darin; es schaltet nach der
  // eigenen Breite, nie nach dem Fenster. Einträge einer Reihe werden gleich hoch; Karten darin nehmen h-full.
  // pattern detail: children ist der Hauptteil, side die Seitenspalte (280 px, unter 760 px Feldbreite darunter).
  import { GRID_COLS, GRID_MIN, PATTERNS, GAP, GAP_X, GAP_Y } from './classes.js';
  import { responsive } from './responsive.js';

  /**
   * @type {{
   *   pattern?: 'kacheln' | 'karten' | 'zwei' | 'drei' | 'detail' | 'handy-kacheln',
   *   cols?: number | Record<string, number>, min?: 10 | 12 | 13 | 16 | 20,
   *   gap?: number, gapX?: number, gapY?: number,
   *   as?: string, class?: string, children: import('svelte').Snippet, side?: import('svelte').Snippet
   * }}
   */
  let { pattern, cols = 2, min, gap, gapX, gapY, as = 'div', class: className = '', children, side } = $props();

  const free = $derived(['grid items-stretch', min ? GRID_MIN[min] : responsive(cols, GRID_COLS), GAP[gap ?? 3]]);
</script>

<div data-el="kiste/grid" class="@container min-w-0">
  <svelte:element
    this={as}
    class={[
      pattern ? PATTERNS[pattern] : free,
      pattern && gap !== undefined && GAP[gap],
      gapX !== undefined && GAP_X[gapX],
      gapY !== undefined && GAP_Y[gapY],
      className,
    ]}
  >
    {#if pattern === 'detail'}
      <div class="grid min-w-0 content-start gap-8 @container">{@render children()}</div>
      {#if side}<div class="grid min-w-0 content-start gap-4">{@render side()}</div>{/if}
    {:else}
      {@render children()}
    {/if}
  </svelte:element>
</div>
