<script>
  // atelier/button-group - Knopfreihe oder Knopfgruppe (A3 .be-gruppe, B2 .profilwahl). Ohne joined stehen Knöpfe mit
  // 6 px Lücke nebeneinander und brechen um (Dialogfuß: Abbrechen, Hauptknopf zuletzt). joined fügt kleine Knöpfe zu
  // einer Gruppe, die sich den Rand teilt und mit 2 px Zeilenabstand umbricht. Mit label eine benannte Gruppe;
  // arrows lässt Pfeiltasten durch die Knöpfe wandern (nur ein Knopf in der Tab-Folge). Einfachwahl ist das Segment.
  import { BUTTON_ROW, BUTTON_JOINED } from './classes.js';
  import { roving } from '../helpers/roving.js';

  /**
   * @type {{ label?: string, joined?: boolean, align?: 'start' | 'end' | 'between', arrows?: boolean, class?: string,
   *   children: import('svelte').Snippet }}
   */
  let { label, joined = false, align = 'start', arrows = false, class: className = '', children } = $props();

  const alignCls = { start: 'justify-start', end: 'justify-end', between: 'justify-between' };
  /** @param {HTMLElement} node @param {boolean} on */
  const arrowKeys = (node, on) => (on ? roving(node, { selector: 'button, a[href]' }) : undefined);
</script>

<div
  data-el="atelier/button-group"
  role={arrows ? 'toolbar' : label ? 'group' : undefined}
  aria-label={label}
  use:arrowKeys={arrows}
  class={[joined ? BUTTON_JOINED : BUTTON_ROW, alignCls[align], className]}
>
  {@render children()}
</div>
