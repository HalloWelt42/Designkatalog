<script>
  // dateiregie/blockquote - Zitat (Vorgabe 4, ergänzt): Bereichsfläche mit 1 px Rand und Ecke 4 px, Text in
  // Grundschrift, Quelle darunter als Nebentext. Keine Seitenlinie, keine Anführungszeichengrafik.
  import { QUOTE } from './classes.js';

  /** @type {{ cite?: string, source?: string, class?: string, children: import('svelte').Snippet }} */
  let { cite, source, class: className = '', children } = $props();
</script>

<figure data-el="dateiregie/blockquote" class={[QUOTE, className]}>
  <blockquote class="m-0 text-dr-gross text-dr-text" {cite}>{@render children()}</blockquote>
  {#if source}<figcaption class="dr-klein">{source}</figcaption>{/if}
</figure>
