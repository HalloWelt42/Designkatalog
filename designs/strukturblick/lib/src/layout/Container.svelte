<script>
  // strukturblick/container - Inhaltsbreite der Vorlage: Seite 1120 px (Verwaltung), Fläche 1180 px (Werkzeuge),
  // Galerie 1200 px, voll ohne Höchstbreite. Seitenrand 24 px, oben und unten bestimmt der Aufrufer.
  /** @type {{ size?: 'page' | 'tool' | 'gallery' | 'full', as?: string, class?: string, children: import('svelte').Snippet }} */
  let { size = 'page', as = 'div', class: className = '', children } = $props();

  const sizes = {
    page: 'max-w-[70rem]',
    tool: 'max-w-[73.75rem]',
    gallery: 'max-w-[75rem]',
    full: '',
  };
</script>

<svelte:element this={as} data-el="strukturblick/container" class={['mx-auto px-6', sizes[size], className]}>
  {@render children()}
</svelte:element>
