<script>
  // kiste/selection-bar - Auswahlleiste (C27, B27): erscheint bei Mehrfachauswahl als Tintenband; links die Zahl
  // ("2 ausgewählt", 600, Live-Region), rechts die Handlungen (Snippet actions: Knöpfe mit onInk="flaeche" und
  // size sm) und "Auswahl aufheben" (onclear). Ersatz 1.15: Knöpfe ohne Rand auf der Fläche --ki-auf-tinte-flaeche.
  // Ecke 4, Innenrand 8 / 8 / 8 / 16, Schrift klein. Eine umbrechende Zeile: passt alles, steht es nebeneinander,
  // sonst rücken die Knöpfe unter die Zahl; unter 30rem (Telefon im Fuß der Hülle, große Schrift) füllen sie die Zeile und
  // brechen um. Ort: am Rechner über dem Inhalt (haftend), am Telefon im Fuß. Ohne Auswahl blendet die Seite sie aus.
  import Button from './Button.svelte';
  import { SELECTION_BAR, SELECTION_BAR_COUNT, SELECTION_BAR_ACTIONS } from './classes.js';

  /**
   * @type {{ count: number, text?: string, label?: string, clearLabel?: string, onclear?: () => void, class?: string,
   *   actions?: import('svelte').Snippet }}
   */
  let { count, text, label = 'Auswahl', clearLabel = 'Auswahl aufheben', onclear, class: className = '', actions } = $props();
</script>

<div data-el="kiste/selection-bar" role="region" aria-label={label} class={['@container min-w-0', className]}>
  <div class={SELECTION_BAR}>
    <strong class={SELECTION_BAR_COUNT} aria-live="polite">{text ?? `${count.toLocaleString('de-DE')} ausgewählt`}</strong>
    <div class={SELECTION_BAR_ACTIONS}>
      {@render actions?.()}
      {#if onclear}<Button onInk="flaeche" size="sm" icon="xmark" onclick={onclear}>{clearLabel}</Button>{/if}
    </div>
  </div>
</div>
