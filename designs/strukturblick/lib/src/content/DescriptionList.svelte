<script>
  // strukturblick/description-list - Begriffsliste (.paare, .wz-soll-ist): Raster aus Begriff (--text-3) und Wert,
  // Werte brechen an Wortgrenzen um; nur ein Wort, das allein nicht passt (langer Pfad), bricht in sich.
  // pairs ist die Inspektorform (4/12 px), dense die knappe Form der Befunde (2/12 px). Werte in Mono mit mono, leise Zusätze mit note.
  /**
   * @typedef {{ term: string, value?: string | number, note?: string, mono?: boolean, tone?: string }} Pair
   * @type {{ items?: Pair[], variant?: 'pairs' | 'dense', class?: string, value?: import('svelte').Snippet<[Pair, number]> }}
   */
  let { items = [], variant = 'pairs', class: className = '', value } = $props();

  const gaps = { pairs: 'gap-x-3 gap-y-1', dense: 'gap-x-3 gap-y-0.5' };
  const show = (v) => (typeof v === 'number' ? v.toLocaleString('de-DE') : v);
</script>

<dl data-el="strukturblick/description-list" class={['m-0 grid grid-cols-[auto_minmax(0,1fr)] text-sb-klein', gaps[variant], className]}>
  {#each items as pair, i (pair.term + i)}
    <dt class="text-sb-text-3">{pair.term}</dt>
    <dd class={['m-0 break-words', pair.mono && 'font-sb-mono', pair.tone]}>
      {#if value}{@render value(pair, i)}{:else}{show(pair.value)}{#if pair.note}{' '}<span class="text-sb-text-3">{pair.note}</span>{/if}{/if}
    </dd>
  {/each}
</dl>
