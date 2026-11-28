<script>
  // strukturblick/stretched-link - Verweis, der die ganze umgebende Fläche klickbar macht (Befunde, Galeriekarten,
  // Zeilen). Die Fläche braucht relative; der Fokusring liegt am Verweis.
  import { STRETCHED_LINK, FOCUS_RING } from './classes.js';

  /** @type {{ href: string, class?: string, children: import('svelte').Snippet, [key: string]: any }} */
  let { href, class: className = '', children, ...rest } = $props();
</script>

<a data-el="strukturblick/stretched-link" {href} class={[STRETCHED_LINK, FOCUS_RING, 'text-inherit no-underline', className]} {...rest}>
  {@render children()}
</a>
