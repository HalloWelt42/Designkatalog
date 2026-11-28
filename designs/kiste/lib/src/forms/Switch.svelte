<script>
  // kiste/switch - Schalter (B7, C7): wirkt sofort. Telefon: Text links, Bahn rechts 52 x 32 mit Knauf 24, die Zeile
  // in voller Breite; Rechner: Bahn links 36 x 20 mit Knauf 14, Text rechts, so breit wie ihr Inhalt. An: Bahn Moos,
  // Knauf in Papierschrift, der Knauf wandert. Fokus färbt die ganze Zeile Messing (nie Ring). note ist die Unterzeile
  // ("7 Tage vor Ablauf"). Gesperrt reagiert nicht und nennt seinen Grund.
  import DisabledReason from '../actions/DisabledReason.svelte';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { CHOICE_ROW, CHOICE_TEXT, CHOICE_NOTE } from './classes.js';

  /**
   * @type {{ checked?: boolean, label: string, note?: string, name?: string, disabled?: boolean, reason?: string,
   *   onchange?: (checked: boolean) => void, class?: string }}
   */
  let { checked = $bindable(false), label, note, name, disabled = false, reason, onchange, class: className = '' } = $props();

  const uid = $props.id();
</script>

<label
  data-el="kiste/switch"
  class={[CHOICE_ROW, 'grid-cols-(--ki-schalter-spalten) [grid-template-areas:var(--ki-schalter-flaechen)]', className]}
>
  <input
    type="checkbox"
    role="switch"
    class={VISUALLY_HIDDEN}
    bind:checked
    {name}
    {disabled}
    aria-describedby={disabled && reason ? `grund-${uid}` : undefined}
    onchange={() => onchange?.(checked)}
  />
  <span class={['ki-schalter-bahn [grid-area:bahn]', checked && 'ki-schalter-an']} aria-hidden="true"></span>
  <span class={[CHOICE_TEXT, '[grid-area:text]']}>
    <span>{label}</span>
    {#if note}<small class={CHOICE_NOTE}>{note}</small>{/if}
  </span>
</label>
{#if disabled && reason}<DisabledReason id="grund-{uid}" text={reason} />{/if}
