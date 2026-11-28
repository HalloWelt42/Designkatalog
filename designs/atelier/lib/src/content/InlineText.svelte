<script>
  // atelier/inline-text - Auszeichnungen im Text (1.8): zahl (Chakra Petch, feste Ziffernbreiten, kein Umbruch), taste
  // (Kürzel als Text leise), leise (11,5 px), einheit, stark (600), ort (Rechenort Leitstelle in Flieder), markiert
  // (Fläche --at-wahl), entfernt (durchgestrichen leise) und neu (getönter Grund --at-gut-weich). Jede Art wählt das
  // passende Element (strong, mark, del, ins, small, kbd).
  import { NUMERIC, SHORTCUT, QUIET, UNIT } from '../foundations/classes.js';

  /**
   * @type {{ variant: 'zahl' | 'taste' | 'leise' | 'einheit' | 'stark' | 'ort' | 'markiert' | 'entfernt' | 'neu',
   *   class?: string, children: import('svelte').Snippet }}
   */
  let { variant, class: className = '', children } = $props();

  const looks = {
    zahl: { tag: 'span', cls: `${NUMERIC} whitespace-nowrap` },
    taste: { tag: 'kbd', cls: SHORTCUT },
    leise: { tag: 'small', cls: QUIET },
    einheit: { tag: 'span', cls: UNIT },
    stark: { tag: 'strong', cls: 'font-semibold text-at-text' },
    ort: { tag: 'span', cls: 'text-at-status whitespace-nowrap text-at-flieder' },
    markiert: { tag: 'mark', cls: 'bg-at-wahl px-at-l2 text-at-text' },
    entfernt: { tag: 'del', cls: 'text-at-text-3 line-through' },
    neu: { tag: 'ins', cls: 'bg-at-gut-weich px-at-l2 text-at-text no-underline' },
  };
  const look = $derived(looks[variant]);
</script>

<svelte:element this={look.tag} data-el="atelier/inline-text" class={[look.cls, className]}>{@render children()}</svelte:element>
