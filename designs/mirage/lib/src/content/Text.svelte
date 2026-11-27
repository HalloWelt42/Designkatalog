<script>
  // mirage/text - Textrollen (Vorgabe 1.3): Fließtext, klein, Metadaten, betont, gedämpft, hervorgehoben
  // sowie Links in Prosa (indigo-700, Hover ohne Unterstrich) und in Karten (indigo-600).
  /**
   * @type {{
   *   variant?: 'body' | 'small' | 'meta' | 'strong' | 'muted' | 'mark' | 'link' | 'link-card',
   *   as?: string,
   *   href?: string,
   *   class?: string,
   *   children: import('svelte').Snippet
   * }}
   */
  let { variant = 'body', as, href, class: className = '', children } = $props();

  const focus = 'rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60';
  const variants = {
    body: 'text-gray-600 dark:text-zinc-400',
    small: 'text-sm leading-relaxed text-gray-600 dark:text-slate-400',
    meta: 'text-xs opacity-50',
    strong: 'font-medium text-gray-700 dark:text-zinc-300',
    muted: 'text-gray-500 dark:text-gray-400',
    mark: 'text-gray-900 dark:text-white',
    link: `font-medium text-indigo-700 underline transition duration-200 hover:text-indigo-600 hover:no-underline dark:text-indigo-300 ${focus}`,
    'link-card': `text-indigo-600 transition duration-200 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 ${focus}`,
  };
  const ids = {
    body: 'mirage/text',
    small: 'mirage/text-small',
    meta: 'mirage/text-meta',
    strong: 'mirage/text-strong',
    muted: 'mirage/text-muted',
    mark: 'mirage/text-mark',
    link: 'mirage/text-link',
    'link-card': 'mirage/text-link-card',
  };
  const defaults = { body: 'p', small: 'p', meta: 'span', strong: 'span', muted: 'span', mark: 'span', link: 'a', 'link-card': 'a' };

  const tag = $derived(as ?? defaults[variant]);
</script>

<svelte:element this={tag} href={tag === 'a' ? (href ?? '#') : undefined} data-el={ids[variant]} class={[variants[variant], className]}>
  {@render children()}
</svelte:element>
