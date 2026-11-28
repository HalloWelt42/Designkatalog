<script>
  // kiste/entry-list - Liste von Einträgen (B10 .h-liste, C13 .r-kompakt): variant zeilen (jede Zeile eine eigene
  // Karte, 8 px Lücke; Handy und Tablet) oder kompakt (eine Zeile je Eintrag, 36 hoch, Erscheinungsbild 24, dicht in
  // einem Rahmen; Rechner). Die Zeilen (EntryRow) lesen die Art aus dem Zusammenhang und werden Listenpunkte.
  import { setContext } from 'svelte';
  import { LIST_VARIANTS } from './classes.js';

  /** @type {{ variant?: 'zeilen' | 'kompakt', label?: string, class?: string, children: import('svelte').Snippet }} */
  let { variant = 'zeilen', label, class: className = '', children } = $props();

  setContext('kiste-eintragsliste', {
    get variant() {
      return variant;
    },
  });
</script>

<ul data-el="kiste/entry-list" aria-label={label} class={[LIST_VARIANTS[variant], className]}>
  {@render children()}
</ul>
