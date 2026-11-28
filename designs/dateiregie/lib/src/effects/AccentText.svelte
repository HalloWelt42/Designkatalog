<script>
  // dateiregie/accent-text - Akzentschrift statt Verlaufsschrift (Abschnitt 4, gradient-text: dem flachen Stil fremd).
  // Ersatz: Schrift in --dr-akzent mit Gewicht 700, ohne Verlauf, ohne Schein; erbt Größe und Zeilenhöhe, damit sie
  // ein Wort in einer Überschrift oder Einleitung hervorhebt. art nimmt statt des Akzents die Farbe einer Dateiart.
  /**
   * @type {{ art?: import('../foundations/arten.js').Art, as?: string, class?: string, children: import('svelte').Snippet }}
   */
  let { art, as = 'span', class: className = '', children } = $props();
</script>

<svelte:element this={as} data-el="dateiregie/accent-text" data-art={art} class={['font-bold', art ? 'text-(--dr-f)' : 'text-dr-akzent', className]}>
  {@render children()}
</svelte:element>
