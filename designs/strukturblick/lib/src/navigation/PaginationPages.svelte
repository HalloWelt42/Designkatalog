<script>
  // strukturblick/pagination-pages - Seitenwahl mit Seitenzahlen (Vorgabe Abschnitt 4, pagination): Pfeilknöpfe und
  // dazwischen eine Segmentwahl mit Mono-Ziffern. Bei vielen Seiten stehen erste, letzte und die Nachbarn der
  // aktuellen Seite da, Lücken als gesperrte Auslassung. Die gewählte Seite liegt erhaben in der Schiene.
  // Pfeile in der Schiene wechseln die Seite sofort (aus der Segmentwahl).
  import IconButton from '../actions/IconButton.svelte';
  import Segmented from '../actions/Segmented.svelte';

  /**
   * @type {{ page?: number, pages: number, around?: number, label?: string, onchange?: (page: number) => void, class?: string }}
   */
  let { page = $bindable(1), pages, around = 1, label = 'Seiten', onchange, class: className = '' } = $props();

  const options = $derived.by(() => {
    /** @type {number[]} */
    const shown = [];
    for (let p = 1; p <= pages; p++) {
      if (p === 1 || p === pages || Math.abs(p - page) <= around) shown.push(p);
    }
    const list = [];
    shown.forEach((p, i) => {
      if (i > 0 && p - shown[i - 1] > 1) list.push({ value: `luecke-${p}`, label: '…', disabled: true, title: 'Weitere Seiten' });
      list.push({ value: String(p), label: String(p), mono: true, title: `Seite ${p}` });
    });
    return list;
  });

  /** @param {number} next */
  function go(next) {
    const clamped = Math.min(pages, Math.max(1, next));
    if (clamped === page) return;
    page = clamped;
    onchange?.(clamped);
  }
</script>

<nav data-el="strukturblick/pagination-pages" aria-label={label} class={['flex min-w-0 flex-wrap items-center gap-2', className]}>
  <IconButton icon="arrow-left" label="Vorige Seite" disabled={page <= 1} onclick={() => go(page - 1)} />
  <Segmented {options} value={String(page)} label="Seite wählen" onchange={(v) => go(Number(v))} />
  <IconButton icon="arrow-right" label="Nächste Seite" disabled={page >= pages} onclick={() => go(page + 1)} />
</nav>
