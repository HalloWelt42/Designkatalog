<script>
  // kiste/display-heading - Schauüberschrift (Abschnitt 4): Titelschrift 400 mit Achsen, Stufe 1 56 px, 2 48, 3 40,
  // 4 34, Zeilenhöhe 1,05, gesperrt -0,02em, in --ki-tinte. brand setzt das Markenzeichen davor (fa-table-cells-large in
  // 0,9em). accent färbt ein Wort in --ki-messing-schrift (Ersatz der Verlaufsschrift). Bricht um, nie seitlich.
  import Icon from '../foundations/Icon.svelte';
  import { DISPLAY_BASE, DISPLAY_SIZES } from './classes.js';

  /**
   * @type {{ size?: 1 | 2 | 3 | 4, level?: 1 | 2, brand?: boolean, accent?: string, class?: string, children: import('svelte').Snippet }}
   */
  let { size = 1, level = 1, brand = false, accent, class: className = '', children } = $props();
</script>

<svelte:element this={`h${level}`} data-el="kiste/display-heading" class={['m-0', DISPLAY_BASE, DISPLAY_SIZES[size], className]}>
  {#if brand}<Icon name="table-cells-large" class="mr-[0.25em] text-[0.8em]" />{/if}{@render children()}{#if accent}{' '}<span class="text-ki-messing-schrift">{accent}</span>{/if}
</svelte:element>
