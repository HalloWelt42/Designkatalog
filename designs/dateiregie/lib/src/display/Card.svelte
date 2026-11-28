<script>
  // dateiregie/card - Karte (Abschnitt 4, card): Tafel mit Titelbild im Seitenverhältnis-Rahmen (Snippet cover,
  // mit placeholder ohne Bild der Platzhalter), Etikett, Titel 16 px 700, Satz 14 px Nebentext, Angaben (meta) und Fuß mit Knöpfen
  // am unteren Rand (mt-auto), damit Karten einer Reihe gleich hoch sind. Mit href ist die ganze Karte klickbar
  // (gestreckter Verweis am Titel, Fokus als Fläche). selected zeigt die gewählte Karte über Fläche und Schrift.
  import AspectRatio from '../layout/AspectRatio.svelte';
  import { PANEL } from './classes.js';
  import { STRETCHED_SURFACE, STRETCHED_LINK } from '../helpers/classes.js';

  /**
   * @type {{ title: string, eyebrow?: string, text?: string, href?: string, selected?: boolean,
   *   ratio?: 'video' | 'square' | 'photo' | 'portrait' | 'wide', placeholder?: boolean, headingLevel?: 2 | 3 | 4, class?: string,
   *   cover?: import('svelte').Snippet, badge?: import('svelte').Snippet, meta?: import('svelte').Snippet,
   *   footer?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { title, eyebrow, text, href, selected = false, ratio = 'video', placeholder = false, headingLevel = 3, class: className = '', cover, badge, meta, footer, children } = $props();
</script>

<article
  data-el="dateiregie/card"
  aria-current={selected ? 'true' : undefined}
  class={[selected ? 'rounded-dr-r3 border border-dr-rand bg-dr-akzent-weich shadow-dr-ruhig' : PANEL.normal, href && STRETCHED_SURFACE, 'flex h-full min-w-0 flex-col gap-3 p-3', className]}
>
  {#if cover || placeholder}<AspectRatio {ratio} {cover} />{/if}
  <div class="grid gap-1 px-1">
    {#if eyebrow || badge}
      <div class="flex flex-wrap items-center justify-between gap-2">
        {#if eyebrow}<span class="dr-etikett">{eyebrow}</span>{/if}
        {@render badge?.()}
      </div>
    {/if}
    <svelte:element this={`h${headingLevel}`} class={['text-dr-gross font-bold dr-umbruch', selected ? 'text-dr-akzent' : 'text-dr-text']}>
      {#if href}<a {href} class={['rounded-dr-r1 text-inherit no-underline', STRETCHED_LINK]}>{title}</a>{:else}{title}{/if}
    </svelte:element>
    {#if text}<p class="dr-klein">{text}</p>{/if}
    {@render children?.()}
  </div>
  {#if meta}<div class="flex flex-wrap items-center gap-2 px-1 text-dr-marke text-dr-text-2">{@render meta()}</div>{/if}
  {#if footer}<div class="relative z-1 mt-auto flex flex-wrap items-center gap-2 px-1">{@render footer()}</div>{/if}
</article>
