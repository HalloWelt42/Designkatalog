<script>
  // dateiregie/carousel - Karussell (Abschnitt 4, ergänzt): kein Selbstlauf. Folien nebeneinander in einem Rollfeld
  // mit Einrasten (scroll-snap), je Folie ein Snippet slide (Bild über Snippet, Tafel, Karte). Darunter die Steuerung:
  // Pfeilknöpfe (klein, Standard) und "2 von 5" in Chakra Petch; an den Enden ist der Pfeil gesperrt. Wischen und
  // Rollen bewegen ebenso, die Anzeige folgt. perView zeigt 1, 2 oder 3 Folien zugleich.
  import IconButton from '../actions/IconButton.svelte';
  import Counter from './Counter.svelte';

  /**
   * @type {{ items: any[], label: string, perView?: 1 | 2 | 3, index?: number, class?: string,
   *   slide: import('svelte').Snippet<[any, number]> }}
   */
  let { items, label, perView = 1, index = $bindable(0), class: className = '', slide } = $props();

  const basis = { 1: 'basis-full', 2: 'basis-[calc((100%-0.75rem)/2)]', 3: 'basis-[calc((100%-1.5rem)/3)]' };
  /** @type {HTMLDivElement | undefined} */
  let track = $state();
  const last = $derived(Math.max(0, items.length - perView));

  /** @param {number} i */
  function go(i) {
    const next = Math.min(last, Math.max(0, i));
    const el = /** @type {HTMLElement | undefined} */ (track?.children[next]);
    if (el && track) track.scrollTo({ left: el.offsetLeft - track.offsetLeft, behavior: 'instant' });
    index = next;
  }
  function onscroll() {
    if (!track) return;
    const first = /** @type {HTMLElement | undefined} */ (track.children[0]);
    if (!first) return;
    const step = first.offsetWidth + 12;
    index = Math.min(last, Math.round(track.scrollLeft / step));
  }
</script>

<div data-el="dateiregie/carousel" role="region" aria-roledescription="Karussell" aria-label={label} class={['grid min-w-0 gap-2', className]}>
  <div bind:this={track} {onscroll} tabindex="-1" class="relative flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain [scrollbar-width:thin]">
    {#each items as item, i (i)}
      <div role="group" aria-roledescription="Folie" aria-label="{i + 1} von {items.length}" class={['min-w-0 shrink-0 snap-start', basis[perView]]}>
        {@render slide(item, i)}
      </div>
    {/each}
  </div>
  <div class="flex items-center justify-center gap-2">
    <IconButton label="Vorige Folie" icon="chevron-left" size="sm" disabled={index <= 0} onclick={() => go(index - 1)} />
    <span class="min-w-16 text-center text-dr-marke text-dr-text-2" aria-live="polite"><Counter value={index + 1} tone="stark" /> von <Counter value={items.length} /></span>
    <IconButton label="Nächste Folie" icon="chevron-right" size="sm" disabled={index >= last} onclick={() => go(index + 1)} />
  </div>
</div>
