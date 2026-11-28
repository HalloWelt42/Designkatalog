<script>
  // atelier/raster - Raster in ganzen Teilen: zwei, drei oder vier gleich breite Spalten mit 8 px Lücke.
  // Würde eine Spalte schmaler als ihre Mindestbreite (Viertel 6rem, Drittel 8rem, Hälfte 10rem, mal --at-faktor),
  // springt das Raster auf die nächste ganze Teilung (vier, zwei, eine; drei, eine; zwei, eine), nie 3 + 1.
  // Rechnet allein aus der eigenen Breite, nicht aus dem Fenster (Lehre 8).
  import { RASTER } from './classes.js';

  /** @type {{ teile?: 1 | 2 | 3 | 4, as?: string, class?: string, children: import('svelte').Snippet, [key: string]: any }} */
  let { teile = 2, as = 'div', class: className = '', children, ...rest } = $props();
</script>

<svelte:element this={as} data-el="atelier/raster" class={[RASTER[teile], className]} {...rest}>
  {@render children()}
</svelte:element>
