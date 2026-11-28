<script>
  // atelier/focus - Fokus als Flächenwechsel an einem beliebigen Teil (Eintrag, Zeile, Kachel, Feldrahmen).
  // Nie Ring, Rahmen, Schein oder Unterstrich: variant surface färbt die Fläche --at-hover und die Schrift --at-text,
  // selected nimmt die tiefere Wahlfläche (Teil liegt schon gewählt auf --at-wahl), field gibt dem Feldrahmen
  // die Fläche --at-flaeche-2.
  import { FOCUS, FOCUS_SELECTED, FOCUS_FIELD_WITHIN } from './classes.js';

  /** @type {{ variant?: 'surface' | 'selected' | 'field', as?: string, class?: string, children: import('svelte').Snippet, [key: string]: any }} */
  let { variant = 'surface', as = 'button', class: className = '', children, ...rest } = $props();

  const styles = { surface: FOCUS, selected: FOCUS_SELECTED, field: FOCUS_FIELD_WITHIN };
</script>

<svelte:element
  this={as}
  data-el="atelier/focus"
  type={as === 'button' ? 'button' : undefined}
  class={[styles[variant], className]}
  {...rest}
>
  {@render children()}
</svelte:element>
