<script>
  // kiste/button-group - Knopfreihe: Knöpfe mit 8 px Abstand, brechen um, wenn das Feld schmal wird (.r-seitenkopf-
  // aktionen, Fensterfuß rechtsbündig: still, Nebenknopf, Hauptknopf). layout split teilt in zwei gleich breite
  // Spalten (h-fuss.zweigeteilt: links Nebenknopf, rechts Hauptknopf), column stellt untereinander.
  // Mit label eine benannte Gruppe; arrows lässt Pfeiltasten durch die Knöpfe wandern (Werkzeugleiste).
  import { BUTTON_ROW, BUTTON_SPLIT, BUTTON_COLUMN } from './classes.js';
  import { roving } from '../helpers/roving.js';

  /**
   * @type {{ label?: string, layout?: 'row' | 'split' | 'column', align?: 'start' | 'end' | 'between', arrows?: boolean,
   *   class?: string, children: import('svelte').Snippet }}
   */
  let { label, layout = 'row', align = 'start', arrows = false, class: className = '', children } = $props();

  const alignCls = { start: 'justify-start', end: 'justify-end', between: 'justify-between' };
  const layouts = { row: BUTTON_ROW, split: BUTTON_SPLIT, column: BUTTON_COLUMN };
  /** @param {HTMLElement} node @param {boolean} on */
  const arrowKeys = (node, on) => (on ? roving(node, { selector: 'button:not([disabled]), a[href]', orientation: layout === 'column' ? 'vertical' : 'horizontal' }) : undefined);
</script>

<div
  data-el="kiste/button-group"
  role={arrows ? 'toolbar' : label ? 'group' : undefined}
  aria-label={label}
  use:arrowKeys={arrows}
  class={[layouts[layout], layout === 'row' && alignCls[align], className]}
>
  {@render children()}
</div>
