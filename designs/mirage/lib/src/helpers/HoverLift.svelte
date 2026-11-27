<script>
  // mirage/hover-lift - Bewegung beim Überfahren aus der Vorlage, bei reduzierter Bewegung ohne Verschiebung:
  // lift: 2 px nach oben in 200 ms (Partnerkarte), lift-lg: 4 px mit shadow-lg in 300 ms (Hilfe-Karte),
  // scale: auf 105 % in 200 ms (Chip-Link), nudge: Kind rückt 4 px nach rechts, wenn die Gruppe überfahren wird (Pfeil).
  import { HOVER_LIFT, HOVER_LIFT_LG, HOVER_SCALE, HOVER_NUDGE } from './classes.js';

  /** @type {{ variant?: 'lift' | 'lift-lg' | 'scale' | 'nudge', as?: string, class?: string, children: import('svelte').Snippet }} */
  let { variant = 'lift', as = 'div', class: className = '', children } = $props();

  const motions = { lift: HOVER_LIFT, 'lift-lg': HOVER_LIFT_LG, scale: HOVER_SCALE, nudge: HOVER_NUDGE };
  const ids = { lift: 'mirage/hover-lift', 'lift-lg': 'mirage/hover-lift-lg', scale: 'mirage/hover-scale', nudge: 'mirage/hover-nudge' };
</script>

<svelte:element this={as} data-el={ids[variant]} class={[motions[variant], variant === 'nudge' ? 'inline-block' : '', className]}>
  {@render children()}
</svelte:element>
