<script>
  // dateiregie/raster - Raster in ganzen Teilen (Vorgabe C2): zwei, drei oder vier gleich breite Spalten.
  // Würde eine Spalte schmaler als ihre Mindestbreite (Viertel 72 px, Drittel 104 px, Hälfte 152 px), springt das
  // Raster auf die nächste ganze Teilung (vier, zwei, eine; drei, eine; zwei, eine), nie 3 + 1. Lücke 8 px.
  // Rechnet allein aus der eigenen Breite, nicht aus dem Fenster. Kinder mit dr-teil senken die Mindestbreite auf 6rem.
  import { RASTER } from './classes.js';

  /** @type {{ teile?: 1 | 2 | 3 | 4, as?: string, class?: string, children: import('svelte').Snippet, [key: string]: any }} */
  let { teile = 2, as = 'div', class: className = '', children, ...rest } = $props();
</script>

<svelte:element this={as} data-el="dateiregie/raster" class={[RASTER[teile], className]} {...rest}>
  {@render children()}
</svelte:element>
