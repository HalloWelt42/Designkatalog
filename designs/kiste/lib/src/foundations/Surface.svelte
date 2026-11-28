<script>
  // kiste/surface - Fläche der Vorlage in den Papierstufen (1.2, 1.5): papier, karte (Papier weich mit ruhendem
  // Schatten), tief, gehoben (Schatten Karte), schwebend (Schatten tief) und nacht (Scanner, Betrachter).
  // Rand immer 1 px --ki-papier-linie (Form, nie Hervorhebung). Keine Breite und kein Innenrand: die bestimmt der Aufrufer.
  import { SURFACE } from './classes.js';

  /**
   * @type {{ recipe?: 'papier' | 'karte' | 'tief' | 'gehoben' | 'schwebend' | 'nacht', as?: string, class?: string,
   *   children?: import('svelte').Snippet, [key: string]: any }}
   */
  let { recipe = 'karte', as = 'div', class: className = '', children, ...rest } = $props();
</script>

<svelte:element this={as} data-el="kiste/surface" class={[SURFACE[recipe], className]} {...rest}>
  {@render children?.()}
</svelte:element>
