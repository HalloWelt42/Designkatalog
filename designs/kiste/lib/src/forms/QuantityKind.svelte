<script>
  // kiste/quantity-kind - Mengenart-Wahl (r07 "Menge und Einheit"): wie gezählt wird, als Wahlreihe Stück, Packung,
  // Lose Menge (radiogroup, Pfeiltasten wählen sofort). Darunter steht in Worten, was die Wahl bedeutet ("Gezählt
  // wird in Packungen mit Inhalt"), und der Inhalt (children) zeigt die Felder, die zur Wahl gehören (Packung heißt,
  // Inhalt je Packung). options ist einstellbar; jede Wahl trägt ihren Satz in note.
  import Segmented from '../actions/Segmented.svelte';
  import FieldMessage from './FieldMessage.svelte';

  /**
   * @type {{ value?: string, options?: { value: string, label: string, note: string, icon?: string }[], label?: string,
   *   onchange?: (value: string) => void, class?: string, children?: import('svelte').Snippet<[string]> }}
   */
  let {
    value = $bindable('packung'),
    options = [
      { value: 'stueck', label: 'Stück', icon: 'cube', note: 'Gezählt wird in einzelnen Stücken.' },
      { value: 'packung', label: 'Packung', icon: 'box', note: 'Gezählt wird in Packungen mit Inhalt.' },
      { value: 'lose', label: 'Lose Menge', icon: 'scale-balanced', note: 'Gemessen wird eine lose Menge, etwa nach Gewicht.' },
    ],
    label = 'Mengenart',
    onchange,
    class: className = '',
    children,
  } = $props();

  const chosen = $derived(options.find((o) => o.value === value));
</script>

<div data-el="kiste/quantity-kind" class={['grid min-w-0 justify-items-start gap-2', className]}>
  <Segmented {label} bind:value {onchange} options={options.map((o) => ({ value: o.value, label: o.label, icon: o.icon, title: o.note }))} />
  {#if chosen}<FieldMessage tone="hint" text={chosen.note} />{/if}
  {#if children}<div class="grid w-full min-w-0 gap-3">{@render children(value)}</div>{/if}
</div>
