<script>
  // mirage/stretched-link - Link, dessen Klickfläche die ganze umgebende Karte füllt (after:absolute inset-0).
  // Die Karte braucht relative. Der Fokusring liegt auf der gestreckten Fläche in der Rundung der Karte.
  /** @type {{ href: string, radius?: 'lg' | 'xl' | '2xl', class?: string, children: import('svelte').Snippet }} */
  let { href, radius = '2xl', class: className = '', children } = $props();

  const radii = { lg: 'after:rounded-lg', xl: 'after:rounded-xl', '2xl': 'after:rounded-2xl' };
</script>

<a
  {href}
  data-el="mirage/stretched-link"
  class={[
    'after:absolute after:inset-0 after:z-10 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-blue-500/60',
    radii[radius],
    className,
  ]}
>
  {@render children()}
</a>
