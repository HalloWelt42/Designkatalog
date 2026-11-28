<script>
  // mirage/card-photo - Fotowand-Karte (C28): drei gestapelte Ebenen in einem Rasterfeld - Skelett (pulsiert),
  // Bildfläche (Platzhalter, Helligkeit 80 %, beim Überfahren 100 %), Unterschrift mit Verlauf von unten.
  // Beim Überfahren wächst die Karte auf 102 %, der Titel hebt sich 2 px, eine Link-Pille blendet oben rechts ein.
  // Mit loading ist nur das Skelett sichtbar. Seitenverhältnis tall (1:1.3, ab xl 1:1.5) oder square. highlight färbt den Verlauf blau.
  import Placeholder from '../feedback/Placeholder.svelte';
  import CardArrow from './CardArrow.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /**
   * @type {{
   *   title: string,
   *   caption?: string,
   *   tone?: 'gray' | 'violet' | 'cyan' | 'emerald' | 'amber' | 'sky' | 'rose',
   *   ratio?: 'tall' | 'square',
   *   highlight?: boolean,
   *   href?: string,
   *   linkLabel?: string,
   *   loading?: boolean,
   *   class?: string,
   *   cover?: import('svelte').Snippet
   * }}
   */
  // cover: eigenes Bild als Snippet (füllt die Bildfläche); ohne cover der Platzhalter im Ton.
  let { title, caption = '', tone = 'gray', ratio = 'tall', highlight = false, href = '', linkLabel = 'Öffnen', loading = false, class: className = '', cover } = $props();

  const ratios = { tall: 'aspect-[1/1.3] xl:aspect-[1/1.5]', square: 'aspect-square' };
</script>

<article
  data-el="mirage/card-photo"
  class={['group w-full break-inside-avoid overflow-hidden rounded-2xl text-center transition duration-300 ease-out will-change-transform not-last:mb-3 motion-safe:hover:scale-102 xl:not-last:mb-5', className]}
>
  <figure class="grid">
    <div class="relative z-0 size-full motion-safe:animate-pulse bg-gray-300 [grid-area:1/-1] dark:bg-slate-900"></div>
    {#if href}
      <a
        {href}
        class={['group/link relative z-30 mt-3 mr-3 flex items-center gap-2 self-start justify-self-end rounded-xl bg-white/70 px-3 py-1.5 text-sm text-gray-900 opacity-0 backdrop-blur-sm transition duration-300 [grid-area:1/-1] group-hover:opacity-100 hover:bg-white/100 focus-visible:opacity-100 dark:bg-black/70 dark:text-white dark:hover:bg-black/100', FOCUS_RING]}
      >
        {linkLabel}
        <CardArrow class="h-3 w-auto -rotate-45 transition duration-300 motion-safe:group-hover/link:translate-x-px motion-safe:group-hover/link:-translate-y-px" />
      </a>
    {/if}
    {#if loading}
      <div class={['relative z-10 w-full [grid-area:1/-1]', ratios[ratio]]} role="status" aria-label="Lädt"></div>
    {:else if cover}
      <div class={['relative z-10 w-full overflow-hidden brightness-80 transition duration-300 [grid-area:1/-1] group-hover:brightness-100', ratios[ratio]]}>{@render cover()}</div>
    {:else}
      <Placeholder shape="image" {tone} label={title} class={['relative z-10 w-full brightness-80 transition duration-300 [grid-area:1/-1] group-hover:brightness-100', ratios[ratio]]} />
    {/if}
    <figcaption
      class={['relative z-20 w-full self-end truncate bg-gradient-to-t to-transparent px-4 pt-13 pb-4 text-white [grid-area:1/-1]', highlight ? 'from-blue-500' : 'from-black/70']}
    >
      <div class="truncate font-medium transition duration-300 motion-safe:group-hover:-translate-y-0.5">{title}</div>
      {#if caption}<div class="truncate text-xs opacity-80">{caption}</div>{/if}
    </figcaption>
  </figure>
</article>
