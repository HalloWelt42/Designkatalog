<script>
  // strukturblick/backdrop - Abdunkeln hinter Überlagerungen (Vorgabe H1, D4, I4). page: Seitenfarbe 72 % deckend
  // (Blatt, Dialog, Schublade); filter: ohne eigene Farbe, Hintergrund auf Helligkeit 55 % und Sättigung 70 %
  // (Befehlspalette); phone: Schwarz 42 % in beiden Themen (Blatt am Telefon). Klick ruft onclick (schließen).
  // fixed über dem Fenster, mit contained im nächsten positionierten Vorfahren (Musterfläche, Telefon).
  import { BACKDROP, LAYER } from './classes.js';

  /** @type {{ variant?: 'page' | 'filter' | 'phone', contained?: boolean, onclick?: () => void, class?: string }} */
  let { variant = 'page', contained = false, onclick, class: className = '' } = $props();
</script>

<!-- Schließen per Tastatur übernimmt das Fenster (Escape); das Abdunkeln ist nur eine Fläche für den Zeiger -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
  data-el="strukturblick/backdrop"
  aria-hidden="true"
  {onclick}
  class={[contained ? 'absolute' : 'fixed', 'inset-0', variant === 'phone' ? LAYER.phoneBackdrop : LAYER.backdrop, BACKDROP[variant], className]}
></div>
