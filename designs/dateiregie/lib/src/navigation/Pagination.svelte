<script>
  // dateiregie/pagination, dateiregie/pagination-compact - Seitenwahl (Abschnitt 4, Vorschlag; die App lädt sonst
  // beim Rollen nach). variant="pages": kleines Segment (28 px) mit Seitenzahlen in Chakra Petch, die aktuelle Seite
  // gewählt wie im Segment; links und rechts Quadratknöpfe mit fa-chevron-left/right, am Rand gesperrt. Lücken
  // erscheinen als gesperrter Teil "…" (um die aktuelle Seite stehen je eine Nachbarseite, dazu erste und letzte).
  // variant="compact": nur die Pfeile und "Seite 3 von 12" dazwischen, für enge Felder.
  // Die Zahl der Einträge (total, perPage) erscheint auf Wunsch als Satz "Zeilen 41 bis 60 von 230".
  import IconButton from '../actions/IconButton.svelte';
  import Segmented from '../actions/Segmented.svelte';
  import { NUMERIC } from '../foundations/classes.js';

  /**
   * @type {{
   *   page?: number, pages: number, onchange?: (page: number) => void, variant?: 'pages' | 'compact',
   *   total?: number, perPage?: number, label?: string, class?: string
   * }}
   */
  let { page = $bindable(1), pages, onchange, variant = 'pages', total, perPage, label = 'Seiten', class: className = '' } = $props();

  const ids = { pages: 'dateiregie/pagination', compact: 'dateiregie/pagination-compact' };
  const fmt = (/** @type {number} */ n) => n.toLocaleString('de-DE');

  /** Seitenliste mit Lücken: 1 … 4 5 6 … 12 */
  const options = $derived.by(() => {
    /** @type {(number | 'links' | 'rechts')[]} */
    const list = [];
    for (let p = 1; p <= pages; p++) {
      if (p === 1 || p === pages || Math.abs(p - page) <= 1 || (page <= 3 && p <= 4) || (page >= pages - 2 && p >= pages - 3)) list.push(p);
      else if (p < page && list.at(-1) !== 'links') list.push('links');
      else if (p > page && list.at(-1) !== 'rechts') list.push('rechts');
    }
    return list.map((p) =>
      typeof p === 'number'
        ? { value: String(p), label: fmt(p), title: `Seite ${fmt(p)}` }
        : { value: p, label: '…', disabled: true, title: 'Weitere Seiten' },
    );
  });

  const range = $derived(
    total !== undefined && perPage
      ? `Zeilen ${fmt(Math.min(total, (page - 1) * perPage + 1))} bis ${fmt(Math.min(total, page * perPage))} von ${fmt(total)}`
      : '',
  );

  /** @param {number} next */
  function go(next) {
    const clamped = Math.min(pages, Math.max(1, next));
    if (clamped === page) return;
    page = clamped;
    onchange?.(clamped);
  }
</script>

<nav data-el={ids[variant]} aria-label={label} class={['flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2', className]}>
  <div class="flex items-center gap-2">
    <IconButton size="sm" icon="chevron-left" label="Vorige Seite" disabled={page <= 1} onclick={() => go(page - 1)} />
    {#if variant === 'pages'}
      <Segmented
        size="sm"
        label="Seite wählen"
        {options}
        value={String(page)}
        onchange={(v) => go(Number(v))}
        class="[&_span]:dr-zahl"
      />
    {:else}
      <span class="text-dr-marke whitespace-nowrap text-dr-text-2" aria-live="polite">
        Seite <span class={[NUMERIC, 'font-semibold text-dr-text']}>{fmt(page)}</span> von <span class={NUMERIC}>{fmt(pages)}</span>
      </span>
    {/if}
    <IconButton size="sm" icon="chevron-right" label="Nächste Seite" disabled={page >= pages} onclick={() => go(page + 1)} />
  </div>
  {#if range}<span class="text-dr-marke whitespace-nowrap text-dr-text-2 dr-zahl">{range}</span>{/if}
</nav>
