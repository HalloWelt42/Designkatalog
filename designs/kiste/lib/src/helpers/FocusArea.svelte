<script>
  // kiste/focus - Fokus als Fläche an einem beliebigen Teil (Zeile, Kachel, Karte, Feldrahmen). Nie Ring, Outline,
  // Schein oder farbiger Rand (1.13): surface färbt den Grund Messing und die Schrift --ki-auf-messing, ink nimmt auf
  // einer Tintenfläche --ki-tinte-weich, field gibt dem Feldrahmen den Grund --ki-messing-flaeche.
  import { FOCUS, FOCUS_ON_INK, FOCUS_FIELD_WITHIN } from './classes.js';

  /** @type {{ variant?: 'surface' | 'ink' | 'field', as?: string, class?: string, children: import('svelte').Snippet, [key: string]: any }} */
  let { variant = 'surface', as = 'button', class: className = '', children, ...rest } = $props();

  const styles = { surface: FOCUS, ink: FOCUS_ON_INK, field: FOCUS_FIELD_WITHIN };
</script>

<svelte:element this={as} data-el="kiste/focus" type={as === 'button' ? 'button' : undefined} class={[styles[variant], className]} {...rest}>
  {@render children()}
</svelte:element>
