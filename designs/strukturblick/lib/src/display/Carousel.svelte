<script>
  // strukturblick/carousel - Karussell (Abschnitt 4, ergänzt, stiltreuer Ersatz): kein Selbstlauf. Karten nebeneinander
  // in einem Rollfeld mit Einrasten, darunter das Blättern wie am Telefon (I10): Pfeilknöpfe links und rechts, Mitte
  // "2 von 5"; an den Enden gesperrt. Jede Folie kommt über das Snippet slide (Karte mit Titelbild). Pfeiltasten im
  // Rollfeld blättern. Breite der Folien: per (1 bis 3) Folien je Feldbreite, per Containerabfrage.
  // Das Blättern ist das Bauteil der Gruppe navigation (Pagination), keine eigene Fassung.
  import Pagination from '../navigation/Pagination.svelte';
  import { FOCUS_RING_INSET } from '../helpers/classes.js';

  /**
   * @type {{ items: any[], label: string, index?: number, noun?: string, per?: 1 | 2 | 3, class?: string,
   *   slide: import('svelte').Snippet<[any, number]> }}
   */
  let { items, label, index = $bindable(0), noun = '', per = 2, class: className = '', slide } = $props();

  const widths = {
    1: 'basis-full',
    2: 'basis-full @2xl:basis-[calc((100%-0.75rem)/2)]',
    3: 'basis-full @xl:basis-[calc((100%-0.75rem)/2)] @4xl:basis-[calc((100%-1.5rem)/3)]',
  };

  /** @type {HTMLElement} */
  let track;
  /** @type {HTMLElement[]} */
  const slides = [];

  function go(i) {
    index = Math.max(0, Math.min(items.length - 1, i));
    const el = slides[index];
    if (el && track) track.scrollTo({ left: el.offsetLeft - track.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  /** Beim Rollen von Hand die Stelle mitführen */
  function onscroll() {
    if (!track) return;
    const left = track.scrollLeft;
    let best = 0;
    slides.forEach((el, i) => {
      if (Math.abs(el.offsetLeft - track.offsetLeft - left) < Math.abs(slides[best].offsetLeft - track.offsetLeft - left)) best = i;
    });
    index = best;
  }
  function onkeydown(event) {
    if (event.key === 'ArrowRight') (event.preventDefault(), go(index + 1));
    if (event.key === 'ArrowLeft') (event.preventDefault(), go(index - 1));
  }
</script>

<section data-el="strukturblick/carousel" aria-roledescription="Karussell" aria-label={label} class={['@container min-w-0', className]}>
  <!-- Rollfeld ist fokussierbar, damit Pfeiltasten blättern (übliche Bauart eines rollenden Bereichs) -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
  <div
    bind:this={track}
    {onscroll}
    {onkeydown}
    tabindex="0"
    role="group"
    aria-label={`${label}, mit Pfeiltasten blättern`}
    class={['flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 sb-ohne-leiste motion-reduce:scroll-auto', FOCUS_RING_INSET]}
  >
    {#each items as item, i (i)}
      <div
        bind:this={slides[i]}
        role="group"
        aria-roledescription="Folie"
        aria-label={`${i + 1} von ${items.length}`}
        class={['min-w-0 shrink-0 snap-start', widths[per]]}
      >
        {@render slide(item, i)}
      </div>
    {/each}
  </div>
  <Pagination
    variant="phone"
    pages={items.length}
    bind:page={() => index + 1, (p) => go(p - 1)}
    label={`${label} blättern`}
    prevLabel="Vorige Folie"
    nextLabel="Nächste Folie"
  >
    {#snippet status(page, pages)}{noun ? `${noun} ` : ''}<span class="font-sb-mono">{page}</span> von <span class="font-sb-mono">{pages}</span>{/snippet}
  </Pagination>
</section>
