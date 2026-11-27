<script>
  // mirage/skip-link - Sprunglink zum Inhalt: unsichtbar, beim Tastaturfokus oben links als weiße Pille
  // (dunkel Mirage) mit Fokusring sichtbar.
  /** @type {{ href?: string, children: import('svelte').Snippet }} */
  let { href = '#inhalt', children } = $props();
</script>

<a
  {href}
  data-el="mirage/skip-link"
  class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-gray-900 focus:shadow-xl focus:ring-2 focus:ring-blue-500/60 focus:outline-none dark:focus:bg-mirage dark:focus:text-white"
>
  {@render children()}
</a>
