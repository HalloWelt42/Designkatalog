<script>
  // kiste/checkbox - Kästchen (B7, C7): wirkt erst mit dem Speichern (der Schalter wirkt sofort). Feld links 26 / 18,
  // an als Tintenfläche mit Haken, unbestimmt (mixed) mit Strich auf Tinte (Abschnitt 4). Die ganze Zeile ist die
  // Fläche: Telefon volle Breite und mindestens 48 hoch, Rechner so breit wie ihr Text. Fokus färbt die Zeile Messing
  // (nie Ring). hideLabel führt die Beschriftung nur für Vorleser (Kästchen in Tabellenzeilen). note ist die Unterzeile ("Dann erkennt der Scanner die Packung wieder."). Gesperrt nennt den Grund.
  import Icon from '../foundations/Icon.svelte';
  import DisabledReason from '../actions/DisabledReason.svelte';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { BOX, BOX_OFF, BOX_ON, CHOICE_ROW, CHOICE_TEXT, CHOICE_NOTE } from './classes.js';

  /**
   * @type {{ checked?: boolean, indeterminate?: boolean, label: string, hideLabel?: boolean, note?: string, name?: string, value?: string,
   *   disabled?: boolean, reason?: string, onchange?: (checked: boolean) => void, class?: string }}
   */
  let {
    checked = $bindable(false),
    indeterminate = $bindable(false),
    label,
    hideLabel = false,
    note,
    name,
    value,
    disabled = false,
    reason,
    onchange,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const on = $derived(checked || indeterminate);
</script>

<label data-el="kiste/checkbox" style:width={hideLabel ? 'auto' : undefined} class={[CHOICE_ROW, hideLabel ? 'grid-cols-[auto]' : 'grid-cols-[auto_minmax(0,1fr)]', className]}>
  <input
    type="checkbox"
    class={VISUALLY_HIDDEN}
    bind:checked
    bind:indeterminate
    {name}
    {value}
    {disabled}
    aria-describedby={disabled && reason ? `grund-${uid}` : undefined}
    onchange={() => onchange?.(checked)}
  />
  <span class={[BOX, on ? BOX_ON : BOX_OFF]} aria-hidden="true"><Icon name={indeterminate ? 'minus' : 'check'} /></span>
  <span class={hideLabel ? VISUALLY_HIDDEN : CHOICE_TEXT}>
    <span>{label}</span>
    {#if note}<small class={CHOICE_NOTE}>{note}</small>{/if}
  </span>
</label>
{#if disabled && reason}<DisabledReason id="grund-{uid}" text={reason} />{/if}
