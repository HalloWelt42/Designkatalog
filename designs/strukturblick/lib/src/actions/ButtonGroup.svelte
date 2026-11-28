<script>
  // strukturblick/button-group - Knopfreihe (.knopf-reihe): Knöpfe nebeneinander mit 8 px Abstand, brechen um,
  // wenn das Feld schmal wird. Mit label eine benannte Gruppe; arrows lässt Pfeiltasten durch die Knöpfe wandern
  // (Werkzeugleiste, nur ein Knopf in der Tab-Folge). Verbundene Wahl ist die Segmentwahl.
  import { BUTTON_ROW } from './classes.js';
  import { roving } from '../helpers/roving.js';

  /**
   * @type {{ label?: string, align?: 'start' | 'end' | 'between', arrows?: boolean, class?: string, children: import('svelte').Snippet }}
   */
  let { label, align = 'start', arrows = false, class: className = '', children } = $props();

  const alignCls = { start: 'justify-start', end: 'justify-end', between: 'justify-between' };
  /** @param {HTMLElement} node @param {boolean} on */
  const arrowKeys = (node, on) => (on ? roving(node, { selector: 'button:not([disabled]), a[href]' }) : undefined);
</script>

<div
  data-el="strukturblick/button-group"
  role={arrows ? 'toolbar' : label ? 'group' : undefined}
  aria-label={label}
  use:arrowKeys={arrows}
  class={[BUTTON_ROW, alignCls[align], className]}
>
  {@render children()}
</div>
