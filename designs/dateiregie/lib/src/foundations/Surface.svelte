<script>
  // dateiregie/surface - Fläche der Vorlage: Tafel (fast weiß, 1 px Rand, Ecke 6 px, ruhiger Schatten), schwebend
  // (Meldung, Dialog), Leiste, Bereich oder Grund. Alles flach, ohne Verlauf und Lichtkante. Keine Breite;
  // die bestimmt der Aufrufer. Im Dunkel tragen Flächenstufen und Ränder die Tiefe, nicht Schatten.
  import { SURFACE } from './classes.js';

  /**
   * @type {{ recipe?: 'tafel' | 'schwebend' | 'leiste' | 'bereich' | 'grund', as?: string, class?: string,
   *   children?: import('svelte').Snippet, [key: string]: any }}
   */
  let { recipe = 'tafel', as = 'div', class: className = '', children, ...rest } = $props();
</script>

<svelte:element this={as} data-el="dateiregie/surface" class={[SURFACE[recipe], className]} {...rest}>
  {@render children?.()}
</svelte:element>
