<script>
  // mirage/reveal - Hülle, die ihren Inhalt beim Hereinrollen einmalig einblendet (Vorgabe 3.7).
  // Werte wie in der Vorlage: Versatz x/y in px, Größe, Drehung, Dauer und Verzögerung in s, Kurve als Name.
  // targets="children" blendet die direkten Kinder gestaffelt ein (motion.stagger).
  import { reveal } from './reveal.js';

  /**
   * @type {{
   *   as?: string,
   *   x?: number, y?: number, scale?: number, rotate?: number,
   *   fade?: boolean, duration?: number, delay?: number, stagger?: number,
   *   targets?: 'self' | 'children',
   *   ease?: import('./easing.js').EaseName,
   *   trigger?: 'view' | 'load',
   *   class?: string,
   *   children: import('svelte').Snippet,
   *   [key: string]: unknown
   * }}
   */
  let {
    as = 'div',
    x,
    y,
    scale,
    rotate,
    fade = true,
    duration = 0.7,
    delay = 0,
    stagger = 0,
    targets = 'self',
    ease = 'power2.out',
    trigger = 'view',
    class: className = '',
    children,
    ...rest
  } = $props();
</script>

<svelte:element
  this={as}
  data-el="mirage/reveal"
  class={className}
  use:reveal={{ x, y, scale, rotate, fade, duration, delay, stagger, targets, ease, trigger }}
  {...rest}
>
  {@render children()}
</svelte:element>
