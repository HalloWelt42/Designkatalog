<script>
  // mirage/overlay-close - Schließen-Taste oben rechts in Dialog und Schublade (Vorlage A13):
  // graues Kreuz, beim Überfahren heller Grund und dunkleres Kreuz.
  import Icon from '../icons/Icon.svelte';
  import { CLOSE_BUTTON, FOCUS_RING } from './classes.js';

  /** @type {{ label?: string, onclick?: () => void, class?: string }} */
  let { label = 'Schließen', onclick, class: className = '' } = $props();
</script>

<button type="button" data-el="mirage/overlay-close" class={[CLOSE_BUTTON, FOCUS_RING, className]} aria-label={label} title={label} {onclick}>
  <span class="grid size-3 place-items-center" aria-hidden="true"><Icon name="xmark" class="text-xs" /></span>
</button>
