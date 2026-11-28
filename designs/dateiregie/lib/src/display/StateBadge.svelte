<script>
  // dateiregie/state-badge - Schildchen für einen Zustand der Arbeit (Vorgabe A8): Ton, Symbol und Wort stehen je
  // Zustand fest (zustaende.js): gleich, bereit, bestaetigt, konflikt, unklar, zwischen, offen, hand, modell,
  // ausgelassen, geplant. label ersetzt das Wort (etwa "Alter Name zurück"), die Farbe bleibt.
  import Icon from '../foundations/Icon.svelte';
  import { BADGE_BASE, BADGE_TONES } from './classes.js';
  import { ZUSTAENDE } from './zustaende.js';

  /** @type {{ state?: import('./zustaende.js').Zustand, label?: string, class?: string }} */
  let { state = 'gleich', label, class: className = '' } = $props();

  const info = $derived(ZUSTAENDE[state] ?? ZUSTAENDE.gleich);
</script>

<span data-el="dateiregie/state-badge" class={[BADGE_BASE, BADGE_TONES[info.tone], className]}>
  <Icon name={info.icon} />{label ?? info.label}
</span>
