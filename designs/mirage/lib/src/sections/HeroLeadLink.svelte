<script>
  // mirage/hero-lead-link - Link im Lead der Startseite (Vorgabe B8): kräftiger als der Lead, hebt sich beim
  // Überfahren um 2 px an (200 ms).
  /** @type {{ href: string, children: import('svelte').Snippet, [key: string]: unknown }} */
  let { href, children, ...rest } = $props();
</script>

<a
  {href}
  data-el="mirage/hero-lead-link"
  class="inline-block rounded-sm font-medium text-gray-900 transition duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:outline-none dark:text-white"
  {...rest}
>
  {@render children()}
</a>
