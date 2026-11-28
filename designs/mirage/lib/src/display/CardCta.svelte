<script>
  // mirage/card-cta - Aufrufbox am Seitenende (C17): gray-100 (dunkel mirage), p-10, zentriert, Text max. 42rem,
  // Knopfgruppe ab sm nebeneinander. mirage/card-cta-sky - Fassung der Präsentation mit hellem Blau-Cyan-Verlauf.
  /**
   * @type {{
   *   variant?: 'muted' | 'sky',
   *   title: string,
   *   actions?: import('svelte').Snippet,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { variant = 'muted', title, actions, class: className = '', children } = $props();
</script>

<div
  data-el={variant === 'sky' ? 'mirage/card-cta-sky' : 'mirage/card-cta'}
  class={['h-full',
    'rounded-2xl text-center',
    variant === 'sky' ? 'bg-gradient-to-br from-blue-50 to-cyan-50 p-8 sm:p-12 dark:from-gray-800 dark:to-gray-900' : 'bg-gray-100 p-10 dark:bg-mirage',
    className,
  ]}
>
  <h2 class="text-2xl font-semibold md:text-3xl">{title}</h2>
  {#if children}<p class="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-400">{@render children()}</p>{/if}
  {#if actions}
    <div class="mt-6 flex w-full flex-col items-center justify-center gap-4 sm:flex-row">{@render actions()}</div>
  {/if}
</div>
