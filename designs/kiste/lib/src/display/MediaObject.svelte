<script>
  // kiste/media-object - Medienzeile (.r-nutzer, Abschnitt 4): Bild links (Nutzerbild oder Erscheinungsbild über das
  // Snippet media), daneben Titel 600 und Unterzeile klein leise (gekürzt), rechts wahlweise Handlungen (Snippet
  // aside). Drei Spalten auto, minmax(0, 1fr), auto; Text bricht nicht unter das Bild. align start für mehrzeilige
  // Texte (children als Absatz unter dem Titel). wrap lässt Titel und Unterzeile umbrechen statt sie zu kürzen
  // (Kopf eines Beitrags, schmale Spalten, große Schrift).
  /**
   * @type {{ title: string, sub?: string, align?: 'center' | 'start', wrap?: boolean, class?: string, media: import('svelte').Snippet,
   *   aside?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { title, sub, align = 'center', wrap = false, class: className = '', media, aside, children } = $props();
</script>

<div data-el="kiste/media-object" class={['grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] gap-3', align === 'start' ? 'items-start' : 'items-center', className]}>
  <span class="inline-flex">{@render media()}</span>
  <span class="grid min-w-0 leading-tight">
    <strong class={['min-w-0 font-semibold', wrap ? '[overflow-wrap:break-word] hyphens-auto' : 'truncate']}>{title}</strong>
    {#if sub}<small class={['min-w-0 text-ki-klein text-ki-tinte-leise', wrap ? '[overflow-wrap:break-word] hyphens-auto' : 'truncate']}>{sub}</small>{/if}
    {#if children}<span class="mt-1 text-ki-klein leading-normal text-ki-tinte-weich">{@render children()}</span>{/if}
  </span>
  {#if aside}<span class="inline-flex items-center gap-1">{@render aside()}</span>{:else}<span></span>{/if}
</div>
