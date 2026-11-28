<script>
  // atelier/code-inline - Code im Text (Vorgabe 4 code-inline): Systemschrift für Code in 0,92 em, Innenrand 0 4 px auf
  // --at-feld mit 1 px Rand, ohne Ecke; Kennungen, Pfade und Befehle brechen nicht um (lang = Pfad bricht an jeder
  // Stelle um).
  import { CODE_INLINE } from './classes.js';

  /** @type {{ wrap?: boolean, class?: string, children: import('svelte').Snippet }} */
  let { wrap = false, class: className = '', children } = $props();
</script>

<code data-el="atelier/code-inline" class={[CODE_INLINE, wrap && 'whitespace-normal at-umbruch', className]}>{@render children()}</code>
