<script>
  // mirage/card-checklist - großer Infokasten mit Häkchenzeilen (C18): gray-100 (dunkel #1a1a2e), p-12, H2 30 px,
  // Zeilen mit mint-Kachel 32 px (dunkel indigo-400). Variante prose: Fließtext statt Liste, p-8 md:p-12.
  import MediaObject from './MediaObject.svelte';

  /**
   * @type {{
   *   title: string,
   *   items?: Array<{ title: string, text?: string, icon?: string }>,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { title, items = [], class: className = '', children } = $props();
</script>

<div data-el="mirage/card-checklist" class={['h-full', 'rounded-2xl bg-gray-100 dark:bg-deep', items.length ? 'p-12' : 'p-8 md:p-12', className]}>
  <h2 class="text-3xl font-semibold">{title}</h2>
  {#if items.length}
    <div class="mt-8 space-y-5">
      {#each items as item (item.title)}
        <MediaObject icon={item.icon ?? 'check'} tile="mint" title={item.title}>{item.text}</MediaObject>
      {/each}
    </div>
  {/if}
  {#if children}<div class="mt-6 space-y-4 text-gray-600 dark:text-gray-400">{@render children()}</div>{/if}
</div>
