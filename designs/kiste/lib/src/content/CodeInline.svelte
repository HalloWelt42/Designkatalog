<script>
  // kiste/code-inline - Code im Text (A6): Mono 0,9em auf Papier tief, Ecke 2, ohne Rand; bricht nie mitten um.
  // Für Kennungen eines Eintrags (T9B5) dient der Code-Stempel der Gruppe display.
  import { CODE_INLINE } from './classes.js';

  /** @type {{ class?: string, children: import('svelte').Snippet }} */
  let { class: className = '', children } = $props();
</script>

<code data-el="kiste/code-inline" class={[CODE_INLINE, 'whitespace-nowrap', className]}>{@render children()}</code>
