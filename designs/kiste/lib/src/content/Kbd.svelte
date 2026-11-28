<script>
  // kiste/kbd - Taste (Abschnitt 4): Mono 0,8em 600 auf Papier tief, Ecke 2, ohne Rand. keys setzt eine Folge
  // zusammen ("Strg" + "K"), mit plus dazwischen leise; ohne keys der Inhalt. Bricht nie mitten um.
  import { KBD } from './classes.js';

  /** @type {{ keys?: string[], class?: string, children?: import('svelte').Snippet }} */
  let { keys, class: className = '', children } = $props();
</script>

{#if keys}
  <kbd data-el="kiste/kbd" class={['inline-flex items-baseline gap-1 whitespace-nowrap font-ki-code', className]}>
    {#each keys as key, i (i)}{#if i > 0}<span class="text-[0.8em] text-ki-tinte-leise" aria-hidden="true">+</span>{/if}<kbd class={KBD}>{key}</kbd>{/each}
  </kbd>
{:else}
  <kbd data-el="kiste/kbd" class={[KBD, className]}>{@render children?.()}</kbd>
{/if}
