<script>
  // mirage/container - Seitenbreite der Vorlage: 64rem, ab xl 80rem, ab 2xl 90rem, Rand 1.25rem (ab lg 0.75rem).
  // narrow und prose für Text, full ohne Höchstbreite.
  /** @type {{ size?: 'default' | 'narrow' | 'prose' | 'full', as?: string, class?: string, children: import('svelte').Snippet }} */
  let { size = 'default', as = 'div', class: className = '', children } = $props();

  const sizes = {
    default: 'max-w-5xl px-5 lg:px-3 xl:max-w-7xl 2xl:max-w-360',
    narrow: 'max-w-3xl px-5',
    prose: 'max-w-2xl px-5',
    full: 'px-5 lg:px-8',
  };
  const ids = {
    default: 'mirage/container',
    narrow: 'mirage/container-narrow',
    prose: 'mirage/container-prose',
    full: 'mirage/container-full',
  };
</script>

<svelte:element this={as} data-el={ids[size]} class={['mx-auto w-full', sizes[size], className]}>
  {@render children()}
</svelte:element>
