<script>
  // strukturblick/lead - Einleitung (.galerie > p, Artikeltext des Lexikons): page im Nebentext mit Zeilenlänge 75ch,
  // article in der großen Lesegröße (--titel, Zeilenhöhe 1,55, 64ch). Lange Texte brechen sauber um.
  import { LEAD_SIZES } from './classes.js';

  /** @type {{ size?: 'page' | 'article', class?: string, children: import('svelte').Snippet }} */
  let { size = 'page', class: className = '', children } = $props();
</script>

<p data-el="strukturblick/lead" class={['m-0', LEAD_SIZES[size], size === 'page' ? 'max-w-[75ch]' : 'max-w-[64ch]', className]}>
  {@render children()}
</p>
