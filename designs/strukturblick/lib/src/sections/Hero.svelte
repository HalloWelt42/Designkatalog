<script>
  // strukturblick/hero - Kopfbereich (Abschnitt 4, ergänzt): erhabene Fläche im Ton der Leisten mit Lichtkante,
  // Schauüberschrift mit Akzentsymbol, Einleitung in 75ch, darunter die Knöpfe (Snippet actions, Knöpfe aus actions).
  // Mit Bild (Snippet cover oder Platzhalter über coverLabel) steht rechts ein Bildschirmfoto in einer Mulde.
  // Zweispaltig erst ab 48rem Breite des eigenen Felds (Containerabfrage), darunter steht das Bild unter dem Text.
  import AspectRatio from '../layout/AspectRatio.svelte';
  import DisplayHeading from '../content/DisplayHeading.svelte';
  import Eyebrow from '../content/Eyebrow.svelte';
  import Lead from '../content/Lead.svelte';

  /**
   * @type {{ title: string, eyebrow?: string, lead?: string, icon?: string, level?: 1 | 2,
   *   ratio?: 'video' | 'photo' | 'wide' | 'square', coverLabel?: string, class?: string,
   *   cover?: import('svelte').Snippet, actions?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { title, eyebrow, lead, icon, level = 1, ratio = 'video', coverLabel, class: className = '', cover, actions, children } = $props();

  const withCover = $derived(!!(cover || coverLabel));
</script>

<section data-el="strukturblick/hero" aria-label={title} class={['@container min-w-0 bg-sb-leiste sb-erhaben-flach', className]}>
  <div class={['grid items-center gap-6 p-4 @xl:px-8 @xl:py-10', withCover && '@3xl:grid-cols-2 @3xl:gap-8']}>
    <div class="flex min-w-0 flex-col items-start gap-4">
      {#if eyebrow}<Eyebrow>{eyebrow}</Eyebrow>{/if}
      <DisplayHeading {level} {icon}>{title}</DisplayHeading>
      {#if lead}<Lead>{lead}</Lead>{/if}
      {#if actions}<div class="flex flex-wrap items-center gap-2 pt-1">{@render actions()}</div>{/if}
      {@render children?.()}
    </div>
    {#if withCover}
      <AspectRatio {ratio} {cover} label={coverLabel} />
    {/if}
  </div>
</section>
