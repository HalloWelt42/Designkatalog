<script>
  // mirage/blockquote - Zitat im Stil der Prosa: linke Linie 4 px gray-200, kursiv, Gewicht 500;
  // dunkel Linie gray-700 und Schrift gray-300. Optional Quelle darunter.
  /** @type {{ cite?: string, class?: string, children: import('svelte').Snippet }} */
  let { cite = '', class: className = '', children } = $props();
</script>

<figure data-el="mirage/blockquote" class={['border-l-4 border-gray-200 ps-5 dark:border-gray-700', className]}>
  <blockquote class="font-medium text-pretty text-gray-900 italic dark:text-gray-300">
    {@render children()}
  </blockquote>
  {#if cite}
    <figcaption class="mt-3 text-sm text-gray-500 dark:text-gray-400">{cite}</figcaption>
  {/if}
</figure>
