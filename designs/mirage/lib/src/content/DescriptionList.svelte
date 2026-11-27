<script>
  // mirage/description-list - Begriff und Wert.
  // tiles: Kachelraster wie im Infokasten der Erweiterung (zwei Spalten, Kachel gray-50, breite Kacheln über beide Spalten).
  // rows: Zeilen mit feiner Trennlinie, Begriff links gedämpft, Wert rechts.
  /**
   * @type {{
   *   variant?: 'tiles' | 'rows',
   *   items: Array<{ term: string, detail: string, href?: string, wide?: boolean }>,
   *   class?: string
   * }}
   */
  let { variant = 'tiles', items, class: className = '' } = $props();

  const link = 'rounded-sm text-indigo-600 transition duration-200 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 dark:text-indigo-400 dark:hover:text-indigo-300';
</script>

{#snippet value(item)}
  {#if item.href}<a href={item.href} class={link}>{item.detail}</a>{:else}{item.detail}{/if}
{/snippet}

{#if variant === 'rows'}
  <dl data-el="mirage/description-list-rows" class={['divide-y divide-gray-200 dark:divide-white/10', className]}>
    {#each items as item (item.term)}
      <div class="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-4">
        <dt class="text-sm font-medium text-gray-500 dark:text-gray-400">{item.term}</dt>
        <dd class="text-sm text-gray-900 dark:text-white">{@render value(item)}</dd>
      </div>
    {/each}
  </dl>
{:else}
  <dl data-el="mirage/description-list" class={['grid grid-cols-2 gap-3', className]}>
    {#each items as item (item.term)}
      <div class={['rounded-xl bg-gray-50 p-3 dark:bg-slate-700/30', item.wide ? 'col-span-2' : '']}>
        <dt class="text-xs font-medium text-gray-500">{item.term}</dt>
        <dd class="mt-1 text-sm font-medium break-words text-gray-900 dark:text-white">{@render value(item)}</dd>
      </div>
    {/each}
  </dl>
{/if}
