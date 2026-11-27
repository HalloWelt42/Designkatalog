<script>
  // mirage/focus-ring - sichtbarer Tastaturfokus (focus-visible). default: ring-2 blue-500 60 %,
  // offset: mit 2 px Abstand wie Formularknöpfe, inset: nach innen für randlose Flächen.
  // Für eigene Bauteile die Klassen aus helpers/classes.js übernehmen.
  import { FOCUS_RING, FOCUS_RING_OFFSET, FOCUS_RING_INSET } from './classes.js';

  /**
   * @type {{
   *   variant?: 'default' | 'offset' | 'inset',
   *   as?: string,
   *   href?: string,
   *   type?: string,
   *   class?: string,
   *   children: import('svelte').Snippet
   * }}
   */
  let { variant = 'default', as = 'button', href, type, class: className = '', children } = $props();

  const rings = { default: FOCUS_RING, offset: FOCUS_RING_OFFSET, inset: FOCUS_RING_INSET };
  const ids = { default: 'mirage/focus-ring', offset: 'mirage/focus-ring-offset', inset: 'mirage/focus-ring-inset' };
</script>

<svelte:element
  this={as}
  {href}
  type={as === 'button' ? (type ?? 'button') : undefined}
  data-el={ids[variant]}
  class={[rings[variant], className]}
>
  {@render children()}
</svelte:element>
