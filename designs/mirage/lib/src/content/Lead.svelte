<script>
  // mirage/lead - Einleitungsabsatz unter dem Seitentitel (Vorgabe 1.3).
  // home: Startseite 16 / 18 / 20 px, mittig, leading-relaxed. page: Unterseite 18 px. blog: 16 / 18 px mit Zeilenhöhe 1.625.
  /** @type {{ variant?: 'home' | 'page' | 'blog', class?: string, children: import('svelte').Snippet }} */
  let { variant = 'page', class: className = '', children } = $props();

  const variants = {
    home: 'mx-auto max-w-4xl text-center leading-relaxed text-gray-600 xs:text-lg 2xl:text-xl dark:text-zinc-400',
    page: 'mx-auto max-w-3xl text-lg text-gray-600 dark:text-zinc-400',
    blog: 'mx-auto max-w-2xl text-base/relaxed text-gray-600 sm:text-lg/relaxed dark:text-gray-400',
  };
  const ids = { home: 'mirage/lead-home', page: 'mirage/lead', blog: 'mirage/lead-blog' };
</script>

<p data-el={ids[variant]} class={['text-pretty', variants[variant], className]}>{@render children()}</p>
