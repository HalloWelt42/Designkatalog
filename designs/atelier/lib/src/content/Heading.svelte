<script>
  // atelier/heading - Überschrift im Maß der Werkbank (Vorgabe 4 headings): Stufe 1 Seitentitel 20 px 700, Stufe 2
  // Abschnitt 15 px 600, Stufe 3 Tafel- und Dialogtitel 12,5 px 600 (C1, B13), Stufe 4 Kopfzeile 11 px in
  // Großbuchstaben leise (B3). Alle mal Schriftfaktor. as wählt das Element unabhängig von der Gestalt; icon steht
  // davor in --at-text-2, das Snippet aside rechts (Zusatz, Rechenort). Lange Titel brechen sauber um.
  import Icon from '../foundations/Icon.svelte';
  import { HEADING_LEVELS } from './classes.js';

  /**
   * @type {{ level?: 1 | 2 | 3 | 4, as?: string, icon?: string, id?: string, class?: string,
   *   aside?: import('svelte').Snippet, children: import('svelte').Snippet }}
   */
  let { level = 2, as, icon, id, class: className = '', aside, children } = $props();

  const tag = $derived(as ?? `h${level}`);
</script>

<div data-el="atelier/heading" class={['flex min-w-0 flex-wrap items-baseline gap-x-at-l8 gap-y-at-l2', className]}>
  <svelte:element this={tag} {id} class={['flex min-w-0 items-baseline gap-at-l6 at-umbruch', HEADING_LEVELS[level]]}>
    {#if icon}<Icon name={icon} class="shrink-0 text-[0.9em] text-at-text-2" />{/if}<span class="min-w-0">{@render children()}</span>
  </svelte:element>
  {#if aside}<span class="ml-auto inline-flex items-center gap-at-l4 text-at-status whitespace-nowrap text-at-text-3">{@render aside()}</span>{/if}
</div>
