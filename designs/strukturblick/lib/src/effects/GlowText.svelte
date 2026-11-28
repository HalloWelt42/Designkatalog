<script>
  // strukturblick/glow-text - Akzentschrift mit Schein, der stiltreue Ersatz für Verlaufsschrift:
  // Schrift in --sb-akzent, Lichthof 10 px mal --sb-leuchten (Mittelton schwach, Dunkel voll).
  /** @type {{ as?: string, class?: string, children: import('svelte').Snippet }} */
  let { as = 'span', class: className = '', children } = $props();
</script>

<svelte:element this={as} data-el="strukturblick/glow-text" class={['text-sb-akzent sb-schein-text', className]}>
  {@render children()}
</svelte:element>
