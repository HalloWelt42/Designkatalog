<script>
  // mirage/callout - Randnotiz in Prosa (H4, <aside>): Verlauf zur oberen linken Ecke violet-100 75 % (dunkel slate-900 30 %
  // zu indigo-900 35 %), feiner Ring, Radius 16 px. Titel als h4, darunter Absätze, Bilder oder Code.
  /** @type {{ title?: string, class?: string, children: import('svelte').Snippet }} */
  let { title = '', class: className = '', children } = $props();
</script>

<aside
  data-el="mirage/callout"
  class={[
    'relative z-0 mt-5 overflow-hidden rounded-2xl bg-linear-to-tl from-transparent to-violet-100/75 px-5 py-1 ring-1 ring-black/5 dark:from-slate-900/30 dark:to-indigo-900/35',
    className,
  ]}
>
  {#if title}<h4 class="mt-4 mb-2 font-semibold text-gray-800 dark:text-white">{title}</h4>{/if}
  <div class="mb-4 space-y-3 text-gray-600 dark:text-gray-400 [&>*:first-child]:mt-0">{@render children()}</div>
</aside>
