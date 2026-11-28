<script>
  // strukturblick/kbd - Tastenkappe (Vorgabe A3, .taste): eingelassen, Ecke 3 px, Mono in Etikettgröße.
  // Mehrteilige Kürzel (keys) stehen als eigene Kappen mit 3 px Abstand und brechen nie um. label wird Vorlesertext.
  import { KBD } from './classes.js';

  /** @type {{ keys?: string[], label?: string, class?: string, children?: import('svelte').Snippet }} */
  let { keys, label, class: className = '', children } = $props();
</script>

{#if keys}
  <span data-el="strukturblick/kbd" class={['inline-flex shrink-0 items-center gap-[3px] whitespace-nowrap', className]} title={label}>
    {#each keys as key, i (i)}<kbd class={KBD}>{key}</kbd>{/each}
    {#if label}<span class="sb-nur-vorleser">{label}</span>{/if}
  </span>
{:else}
  <kbd data-el="strukturblick/kbd" class={[KBD, className]} title={label}>{@render children?.()}</kbd>
{/if}
