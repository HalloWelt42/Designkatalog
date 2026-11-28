<script>
  // dateiregie/backdrop - Abdunkeln hinter Fenster und Schublade (1.8, Festlegung 7.4): Hell rgba(31, 28, 24, 0.45),
  // Dunkel Schwarz 60 %. Ohne Bewegung. Klick ruft onclick (Schublade schließt, Fenster nicht).
  // Fest über dem Fenster; mit contained im nächsten positionierten Vorfahren (Musterfläche, Telefonrahmen).
  import { BACKDROP, LAYER } from './classes.js';

  /** @type {{ layer?: 'window' | 'sheet', contained?: boolean, onclick?: () => void, class?: string }} */
  let { layer = 'window', contained = false, onclick, class: className = '' } = $props();
</script>

<!-- Schließen per Tastatur übernimmt das Fenster (Escape); das Abdunkeln ist nur eine Fläche für den Zeiger -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
  data-el="dateiregie/backdrop"
  aria-hidden="true"
  {onclick}
  class={[contained ? 'absolute' : 'fixed', 'inset-0', layer === 'sheet' ? LAYER.sheetBackdrop : LAYER.backdrop, BACKDROP, className]}
></div>
