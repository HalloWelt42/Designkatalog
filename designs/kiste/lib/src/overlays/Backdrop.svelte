<script>
  // kiste/backdrop - Schleier hinter Blatt, Fenster und Schublade (.h-schleier, .r-schleier): Hell Tinte 45 %, Dunkel
  // Schwarz 60 %, Ebene 20, ohne Bewegung. onclick schließt ein Halbblatt oder eine Schublade (das Fenster nicht).
  // contained legt ihn in eine Musterfläche statt über das ganze Fenster.
  import { LAYER, BACKDROP } from './classes.js';

  /** @type {{ contained?: boolean, onclick?: () => void, class?: string }} */
  let { contained = false, onclick, class: className = '' } = $props();
</script>

<!-- Klick auf den Schleier ist nur Abkürzung; Schließen und Esc sind die bedienbaren Wege -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div data-el="kiste/backdrop" aria-hidden="true" {onclick} class={[contained ? 'absolute' : 'fixed', LAYER.backdrop, BACKDROP, className]}></div>
