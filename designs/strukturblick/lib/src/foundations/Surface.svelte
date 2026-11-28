<script>
  // strukturblick/surface - Flächenrezept (Vorgabe A1): erhaben, bündig, schwebend, Mulde oder beschreibbare Mulde.
  // Jede Fläche der Oberfläche ist eines davon. Ecken immer 0, keine Breite (die bestimmt der Aufrufer).
  // Licht und Tiefe folgen den Reglern --sb-glanz und --sb-tiefe; mit der Klasse sb-regler wirken sie je Bereich.
  import { SURFACE } from './classes.js';

  /**
   * @type {{
   *   recipe?: 'raised' | 'flat' | 'flat-2' | 'floating' | 'well' | 'field',
   *   as?: string, class?: string, children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let { recipe = 'raised', as = 'div', class: className = '', children, ...rest } = $props();
</script>

<svelte:element this={as} data-el="strukturblick/surface" class={[SURFACE[recipe], className]} {...rest}>
  {@render children?.()}
</svelte:element>
