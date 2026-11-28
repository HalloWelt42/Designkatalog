<script>
  // strukturblick/pagination - Blättern (Vorgabe I10, F2 .br-blaettern): Pfeilknöpfe links und rechts, dazwischen
  // die Lage ("Zeilen 1 bis 12 von 184", "Bestellung 2 von 128") mit Zahlen in Mono. An den Enden ist der
  // jeweilige Knopf gesperrt. variant phone: 44 px Tippfläche, Lage mittig über die freie Breite.
  // Die Lage spricht ein Vorleser bei jeder Änderung (aria-live polite).
  import IconButton from '../actions/IconButton.svelte';

  /**
   * @type {{
   *   page?: number, pages: number, variant?: 'desktop' | 'phone', label?: string,
   *   prevLabel?: string, nextLabel?: string, onchange?: (page: number) => void,
   *   status?: import('svelte').Snippet<[number, number]>, class?: string
   * }}
   */
  let {
    page = $bindable(1),
    pages,
    variant = 'desktop',
    label = 'Blättern',
    prevLabel = 'Vorige Seite',
    nextLabel = 'Nächste Seite',
    onchange,
    status,
    class: className = '',
  } = $props();

  const phone = $derived(variant === 'phone');

  /** @param {number} next */
  function go(next) {
    const clamped = Math.min(pages, Math.max(1, next));
    if (clamped === page) return;
    page = clamped;
    onchange?.(clamped);
  }
</script>

<nav
  data-el="strukturblick/pagination"
  aria-label={label}
  class={['flex min-w-0 items-center gap-2 text-sb-klein text-sb-text-2', phone ? 'p-2' : 'px-3 py-2', className]}
>
  <IconButton icon="arrow-left" label={prevLabel} size={phone ? 'lg' : 'md'} disabled={page <= 1} onclick={() => go(page - 1)} />
  <span class={['min-w-0', phone && 'flex-1 text-center']} aria-live="polite">
    {#if status}
      {@render status(page, pages)}
    {:else}
      Seite <span class="font-sb-mono whitespace-nowrap">{page}</span> von <span class="font-sb-mono whitespace-nowrap"
        >{pages.toLocaleString('de-DE')}</span
      >
    {/if}
  </span>
  <IconButton icon="arrow-right" label={nextLabel} size={phone ? 'lg' : 'md'} disabled={page >= pages} onclick={() => go(page + 1)} />
</nav>
