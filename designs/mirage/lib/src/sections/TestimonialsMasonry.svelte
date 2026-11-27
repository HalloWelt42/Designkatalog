<script>
  // mirage/testimonials-masonry - Rückmeldungen als Mauerwerk (Vorgabe C9, 5.1 Block 9): Titel 18 px und
  // Untertitel zentriert, darunter Spalten 1 / 2 (sm) / 4 (lg) mit 16 px Abstand. Titel und Untertitel
  // steigen auf (0.5 s, 0 / 0.1 s), jede Karte 15 px (0.4 s, power2.out) mit 0, 0.1 ... 0.9 s Verzögerung,
  // nach zehn Karten wieder ab 0.
  import QuoteCard from './QuoteCard.svelte';
  import { reveal, wrappedDelay } from '../effects/reveal.js';

  /**
   * @type {{
   *   title: string,
   *   subtitle?: import('svelte').Snippet,
   *   items: Array<{ quote: string, name: string, role?: string, href?: string }>,
   *   class?: string
   * }}
   */
  let { title, subtitle, items, class: className = 'mt-12' } = $props();

  const uid = $props.id();
  const headingId = `${uid}-title`;
</script>

<section data-el="mirage/testimonials-masonry" class={className} aria-labelledby={headingId}>
  <div class="text-center">
    <h2 id={headingId} class="text-lg font-semibold text-gray-900 dark:text-white" use:reveal={{ y: 10, duration: 0.5, ease: 'power2.out' }}>
      {title}
    </h2>
    {#if subtitle}
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400" use:reveal={{ y: 10, duration: 0.5, delay: 0.1, ease: 'power2.out' }}>
        {@render subtitle()}
      </p>
    {/if}
  </div>
  <div class="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-4">
    {#each items as item, i (item.name)}
      <QuoteCard size="small" {...item} reveal={{ y: 15, duration: 0.4, delay: wrappedDelay(i), ease: 'power2.out' }} />
    {/each}
  </div>
</section>
