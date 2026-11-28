<script>
  // dateiregie/kbd - Tastenkürzel (Vorgabe 4, ergänzt): je Taste ein kbd in Chakra Petch 13 px, 20 px hoch, unten
  // 2 px Rand auf der Tafelfläche. Mehrere Tasten stehen dicht nebeneinander (⌘ ⇧ H) oder mit Trenner (Strg + O).
  // Ein Kürzel bricht nie um.
  import { KBD } from './classes.js';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';

  /** @type {{ keys: string[], separator?: string, label?: string, class?: string }} */
  let { keys, separator = '', label, class: className = '' } = $props();
</script>

<span data-el="dateiregie/kbd" class={['inline-flex items-center gap-0.5 align-middle whitespace-nowrap', className]}>
  {#if label}<span class={VISUALLY_HIDDEN}>{label}</span>{/if}
  {#each keys as key, i (i)}
    {#if i > 0 && separator}<span class="px-0.5 text-dr-marke text-dr-text-3" aria-hidden="true">{separator}</span>{/if}
    <kbd class={KBD} aria-hidden={label ? 'true' : undefined}>{key}</kbd>
  {/each}
</span>
