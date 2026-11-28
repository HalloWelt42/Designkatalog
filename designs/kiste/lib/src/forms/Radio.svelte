<script>
  // kiste/radio - Optionsfeld schlicht (Abschnitt 4 radio): Punkt 24 / 18 mit Text daneben, ohne Karte. Gewählt als
  // gefüllter Kreis in Tinte mit Papierkern (kein Ring um das Feld). Die ganze Zeile ist die Fläche, Fokus färbt sie
  // Messing. Mehrere mit gleichem name bilden eine Gruppe: Pfeiltasten wechseln (RadioGroup ordnet sie an).
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { CHOICE_ROW, CHOICE_TEXT, CHOICE_NOTE } from './classes.js';

  /**
   * @type {{ name: string, value: string, checked?: boolean, label: string, note?: string, disabled?: boolean,
   *   onselect?: (value: string) => void, class?: string }}
   */
  let { name, value, checked = false, label, note, disabled = false, onselect, class: className = '' } = $props();
</script>

<label data-el="kiste/radio" class={[CHOICE_ROW, 'grid-cols-[auto_minmax(0,1fr)]', className]}>
  <input type="radio" class={VISUALLY_HIDDEN} {name} {value} {checked} {disabled} onchange={() => onselect?.(value)} />
  <span class={['ki-punkt', checked && 'ki-punkt-an']} aria-hidden="true"></span>
  <span class={CHOICE_TEXT}>
    <span class={checked ? 'font-semibold' : undefined}>{label}</span>
    {#if note}<small class={CHOICE_NOTE}>{note}</small>{/if}
  </span>
</label>
