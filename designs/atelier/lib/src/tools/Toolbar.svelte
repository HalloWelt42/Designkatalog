<script>
  // atelier/toolbar - Werkzeugleiste (B4 Optionsleiste, B10 .p-fuss Tafelfuß, rechte Seite der Menüleiste): Knöpfe,
  // Felder und Trenner in einer Zeile mit role toolbar. Pfeiltasten wandern durch die Knöpfe (nur einer liegt in der
  // Tab-Folge), Felder bleiben mit Tab erreichbar. variant leiste ist 36 px auf --at-leiste mit Linie unten, fuss der
  // Tafelfuß (--at-flaeche, Linie oben, rechtsbündig, Lücke 1 px), frei ohne Fläche. Wird es eng oder die Schrift
  // groß, bricht die Leiste um, statt etwas abzuschneiden (Vorgabe 7.13).
  import { roving } from '../helpers/roving.js';
  import { TOOLBAR } from './classes.js';

  /**
   * @type {{ label: string, variant?: 'leiste' | 'fuss' | 'frei', arrows?: boolean, class?: string, children: import('svelte').Snippet, [key: string]: any }}
   */
  let { label, variant = 'leiste', arrows = true, class: className = '', children, ...rest } = $props();

  /** @param {HTMLElement} node @param {boolean} on */
  const arrowKeys = (node, on) => (on ? roving(node, { selector: ':scope button:not([role="radio"]):not([role="tab"])' }) : undefined);
</script>

<div data-el="atelier/toolbar" role="toolbar" aria-label={label} use:arrowKeys={arrows} class={[TOOLBAR[variant], className]} {...rest}>
  {@render children()}
</div>
