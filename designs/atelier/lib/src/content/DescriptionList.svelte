<script>
  // atelier/description-list - Begriffsliste (C3 .be-info, E7 .angaben): zeilen legt Begriff (78 px, --at-text-2) und
  // Wert nebeneinander wie die Reglerzeile, raster ist das Info-Raster der Werkbank (zwei oder drei gleiche Spalten auf
  // --at-feld mit 1 px Linien, Begriff 14 px breit leise, Wert in Chakra Petch 11,5 px), stapel stellt den Begriff
  // leise über den Wert. Zahlen mit Einheit brechen nie um; lange Werte (Pfade) brechen an jeder Stelle um. Lange
  // Begriffe brechen in ihrer Spalte um (Silbentrennung), statt gekürzt zu werden.
  /**
   * @typedef {{ term: string, value: string | number, unit?: string, title?: string, numeric?: boolean }} Entry
   * @type {{ items: Entry[], variant?: 'zeilen' | 'raster' | 'stapel', columns?: 2 | 3, class?: string }}
   */
  let { items, variant = 'zeilen', columns = 2, class: className = '' } = $props();

  const fmt = (v) => (typeof v === 'number' ? v.toLocaleString('de-DE') : v);
  const isNumeric = (e) => e.numeric ?? typeof e.value === 'number';
  const cols = { 2: 'grid-cols-2', 3: 'grid-cols-3' };
</script>

{#if variant === 'raster'}
  <dl data-el="atelier/description-list" class={['m-0 grid min-w-0 border border-at-rand bg-at-feld font-at-zahl text-at-status', cols[columns], className]}>
    {#each items as item (item.term)}
      <div class="grid min-w-0 grid-cols-[calc(0.875rem*var(--at-faktor))_minmax(0,1fr)] items-baseline gap-x-at-l4 px-at-l6 py-at-l4 shadow-[inset_-1px_-1px_0_var(--at-rand)]" title={item.title}>
        <dt class="font-normal text-at-text-3">{item.term}</dt>
        <dd class="m-0 truncate whitespace-nowrap text-at-text">{fmt(item.value)}{#if item.unit}<span class="at-einheit font-at">{'\u00a0'}{item.unit}</span>{/if}</dd>
      </div>
    {/each}
  </dl>
{:else if variant === 'stapel'}
  <dl data-el="atelier/description-list" class={['m-0 grid min-w-0 gap-at-l8', className]}>
    {#each items as item (item.term)}
      <div class="grid min-w-0 gap-at-l2">
        <dt class="text-at-einheit text-at-text-3">{item.term}</dt>
        <dd class={['m-0 min-w-0', isNumeric(item) ? 'font-at-zahl text-at-zahl whitespace-nowrap' : 'at-umbruch']}>{fmt(item.value)}{#if item.unit}<span class="at-einheit font-at">{'\u00a0'}{item.unit}</span>{/if}</dd>
      </div>
    {/each}
  </dl>
{:else}
  <dl data-el="atelier/description-list" class={['m-0 grid min-w-0 grid-cols-[var(--at-b-bez)_minmax(0,1fr)] items-baseline gap-x-at-l8 gap-y-at-l4', className]}>
    {#each items as item (item.term)}
      <dt class="min-w-0 hyphens-auto text-at-text-2 [overflow-wrap:break-word]" title={item.title}>{item.term}</dt>
      <dd class={['m-0 min-w-0', isNumeric(item) ? 'font-at-zahl text-at-zahl whitespace-nowrap' : 'at-umbruch']}>{fmt(item.value)}{#if item.unit}<span class="at-einheit font-at">{'\u00a0'}{item.unit}</span>{/if}</dd>
    {/each}
  </dl>
{/if}
