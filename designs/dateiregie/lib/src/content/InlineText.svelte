<script>
  // dateiregie/inline-text - Auszeichnungen im Text (Vorgabe 1.9): stark, Zahl (Chakra Petch), Code und Pfad,
  // Nebentext, leise, Problem in Gefahrfarbe, Platzhalter wie {name} in Code und Akzent, Treffer, betont, gestrichen.
  // Zahlen und Platzhalter brechen nie um, Pfade an jeder Stelle.
  import { INLINE } from './classes.js';

  /**
   * @type {{ variant?: 'strong' | 'zahl' | 'code' | 'klein' | 'leise' | 'problem' | 'platzhalter' | 'treffer' | 'em' | 'del',
   *   class?: string, children: import('svelte').Snippet }}
   */
  let { variant = 'strong', class: className = '', children } = $props();

  const tags = { strong: 'strong', zahl: 'span', code: 'code', klein: 'small', leise: 'span', problem: 'span', platzhalter: 'code', treffer: 'mark', em: 'em', del: 'del' };
</script>

<svelte:element this={tags[variant]} data-el="dateiregie/inline-text" class={[INLINE[variant], className]}>{@render children()}</svelte:element>
