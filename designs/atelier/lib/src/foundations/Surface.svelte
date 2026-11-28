<script>
  // atelier/surface - Fläche der Werkbank (1.2, 1.7): Tafel, Leiste, Feld, Menü, Dialog, schwebende Tafel oder Grund.
  // Flach und kantig, Linien als 1 px Schatten. Keine Breite; die bestimmt der Aufrufer (Lehre 1).
  import { SURFACE } from './classes.js';

  /**
   * @type {{ recipe?: 'tafel' | 'leiste' | 'feld' | 'menue' | 'dialog' | 'schwebend' | 'grund', as?: string, class?: string,
   *   children?: import('svelte').Snippet, [key: string]: any }}
   */
  let { recipe = 'tafel', as = 'div', class: className = '', children, ...rest } = $props();
</script>

<svelte:element this={as} data-el="atelier/surface" class={[SURFACE[recipe], className]} {...rest}>
  {@render children?.()}
</svelte:element>
