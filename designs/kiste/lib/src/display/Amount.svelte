<script>
  // kiste/amount - Mengentext (A3): Zahl 600 in Tinte, Einheit in der Umgebungsfarbe, Tabellenziffern, einzeilig
  // ("3 Karton, 89 Tabs"). Den Text liefert der Dienst fertig in der nächsten sinnvollen Einheit; die Oberfläche
  // rechnet nicht. empty zeigt "leer" ganz in --ki-tinte-leise 500.
  import { AMOUNT, AMOUNT_NUMBER, AMOUNT_EMPTY } from './classes.js';

  /** @type {{ parts?: { value: number | string, unit: string }[], empty?: boolean, emptyLabel?: string, class?: string }} */
  let { parts = [], empty = false, emptyLabel = 'leer', class: className = '' } = $props();

  const fmt = (v) => (typeof v === 'number' ? v.toLocaleString('de-DE') : v);
</script>

<span data-el="kiste/amount" class={[AMOUNT, empty && AMOUNT_EMPTY, className]}>
  {#if empty}{emptyLabel}{:else}{#each parts as part, i (i)}{#if i > 0}{', '}{/if}<b class={AMOUNT_NUMBER}>{fmt(part.value)}</b>{' '}{part.unit}{/each}{/if}
</span>
