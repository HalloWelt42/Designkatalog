<script>
  // atelier/scrollbars - Rollbereich mit den Rollleisten der Werkbank (G6): schmal 10 px (mal Schriftfaktor), Spur
  // --at-grund, Griff --at-flaeche-2 mit 2 px Rand in Grundfarbe, beim Überfahren --at-hover, keine Pfeile. axis wählt
  // die Richtung (y, x oder beide); variant versteckt blendet die Leisten aus (Werkzeugspalte), gerollt wird weiter mit
  // Rad, Tasten und Wischen. Der Bereich ist mit der Tastatur erreichbar (Pfeile, Bild auf und ab); sein Fokus zeigt
  // sich als dunklerer Griff, nie als Ring. Höhe und Breite bestimmt der Aufrufer (class).
  import { SCROLLBARS, SCROLLBARS_HIDDEN } from './classes.js';

  /**
   * @type {{ axis?: 'y' | 'x' | 'both', variant?: 'schmal' | 'versteckt', label: string, class?: string,
   *   children: import('svelte').Snippet }}
   */
  let { axis = 'y', variant = 'schmal', label, class: className = '', children } = $props();

  const axes = { y: 'overflow-x-hidden overflow-y-auto', x: 'overflow-x-auto overflow-y-hidden', both: 'overflow-auto' };
</script>

<!-- Rollbereiche sind mit der Tastatur erreichbar (Pfeile, Bild auf und ab) -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
  data-el="atelier/scrollbars"
  role="region"
  aria-label={label}
  tabindex="0"
  class={['min-h-0 min-w-0 outline-none', axes[axis], variant === 'versteckt' ? SCROLLBARS_HIDDEN : SCROLLBARS, className]}
>
  {@render children()}
</div>
