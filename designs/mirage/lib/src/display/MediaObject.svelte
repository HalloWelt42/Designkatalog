<script>
  // mirage/media-object - Icon-Kachel links, Titel und Text rechts (Zeile aus C18, Häkchen-Kachel aus F1).
  // Kacheln: mint (hell #cbe7d8, dunkel indigo-400 mit schwarzem Icon), lime (hell #D4FD7D, dunkel #d68ffe),
  // white (weißer Kreis mit Ring wie C2), soft (gray-200, dunkel slate-800). Größen: sm 32 px, md 40 px, lg 48 px.
  import Icon from '../icons/Icon.svelte';

  /**
   * @type {{
   *   icon?: string,
   *   tile?: 'mint' | 'lime' | 'white' | 'soft',
   *   size?: 'sm' | 'md' | 'lg',
   *   title?: string,
   *   media?: import('svelte').Snippet,
   *   as?: string,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { icon = 'check', tile = 'mint', size = 'sm', title = '', media, as = 'div', class: className = '', children } = $props();

  const tiles = {
    mint: 'rounded-xl bg-mint-tile text-gray-800 dark:bg-indigo-400 dark:text-black',
    lime: 'rounded-xl bg-lime-glow text-gray-900 dark:bg-orchid dark:text-black',
    white: 'rounded-full bg-white text-black ring-1 ring-black/5 dark:bg-gray-900 dark:text-white dark:ring-white/10',
    soft: 'rounded-xl bg-gray-200 text-gray-700 dark:bg-slate-800 dark:text-slate-300',
  };
  const sizes = { sm: 'size-8 text-[1rem]', md: 'size-10 text-[1.125rem]', lg: 'size-12 text-[1.375rem]' };
  const titles = { sm: 'text-xl font-medium', md: 'text-lg font-medium', lg: 'text-lg font-semibold' };
</script>

<svelte:element this={as} data-el="mirage/media-object" class={['flex gap-3.5', className]}>
  {#if media}
    <div class="shrink-0">{@render media()}</div>
  {:else}
    <div class={['mt-0.5 grid shrink-0 place-items-center self-start', tiles[tile], sizes[size]]}><Icon name={icon} /></div>
  {/if}
  <div class="min-w-0">
    {#if title}<h3 class={titles[size]}>{title}</h3>{/if}
    {#if children}<div class={[title ? 'mt-1' : '', 'text-gray-600 dark:text-gray-400']}>{@render children()}</div>{/if}
  </div>
</svelte:element>
