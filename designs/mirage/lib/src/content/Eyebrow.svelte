<script>
  // mirage/eyebrow - Überzeilen der Vorlage (Vorgabe 1.3).
  // section: über H2 der Startseite, ohne Großbuchstaben. caps: Großbuchstaben salbeigrün/indigo (Abo).
  // muted: Logo-Reihe. aside: Seitenkasten. amber: Preis/Countdown. emerald: Erfolg/Preis.
  /**
   * @type {{
   *   variant?: 'section' | 'caps' | 'muted' | 'aside' | 'amber' | 'emerald',
   *   as?: string,
   *   class?: string,
   *   children: import('svelte').Snippet
   * }}
   */
  let { variant = 'section', as = 'p', class: className = '', children } = $props();

  const variants = {
    section: 'text-lg text-gray-600 lg:text-xl dark:text-zinc-400',
    caps: 'text-sm font-medium tracking-wider text-sage-deep uppercase dark:text-indigo-400',
    muted: 'text-sm font-medium tracking-wide text-gray-500 uppercase dark:text-zinc-500',
    aside: 'text-sm font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400',
    amber: 'text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400',
    emerald: 'text-xs font-bold tracking-wider text-emerald-600 uppercase dark:text-emerald-400',
  };
  const ids = {
    section: 'mirage/eyebrow',
    caps: 'mirage/eyebrow-caps',
    muted: 'mirage/eyebrow-muted',
    aside: 'mirage/eyebrow-aside',
    amber: 'mirage/eyebrow-amber',
    emerald: 'mirage/eyebrow-emerald',
  };
</script>

<svelte:element this={as} data-el={ids[variant]} class={[variants[variant], className]}>
  {@render children()}
</svelte:element>
