<script>
  // kiste/amount-field - Mengenfeld (B4, C3 .r-mengenfeld): Zahl und Einheit als ein Baustein. Telefon: die Zahl füllt,
  // die Einheit steht mindestens 112 breit auf Papier weich mit Chevron und öffnet ein Wahl-Blatt; Rechner: Zahl 112
  // breit, die Einheit als Auswahl daneben füllt. Zahl rechtsbündig mit Tabellenziffern und deutschem Komma.
  import Input from './Input.svelte';
  import Select from './Select.svelte';
  import { getField } from './context.js';

  /**
   * @type {{ amount?: string, unit?: string, units: { value: string, label: string, note?: string }[], label?: string,
   *   unitLabel?: string, invalid?: boolean, disabled?: boolean, presentation?: 'auto' | 'list' | 'sheet', class?: string }}
   */
  let {
    amount = $bindable(''),
    unit = $bindable(),
    units,
    label = 'Menge',
    unitLabel = 'Einheit',
    invalid,
    disabled,
    presentation = 'auto',
    class: className = '',
  } = $props();

  const field = getField();
  const uid = $props.id();
</script>

<div data-el="kiste/amount-field" class={['grid min-w-0 grid-cols-(--ki-mengenfeld-spalten) gap-2', className]}>
  <Input bind:value={amount} align="end" inputmode="decimal" aria-label={field ? undefined : label} {invalid} {disabled} />
  <Select
    bind:value={unit}
    options={units}
    label={unitLabel}
    title={unitLabel}
    tone="unit"
    id="einheit-{uid}"
    {invalid}
    {disabled}
    {presentation}
  />
</div>
