<script>
  // mirage/carousel - Bildkarussell (C27): Fläche 16:9 gray-100 (dunkel gray-900), runde Pfeiltasten links und rechts
  // (schwarz 50 %, Hover 70 %), Punkte unten mittig (aktiv weiß, sonst weiß 50 %). Neues Bild blendet 300 ms ease-out ein.
  // Tastatur: Pfeil links/rechts, Pos1, Ende. Bilder als Platzhalterflächen oder eigener Inhalt je Folie.
  import { fade } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import Icon from '../icons/Icon.svelte';
  import Placeholder from '../feedback/Placeholder.svelte';
  import { FOCUS_RING_INSET } from '../helpers/classes.js';

  /**
   * @type {{
   *   slides: Array<{ label: string, tone?: 'gray' | 'violet' | 'cyan' | 'emerald' | 'amber' | 'sky' | 'rose' }>,
   *   slide?: import('svelte').Snippet<[{ label: string, tone?: string }, number]>,
   *   index?: number,
   *   label?: string,
   *   class?: string
   * }}
   */
  let { slides, slide, index = $bindable(0), label = 'Bilder', class: className = '' } = $props();

  const count = $derived(slides.length);
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  function go(next) {
    index = (next + count) % count;
  }
  function onkeydown(event) {
    const keys = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: count - 1 };
    if (event.key in keys) {
      event.preventDefault();
      go(keys[event.key]);
    }
  }
</script>

<div
  data-el="mirage/carousel"
  role="region"
  aria-roledescription="Karussell"
  aria-label={label}
  class={['relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-900', className]}
>
  <!-- Bildfläche ist absichtlich fokussierbar, damit Pfeil links/rechts, Pos1 und Ende die Folie wechseln -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
  <div tabindex="0" role="group" aria-label={`${label}, Pfeiltasten wechseln das Bild`} {onkeydown} class={['absolute inset-0', FOCUS_RING_INSET]} aria-live="polite">
    {#key index}
      <div
        class="absolute inset-0"
        role="group"
        aria-roledescription="Folie"
        aria-label={`${index + 1} von ${count}: ${slides[index]?.label ?? ''}`}
        in:fade={{ duration: reduce ? 0 : 300, easing: cubicOut }}
      >
        {#if slide}
          {@render slide(slides[index], index)}
        {:else}
          <Placeholder shape="image" tone={slides[index]?.tone ?? 'gray'} label={slides[index]?.label} class="size-full" />
        {/if}
      </div>
    {/key}
  </div>
  {#if count > 1}
    <button
      type="button"
      onclick={() => go(index - 1)}
      aria-label="Vorheriges Bild"
      class={['absolute top-1/2 left-2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70', FOCUS_RING_INSET]}
    >
      <Icon name="chevron-left" class="text-[0.875rem]" />
    </button>
    <button
      type="button"
      onclick={() => go(index + 1)}
      aria-label="Nächstes Bild"
      class={['absolute top-1/2 right-2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70', FOCUS_RING_INSET]}
    >
      <Icon name="chevron-right" class="text-[0.875rem]" />
    </button>
    <div class="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
      {#each slides as item, i (i)}
        <button
          type="button"
          onclick={() => go(i)}
          aria-label={`Bild ${i + 1}: ${item.label}`}
          aria-current={i === index ? 'true' : undefined}
          class={['size-2 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white', i === index ? 'bg-white' : 'bg-white/50 hover:bg-white/80']}
        ></button>
      {/each}
    </div>
  {/if}
</div>
