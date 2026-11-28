<script>
  // Musterblock im Kitchensink: Name, deutscher Name, Kennung (kopierbar), Beschreibung, Beispiel.
  // Die Musterfläche hat den Seitengrund der Werkbank (--at-grund, Lehre 3), damit Tafeln und Leisten sich wie in der
  // App abheben. bleed nimmt den Innenrand weg (Leisten über die ganze Breite).
  import { Button } from '@designkatalog/atelier';
  import { byId, anchorFor } from './registry.js';

  /** @type {{ id: string, bleed?: boolean, children: import('svelte').Snippet }} */
  let { id, bleed = false, children } = $props();

  const entry = $derived(byId.get(id));
  let copied = $state(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(id);
      copied = true;
      setTimeout(() => (copied = false), 1600);
    } catch {
      copied = false;
    }
  }
</script>

<section id={anchorFor(id)} class="scroll-mt-24">
  <header class="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
    <h3 class="text-[1rem] font-semibold">{entry?.name ?? id}</h3>
    <span class="text-at-basis text-at-text-2">{entry?.de}</span>
    <Button size="sm" variant="quiet" class="ml-auto self-center font-at-code" title="Kennung kopieren" onclick={copy}>
      {copied ? 'kopiert' : id}
    </Button>
  </header>
  {#if entry?.summary}
    <p class="mb-3 max-w-[75ch] text-at-basis text-at-text-2">{entry.summary}</p>
  {/if}
  <div class={['bg-at-grund shadow-[0_0_0_1px_var(--at-rand)]', !bleed && 'p-6']}>
    {@render children()}
  </div>
</section>
