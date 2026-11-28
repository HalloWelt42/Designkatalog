<script>
  // dateiregie/heading - Überschrift der Vorlage (Vorgabe 4, headings): Ebene 1 Seitentitel 20 px 700 (B7, H2),
  // Ebene 2 Fenstertitel 16 px 700 (G1), Ebene 3 Tafeltitel als Etikett 13 px 600 Nebentext mit Symbol (B8),
  // Ebene 4 tiefer 14 px 600. Keine Großbuchstaben, kein Sperren. as wählt das Element, die Gestalt folgt level.
  import Icon from '../foundations/Icon.svelte';
  import { HEADING_LEVELS } from './classes.js';

  /**
   * @type {{ level?: 1 | 2 | 3 | 4, as?: string, icon?: string, iconVariant?: 'solid' | 'regular', id?: string,
   *   class?: string, children: import('svelte').Snippet }}
   */
  let { level = 1, as, icon, iconVariant = 'solid', id, class: className = '', children } = $props();
</script>

<svelte:element this={as ?? `h${level}`} data-el="dateiregie/heading" {id} class={[HEADING_LEVELS[level], className]}>
  {#if icon}<Icon name={icon} variant={iconVariant} class={level === 3 ? '' : 'mr-2'} />{/if}{@render children()}
</svelte:element>
