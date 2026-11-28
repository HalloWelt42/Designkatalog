<script>
  // dateiregie/lead - Einleitung (Vorgabe 4, lead; wie .titelzeile p und .willkommen p): Grundschrift 16 px in
  // Nebentext, höchstens 65 Zeichen breit, bricht sauber um.
  import { LEAD } from './classes.js';

  /** @type {{ as?: string, class?: string, children: import('svelte').Snippet }} */
  let { as = 'p', class: className = '', children } = $props();
</script>

<svelte:element this={as} data-el="dateiregie/lead" class={[LEAD, className]}>{@render children()}</svelte:element>
