<script>
  // mirage/heading-* - Titelrollen der Vorlage (Vorgabe 1.3), je Rolle feste Klassen und Ebene.
  // Außenabstände setzt der Aufrufer (class), weil sie je Seite wechseln (mt-6, mt-8, mb-4 ...).
  /**
   * @type {{
   *   role?: 'hero' | 'page' | 'page-compact' | 'page-bold' | 'blog' | 'article' | 'docs' | 'error' | 'detail'
   *     | 'section' | 'section-sub' | 'promo' | 'card-lg' | 'card' | 'card-sm',
   *   level?: 1 | 2 | 3 | 4 | 5 | 6,
   *   id?: string,
   *   class?: string,
   *   children: import('svelte').Snippet
   * }}
   */
  let { role = 'section', level, id, class: className = '', children } = $props();

  const roles = {
    hero: { tag: 'h1', cls: 'text-xl font-bold text-gray-700 2xs:text-2xl xs:text-3xl lg:text-4xl 2xl:text-5xl dark:text-white' },
    page: { tag: 'h1', cls: 'text-4xl md:text-5xl lg:text-6xl' },
    'page-compact': { tag: 'h1', cls: 'text-4xl md:text-5xl' },
    'page-bold': { tag: 'h1', cls: 'text-4xl font-bold md:text-5xl lg:text-6xl' },
    blog: { tag: 'h1', cls: 'text-3xl font-bold sm:text-4xl' },
    article: { tag: 'h1', cls: 'text-3xl font-extrabold sm:text-4xl' },
    docs: { tag: 'h1', cls: 'text-4xl font-semibold' },
    error: { tag: 'h1', cls: 'text-4xl font-bold text-gray-900 dark:text-white' },
    detail: { tag: 'h1', cls: 'text-2xl font-bold sm:text-3xl' },
    section: { tag: 'h2', cls: 'text-2xl font-bold text-gray-800 lg:text-3xl dark:text-white' },
    'section-sub': { tag: 'h2', cls: 'text-2xl font-semibold md:text-3xl' },
    promo: { tag: 'h2', cls: 'text-2xl font-semibold tracking-tight text-gray-800 xs:text-3xl sm:text-4xl dark:text-white' },
    'card-lg': { tag: 'h3', cls: 'text-xl font-semibold text-gray-800 2xl:text-2xl dark:text-white' },
    card: { tag: 'h3', cls: 'text-lg font-semibold' },
    'card-sm': { tag: 'h3', cls: 'text-sm font-semibold text-gray-900 dark:text-white' },
  };
  const ids = {
    hero: 'mirage/heading-hero',
    page: 'mirage/heading-page',
    'page-compact': 'mirage/heading-page-compact',
    'page-bold': 'mirage/heading-page-bold',
    blog: 'mirage/heading-blog',
    article: 'mirage/heading-article',
    docs: 'mirage/heading-docs',
    error: 'mirage/heading-error',
    detail: 'mirage/heading-detail',
    section: 'mirage/heading-section',
    'section-sub': 'mirage/heading-section-sub',
    promo: 'mirage/heading-promo',
    'card-lg': 'mirage/heading-card-lg',
    card: 'mirage/heading-card',
    'card-sm': 'mirage/heading-card-sm',
  };
  const tags = { 1: 'h1', 2: 'h2', 3: 'h3', 4: 'h4', 5: 'h5', 6: 'h6' };

  const tag = $derived(level ? tags[level] : roles[role].tag);
</script>

<svelte:element this={tag} {id} data-el={ids[role]} class={['text-pretty', roles[role].cls, className]}>
  {@render children()}
</svelte:element>
