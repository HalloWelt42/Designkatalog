<script>
  // mirage/card-compare - Vergleichskarte positiv (C20): Verlauf emerald-50 zu weiß, Ring emerald-200, Titel smaragd,
  // Punkte mit Häkchen im Kreis. mirage/card-compare-neutral - grau mit Strichpunkten.
  // mirage/card-compare-code - Codevergleich: smaragdgrüne Fläche, Befehlszeilen mit Präfix, Codefeld.
  import Icon from '../icons/Icon.svelte';

  /**
   * @type {{
   *   variant?: 'positive' | 'neutral' | 'code',
   *   title: string,
   *   items?: string[],
   *   commands?: string[],
   *   code?: string,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { variant = 'positive', title, items = [], commands = [], code = '', class: className = '', children } = $props();

  const ids = { positive: 'mirage/card-compare', neutral: 'mirage/card-compare-neutral', code: 'mirage/card-compare-code' };
</script>

{#if variant === 'code'}
  <div data-el={ids.code} class={['h-full', 'rounded-2xl bg-emerald-50 p-6 ring-1 ring-emerald-200 dark:bg-emerald-950/20 dark:ring-emerald-800/50', className]}>
    <h3 class="text-lg font-semibold text-emerald-700 dark:text-emerald-400">{title}</h3>
    {#if children}<p class="mt-1 text-sm text-gray-600 dark:text-gray-400">{@render children()}</p>{/if}
    {#each commands as command (command)}
      <div class="mt-4 rounded-lg bg-white/80 px-4 py-3 font-mono text-sm dark:bg-black/30"><span class="text-emerald-600 select-none">$ </span>{command}</div>
    {/each}
    {#if code}
      <pre class="mt-4 overflow-x-auto rounded-lg bg-white/80 p-4 text-sm dark:bg-black/30"><code>{code}</code></pre>
    {/if}
  </div>
{:else}
  <div
    data-el={ids[variant]}
    class={['h-full',
      'rounded-2xl bg-gradient-to-br p-8 ring-1',
      variant === 'positive'
        ? 'from-emerald-50 to-white ring-emerald-200 dark:from-emerald-950/30 dark:to-gray-900 dark:ring-emerald-800/50'
        : 'from-gray-50 to-white ring-gray-200 dark:from-gray-900 dark:to-gray-950 dark:ring-gray-800',
      className,
    ]}
  >
    <h3 class={['text-xl font-semibold', variant === 'positive' ? 'text-emerald-700 dark:text-emerald-400' : 'text-gray-700 dark:text-gray-300']}>{title}</h3>
    {#if children}<p class="mt-2 text-sm text-gray-600 dark:text-gray-400">{@render children()}</p>{/if}
    <ul class="mt-6 space-y-3">
      {#each items as item (item)}
        <li class="flex gap-3 text-sm text-gray-700 dark:text-gray-300">
          <span
            class={[
              'mt-0.5 grid size-6 shrink-0 place-items-center rounded-full',
              variant === 'positive' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400' : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400',
            ]}
          >
            <Icon name={variant === 'positive' ? 'check' : 'minus'} class="text-[0.75rem]" />
          </span>
          <span class="pt-0.5">{item}</span>
        </li>
      {/each}
    </ul>
  </div>
{/if}
