<script>
  // kiste/prose - Langtext (A6 .z-hilfetext): größer und luftiger als die Beschriftungen der Oberfläche, 1,0625em mit
  // Zeilenhöhe 1,6, Abstand 0,75em zwischen Blöcken, Zwischentitel in der Titelschrift 600, Listen mit Punkt oder Zahl
  // und 1,4em Einzug, Code in Mono 0,9em, Verweise unterstrichen in Messingschrift, Tabellen in voller Breite mit
  // umbrechenden Zellen. Höchstens 68 Zeichen breit. Inhalt als Kinder (h2, p, ul, ol, table, code).
  import { PROSE } from './classes.js';

  /** @type {{ as?: string, class?: string, children: import('svelte').Snippet }} */
  let { as = 'div', class: className = '', children } = $props();
</script>

<svelte:element this={as} data-el="kiste/prose" class={[PROSE, '[&_p]:m-0', className]}>
  {@render children()}
</svelte:element>
