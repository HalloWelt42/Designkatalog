<script>
  // kiste/stretched-link - Verweis, der die ganze umgebende Fläche klickbar macht (Zeile, Karte, Kachel als <a>).
  // Die Fläche nimmt STRETCHED_SURFACE (relative); sie zeigt den Fokus des Verweises als Messingfläche, ohne Ring.
  import { STRETCHED_LINK } from './classes.js';

  /** @type {{ href: string, class?: string, children: import('svelte').Snippet, [key: string]: any }} */
  let { href, class: className = '', children, ...rest } = $props();
</script>

<a data-el="kiste/stretched-link" {href} class={[STRETCHED_LINK, 'text-inherit no-underline focus-visible:bg-transparent focus-visible:text-inherit', className]} {...rest}>
  {@render children()}
</a>
