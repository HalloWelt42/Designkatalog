<script>
  // dateiregie/description-list - Begriffsliste (Vorgabe 4, dl.form wie C1): Bezeichnung links in fester Spalte
  // 108 px (14 px 600 Nebentext), Wert rechts; Werte in Code (Pfad) oder Zahl auf Wunsch. Ist das Feld schmaler
  // als 20rem, steht die Bezeichnung über dem Wert (Containerabfrage, Lehre 8).
  import { DL_GRID, DL_TERM, DL_VALUE } from './classes.js';

  /**
   * @typedef {{ term: string, value: string, kind?: 'text' | 'code' | 'zahl' }} Entry
   * @type {{ items: Entry[], class?: string }}
   */
  let { items, class: className = '' } = $props();

  const kinds = { text: '', code: 'dr-code', zahl: 'dr-zahl whitespace-nowrap' };
</script>

<div data-el="dateiregie/description-list" class={['@container min-w-0', className]}>
  <dl class={DL_GRID}>
    {#each items as item, i (i)}
      <dt class={DL_TERM}>{item.term}</dt>
      <dd class={[DL_VALUE, kinds[item.kind ?? 'text']]}>{item.value}</dd>
    {/each}
  </dl>
</div>
