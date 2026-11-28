<script>
  // mirage/home-bento - Kachelraster der Startseite (Vorgabe 5.1, Blöcke 4 und 5): dichte Kacheln mit 20 px
  // Abstand. Erste Reihe: Panel (panel) und Kachelspalte aus kleinen Kacheln (tiles, ab 448 px zweispaltig)
  // und einer breiten Kachel (wide). layout="split": ab lg Panel (höchstens 660 px) neben der Kachelspalte;
  // ab xl rückt die Kachelspalte unter das Panel, wenn beide nicht nebeneinander passen (große Schrift);
  // layout="stack": Panel volle Breite, Kacheln darunter ab lg in einer Reihe (kleine Kacheln ein Drittel).
  // Zweite Reihe: Schritte (steps, ab lg höchstens 448 / 512 px) neben einer Kachel (aside).
  // Jede Kachel bringt ihre eigene Einblendung mit.
  /**
   * @type {{
   *   layout?: 'split' | 'stack',
   *   panel: import('svelte').Snippet,
   *   tiles?: import('svelte').Snippet,
   *   wide?: import('svelte').Snippet,
   *   steps?: import('svelte').Snippet,
   *   aside?: import('svelte').Snippet,
   *   class?: string
   * }}
   */
  let { layout = 'split', panel, tiles, wide, steps, aside, class: className = '' } = $props();

  const split = $derived(layout === 'split');
</script>

<div data-el="mirage/home-bento" class={['flex flex-col', className]}>
  <div class={['flex flex-col gap-5', split && 'lg:flex-row xl:flex-wrap']}>
    <div class={['flex *:w-full', split && 'lg:max-w-165 xl:max-w-[min(41.25rem,100%)] xl:shrink-0']}>
      {@render panel()}
    </div>
    {#if tiles || wide}
      <div class={['flex flex-col gap-5', split ? 'lg:max-w-sm lg:grow xl:max-w-none' : 'lg:flex-row lg:items-stretch']}>
        {#if tiles}
          <div class={['grid grid-cols-1 items-stretch gap-5 xs:grid-cols-2', !split && 'lg:w-1/3 lg:grid-cols-1']}>
            {@render tiles()}
          </div>
        {/if}
        {#if wide}
          <div class={['flex *:w-full', !split && 'lg:flex-1']}>
            {@render wide()}
          </div>
        {/if}
      </div>
    {/if}
  </div>
  {#if steps || aside}
    <div class="mt-5 flex flex-col gap-5 lg:flex-row">
      {#if steps}
        <div class="flex w-full *:w-full lg:max-w-md xl:max-w-lg">{@render steps()}</div>
      {/if}
      {#if aside}
        <div class="flex grow *:w-full">{@render aside()}</div>
      {/if}
    </div>
  {/if}
</div>
