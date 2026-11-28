<script>
  // kiste/counter - Zahl mit Tabellenziffern: Anzahl in Navigation und Baum (tone leise: Mono klein, --ki-tinte-leise),
  // in Pille und Wahl (tone pille: 600 mit 80 % Deckkraft), stark (600 in Tinte) oder wie die Umgebung; marke ist die
  // Zahl ungelesen als runde Tintenmarke (an Reitern, der unteren Leiste und Zeilen), marke-auf-tinte dieselbe auf Tinte.
  // Zahlen erscheinen mit deutschem Tausenderpunkt und brechen nie um. label ergänzt für Vorleser, was gezählt wird.
  import { COUNTER_BASE, COUNTER_TONES } from './classes.js';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';

  /** @type {{ value: number | string, tone?: 'inherit' | 'leise' | 'pille' | 'stark' | 'marke' | 'marke-auf-tinte', label?: string, class?: string }} */
  let { value, tone = 'inherit', label, class: className = '' } = $props();

  const text = $derived(typeof value === 'number' ? value.toLocaleString('de-DE') : value);
</script>

<span data-el="kiste/counter" title={label} class={[COUNTER_BASE, COUNTER_TONES[tone], className]}>
  {text}{#if label}<span class={VISUALLY_HIDDEN}> {label}</span>{/if}
</span>
