<script>
  // strukturblick/focus-ring - Fokusring der Bibliothek (Vorgabe 1.18) an einem beliebigen Element:
  // outside für Knöpfe und Karten, inside für Teile in Schienen und Zellen, field für Feldrahmen (focus-within).
  import { FOCUS_RING, FOCUS_RING_INSET, FOCUS_RING_FIELD } from './classes.js';

  /** @type {{ variant?: 'outside' | 'inside' | 'field', as?: string, class?: string, children: import('svelte').Snippet, [key: string]: any }} */
  let { variant = 'outside', as = 'button', class: className = '', children, ...rest } = $props();

  const rings = { outside: FOCUS_RING, inside: FOCUS_RING_INSET, field: FOCUS_RING_FIELD };
</script>

<svelte:element
  this={as}
  data-el="strukturblick/focus-ring"
  type={as === 'button' ? 'button' : undefined}
  class={[rings[variant], className]}
  {...rest}
>
  {@render children()}
</svelte:element>
