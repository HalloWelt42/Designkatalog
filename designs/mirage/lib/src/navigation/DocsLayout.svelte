<script>
  // mirage/docs-layout - Gerüst der Doku-Seite (5.2): Seitencontainer, links klebende Navigation 18rem
  // (66 px unter dem Fensterrand, eigene Bildlaufleiste), Mitte der Artikel, ab xl rechts die Meta-Spalte
  // 17rem (klebt top-20). Unter lg ersetzt das aufklappende Doku-Menü die linke Spalte, unter xl steht
  // die Meta-Spalte unter dem Artikel.
  import DocsMobileMenu from './DocsMobileMenu.svelte';

  /**
   * @type {{
   *   as?: string,
   *   menuLabel?: string,
   *   menuHint?: string,
   *   class?: string,
   *   navTop?: import('svelte').Snippet,
   *   nav: import('svelte').Snippet,
   *   meta?: import('svelte').Snippet,
   *   children: import('svelte').Snippet
   * }}
   */
  let { as = 'main', menuLabel = 'Menü', menuHint = '', class: className = '', navTop, nav, meta, children } = $props();
</script>

<div data-el="mirage/docs-layout" class={['mx-auto w-full max-w-5xl px-5 lg:px-3 xl:max-w-7xl 2xl:max-w-360', className]}>
  <svelte:element this={as} class="flex grow items-start pt-1">
    <aside class="sticky top-16.5 hidden max-h-[calc(100dvh-7rem)] w-[18rem] shrink-0 overflow-x-hidden overflow-y-auto pt-4 pr-3 lg:block">
      <div class="relative flex flex-1 flex-col pb-5">
        {@render navTop?.()}
        {@render nav()}
      </div>
    </aside>
    <div class="flex w-full min-w-0 grow items-start px-2 pt-2">
      <article class="flex w-full min-w-0 grow flex-col lg:pl-5 xl:pr-5">
        <div class="lg:hidden">
          <DocsMobileMenu label={menuLabel} hint={menuHint}>{@render nav()}</DocsMobileMenu>
        </div>
        {@render children()}
        {#if meta}<div class="space-y-4 pt-9 xl:hidden">{@render meta()}</div>{/if}
      </article>
      {#if meta}
        <aside class="sticky top-20 hidden max-h-[clamp(15rem,100svh,88svh)] w-68 shrink-0 flex-col space-y-4 overflow-x-hidden overflow-y-auto px-3 py-4 xl:flex">
          {@render meta()}
        </aside>
      {/if}
    </div>
  </svelte:element>
</div>
