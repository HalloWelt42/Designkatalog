<script>
  // dateiregie/code-inline - Code im Fließtext (Vorgabe 1.9, .code mit Grund): Systemschrift für Code 13 px auf
  // --dr-flaeche-2, Ecke 3 px, Innenrand 4 px. Lange Pfade brechen an jeder Stelle um, statt überzulaufen.
  import { CODE_INLINE } from './classes.js';

  /** @type {{ class?: string, children: import('svelte').Snippet }} */
  let { class: className = '', children } = $props();
</script>

<code data-el="dateiregie/code-inline" class={[CODE_INLINE, className]}>{@render children()}</code>
