<script>
  // dateiregie/container - Inhaltsbreite: schmal 34rem (Willkommen, H2), Fenster 38rem und 60rem (G1),
  // Seite 71.25rem (Vorgabefenster 1140 px), voll ohne Höchstbreite. Seitenrand 16 px, oben und unten bestimmt der Aufrufer.
  /** @type {{ size?: 'narrow' | 'dialog' | 'wide' | 'page' | 'full', as?: string, class?: string, children: import('svelte').Snippet }} */
  let { size = 'page', as = 'div', class: className = '', children } = $props();

  const sizes = {
    narrow: 'max-w-[34rem]',
    dialog: 'max-w-[38rem]',
    wide: 'max-w-[60rem]',
    page: 'max-w-[71.25rem]',
    full: '',
  };
</script>

<svelte:element this={as} data-el="dateiregie/container" class={['mx-auto min-w-0 px-4', sizes[size], className]}>
  {@render children()}
</svelte:element>
