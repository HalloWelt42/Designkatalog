<script>
  // mirage/testimonials-row - Bewertungen oben auf der Startseite (Vorgabe 5.1, Block 2): drei Karten,
  // ab md nebeneinander mit 16 px Abstand. Unsichtbarer Abschnittstitel für Vorleser. Jede Karte steigt beim
  // Hereinrollen 10 px auf (0.5 s, power2.out), gestaffelt 0 / 0.1 / 0.2 s.
  import QuoteCard from './QuoteCard.svelte';

  /**
   * @type {{
   *   title?: string,
   *   items: Array<{ quote: string, name: string, role?: string, video?: string }>,
   *   class?: string
   * }}
   */
  let { title = 'Stimmen', items, class: className = 'mt-8' } = $props();

  const uid = $props.id();
  const headingId = `${uid}-title`;
</script>

<section data-el="mirage/testimonials-row" class={className} aria-labelledby={headingId}>
  <h2 id={headingId} class="sr-only">{title}</h2>
  <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
    {#each items as item, i (item.name)}
      <QuoteCard {...item} reveal={{ y: 10, duration: 0.5, delay: i * 0.1, ease: 'power2.out' }} />
    {/each}
  </div>
</section>
