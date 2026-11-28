<script>
  // kiste/quick-dates - Haltbarkeits-Schnellwahl (h24): Pillen "in 1 Woche", "in 1 Monat", "in 1 Jahr" unter dem
  // Datumsfeld. Ein Tippen setzt das Datum ab heute; die Pille des gesetzten Datums steht als Tintenfläche.
  // spans ist einstellbar ({ label, amount, unit tag|woche|monat|jahr }).
  import { PILL_ROW, PILL_PART, PILL_IDLE, PILL_ACTIVE } from '../actions/classes.js';
  import { addSpan, sameDay, QUICK_SPANS } from './datum.js';

  /** @type {{ value?: Date | null, today?: Date, spans?: { label: string, amount: number, unit: string }[], onselect?: (date: Date) => void, label?: string, class?: string }} */
  let { value = $bindable(null), today = new Date(), spans = QUICK_SPANS, onselect, label = 'Schnellwahl', class: className = '' } = $props();

  /** @param {{ amount: number, unit: string }} span */
  function choose(span) {
    value = addSpan(today, span);
    onselect?.(value);
  }
</script>

<div data-el="kiste/quick-dates" role="group" aria-label={label} class={[PILL_ROW, className]}>
  {#each spans as span (span.label)}
    {@const on = sameDay(value, addSpan(today, span))}
    <button type="button" aria-pressed={on} class={[PILL_PART, on ? PILL_ACTIVE : PILL_IDLE]} onclick={() => choose(span)}>{span.label}</button>
  {/each}
</div>
