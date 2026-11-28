<script>
  // atelier/status-item - Teil der Statuszeile (B12 .wb-status > span): volle Höhe, Innenrand 0 10 px, Linie rechts
  // --at-rand, Symbol und Wort mit 6 px Lücke, Werte in Chakra Petch (STATUS_VALUE). tone lauf färbt einen laufenden
  // Auftrag in Flieder (über die Leitstelle), warn und gefahr gestörte Verbindungen. prio nebensache und mittel
  // dürfen bei Platzmangel wegfallen (erst nebensache), immer bleibt stehen.
  import Icon from '../foundations/Icon.svelte';
  import { STATUS_ITEM, STATUS_TONES } from './classes.js';

  /**
   * @type {{ icon?: string, tone?: 'normal' | 'hinweis' | 'lauf' | 'warn' | 'gefahr', prio?: 'immer' | 'mittel' | 'nebensache',
   *   title?: string, class?: string, children: import('svelte').Snippet }}
   */
  let { icon, tone = 'normal', prio = 'immer', title, class: className = '', children } = $props();
</script>

<span data-el="atelier/status-item" data-prio={prio === 'immer' ? undefined : prio} {title} class={[STATUS_ITEM, STATUS_TONES[tone], className]}>
  {#if icon}<Icon name={icon} />{/if}{@render children()}
</span>
