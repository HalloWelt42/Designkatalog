<script>
  // mirage/docs-layout - Gerüst der Doku-Seite (5.2): Seitencontainer, links klebende Navigation 18rem
  // (66 px unter dem Fensterrand, eigene Bildlaufleiste), Mitte der Artikel, ab xl rechts die Meta-Spalte
  // 17rem (klebt top-20). Unter lg ersetzt das aufklappende Doku-Menü die linke Spalte, unter xl steht
  // die Meta-Spalte unter dem Artikel. Die Spalten gelten zusätzlich nur, wenn das Gerüst auch in rem breit genug ist
  // (linke Spalte ab 40rem, Meta-Spalte ab 50rem, bei 100 % an den Grenzen lg und xl stets erfüllt): bei großer
  // Schrift greift so die schmalere Anordnung, statt dass die festen Spalten den Artikel verdrängen.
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

<div data-el="mirage/docs-layout" class={['@container/docs mx-auto w-full max-w-5xl px-5 lg:px-3 xl:max-w-7xl 2xl:max-w-360', className]}>
  <svelte:element this={as} class="flex grow items-start pt-1">
    <aside class="sticky top-16.5 hidden max-h-[calc(100dvh-7rem)] w-[18rem] shrink-0 overflow-x-hidden overflow-y-auto pt-4 pr-3 lg:@min-[40rem]/docs:block">
      <div class="relative flex flex-1 flex-col pb-5">
        {@render navTop?.()}
        {@render nav()}
      </div>
    </aside>
    <div class="flex w-full min-w-0 grow items-start px-2 pt-2">
      <article class="flex w-full min-w-0 grow flex-col lg:@min-[40rem]/docs:pl-5 xl:@min-[50rem]/docs:pr-5">
        <div class="lg:@min-[40rem]/docs:hidden">
          <DocsMobileMenu label={menuLabel} hint={menuHint}>{@render nav()}</DocsMobileMenu>
        </div>
        {@render children()}
        {#if meta}<div class="space-y-4 pt-9 xl:@min-[50rem]/docs:hidden">{@render meta()}</div>{/if}
      </article>
      {#if meta}
        <aside class="sticky top-20 hidden max-h-[clamp(15rem,100svh,88svh)] w-68 shrink-0 flex-col space-y-4 overflow-x-hidden overflow-y-auto px-3 py-4 xl:@min-[50rem]/docs:flex">
          {@render meta()}
        </aside>
      {/if}
    </div>
  </svelte:element>
</div>
