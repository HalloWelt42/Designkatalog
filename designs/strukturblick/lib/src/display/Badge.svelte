<script>
  // strukturblick/badge - Abzeichen (Vorgabe A6): kleine deckende Marke ohne Ecken und Rand.
  // Töne accent (Format, Art, Vorschlag), second (erkanntes Muster), good, warn, error (Zustand), null (leer, 0 weg).
  // Symbol vorn optional. Die Schrift erbt die Umgebung (im Baum Mono), font setzt sie fest.
  import Icon from '../foundations/Icon.svelte';
  import { BADGE_BASE, BADGE_TONES, BADGE_FONTS } from './classes.js';

  /**
   * @type {{ tone?: 'accent' | 'second' | 'good' | 'warn' | 'error' | 'null', icon?: string, font?: 'inherit' | 'sans' | 'mono',
   *   title?: string, class?: string, children: import('svelte').Snippet }}
   */
  let { tone = 'accent', icon, font = 'inherit', title, class: className = '', children } = $props();
</script>

<span data-el="strukturblick/badge" {title} class={[BADGE_BASE, BADGE_TONES[tone], BADGE_FONTS[font], className]}>
  {#if icon}<Icon name={icon} />{/if}
  {@render children()}
</span>
