<script>
  // mirage/figure - Abbildung mit Platzhalterbild und Unterschrift. Bild wie in der Prosa rounded-xl shadow-md,
  // Variante plain (no-format) ohne Rundung und Schatten. Unterschrift 14 px gray-500, mittig.
  import Placeholder from '../feedback/Placeholder.svelte';

  /**
   * @type {{
   *   label: string,
   *   caption?: string,
   *   plain?: boolean,
   *   ratio?: 'video' | 'square' | 'wide' | 'photo',
   *   tone?: 'gray' | 'violet' | 'cyan' | 'emerald' | 'amber' | 'sky' | 'rose',
   *   class?: string,
   *   cover?: import('svelte').Snippet
   * }}
   */
  // cover: eigenes Bild als Snippet (füllt die Fläche im gewählten Verhältnis); ohne cover der Platzhalter im Ton.
  let { label, caption = '', plain = false, ratio = 'video', tone = 'gray', class: className = '', cover } = $props();

  const ratios = { video: 'aspect-video', square: 'aspect-square', wide: 'aspect-[21/9]', photo: 'aspect-[4/3]' };
</script>

<figure data-el={plain ? 'mirage/figure-plain' : 'mirage/figure'} class={['not-prose my-6', className]}>
  {#if cover}
    <div class={['w-full overflow-hidden', ratios[ratio], plain ? 'no-format' : 'rounded-xl shadow-md']}>{@render cover()}</div>
  {:else}
    <Placeholder shape="image" {tone} {label} class={['w-full', ratios[ratio], plain ? 'no-format' : 'rounded-xl shadow-md']} />
  {/if}
  {#if caption}
    <figcaption class="mt-3 text-center text-sm text-gray-500 dark:text-gray-400">{caption}</figcaption>
  {/if}
</figure>
