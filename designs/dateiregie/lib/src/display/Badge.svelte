<script>
  // dateiregie/badge - Schildchen (Vorgabe A8, Grundform): getönte weiche Fläche, Schrift und Symbol in voller Farbe,
  // 24 px hoch, Ecke 3 px, 13 px 600. Töne neutral, akzent, gut, warn, gefahr, info und ring (nur Innenlinie, leise).
  // Für feste Zustände der Arbeit gibt es StateBadge, für Dateiarten FileKindBadge.
  // surface setzt den Grund --dr-flaeche statt der Tönung (Schildchen auf getönter Fläche, etwa der empfohlenen Preistafel).
  import Icon from '../foundations/Icon.svelte';
  import { BADGE_BASE, BADGE_TONES, BADGE_SURFACE_TONES } from './classes.js';

  /**
   * @type {{ tone?: 'neutral' | 'akzent' | 'gut' | 'warn' | 'gefahr' | 'info' | 'ring', icon?: string,
   *   surface?: boolean, title?: string, class?: string, children: import('svelte').Snippet }}
   */
  let { tone = 'neutral', icon, surface = false, title, class: className = '', children } = $props();
</script>

<span data-el="dateiregie/badge" {title} class={[BADGE_BASE, surface ? BADGE_SURFACE_TONES[tone] : BADGE_TONES[tone], className]}>
  {#if icon}<Icon name={icon} />{/if}
  {@render children()}
</span>
