<script>
  // mirage/kbd - Tastenkappe: helle Fläche mit feinem Innenring und Schatten, dunkel Mirage-Fläche mit Weiß 10 %.
  /** @type {{ class?: string, children: import('svelte').Snippet }} */
  let { class: className = '', children } = $props();
</script>

<kbd
  data-el="mirage/kbd"
  class={[
    'inline-flex min-w-6 items-center justify-center rounded-md bg-gray-100 px-1.5 py-0.5 font-mono text-xs font-medium text-gray-700 shadow-xs ring-1 ring-gray-200 ring-inset dark:bg-mirage dark:text-slate-300 dark:ring-white/10',
    className,
  ]}>{@render children()}</kbd>
