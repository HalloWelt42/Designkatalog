<script>
  // atelier/badge - Marke (E6 Ortmarke im Maß der Werkbank): 16 px, 11 px 600, Ecke 2 px, Fläche 14 % der Farbe auf
  // --at-flaeche, Schrift in voller Farbe. Töne neutral, akzent, flieder (alles über die Leitstelle), gut, warn,
  // gefahr, info. plain zeigt nur Symbol und Wort ohne Fläche (.ort: "Im Browser" leise, "Leitstelle" in Flieder).
  import Icon from '../foundations/Icon.svelte';
  import { BADGE_BASE, BADGE_TONES, BADGE_PLAIN, BADGE_PLAIN_TONES } from './classes.js';

  /**
   * @type {{ tone?: 'neutral' | 'akzent' | 'flieder' | 'gut' | 'warn' | 'gefahr' | 'info', icon?: string, plain?: boolean,
   *   title?: string, class?: string, children: import('svelte').Snippet }}
   */
  let { tone = 'neutral', icon, plain = false, title, class: className = '', children } = $props();
</script>

<span data-el="atelier/badge" {title} class={[plain ? [BADGE_PLAIN, BADGE_PLAIN_TONES[tone]] : [BADGE_BASE, BADGE_TONES[tone]], className]}>
  {#if icon}<Icon name={icon} />{/if}
  {@render children()}
</span>
