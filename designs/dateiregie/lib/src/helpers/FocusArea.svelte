<script>
  // dateiregie/focus - Fokus als Flächenwechsel an einem beliebigen Teil (Eintrag, Kachel, Karte, Feldrahmen).
  // Nie Ring, Rahmen, Schein oder Unterstrich: variant surface färbt den Grund weicher Akzent und die Schrift Akzent,
  // selected eine Stufe kräftiger (Teil liegt schon gewählt auf dem weichen Akzent), field gibt dem Feldrahmen
  // einen kräftigeren Grund und den Rand --dr-rand-stark.
  import { FOCUS, FOCUS_SELECTED, FOCUS_FIELD_WITHIN } from './classes.js';

  /** @type {{ variant?: 'surface' | 'selected' | 'field', as?: string, class?: string, children: import('svelte').Snippet, [key: string]: any }} */
  let { variant = 'surface', as = 'button', class: className = '', children, ...rest } = $props();

  const styles = { surface: FOCUS, selected: FOCUS_SELECTED, field: FOCUS_FIELD_WITHIN };
</script>

<svelte:element
  this={as}
  data-el="dateiregie/focus"
  type={as === 'button' ? 'button' : undefined}
  class={[styles[variant], className]}
  {...rest}
>
  {@render children()}
</svelte:element>
