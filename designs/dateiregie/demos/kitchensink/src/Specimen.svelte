<script>
  // Musterblock im Kitchensink: Name, deutscher Name, Kennung (kopierbar), Beschreibung, Beispiel.
  // Die Musterfläche hat den Seitengrund der Vorlage (--dr-hg, Lehre 3), damit Tafeln sich wie in der App abheben.
  import { Button } from '@designkatalog/dateiregie';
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
    <h3 class="text-dr-titel font-bold">{entry?.name ?? id}</h3>
    <span class="text-dr-klein text-dr-text-2">{entry?.de}</span>
    <Button size="sm" variant="quiet" class="ml-auto self-center dr-code" title="Kennung kopieren" onclick={copy}>
      {copied ? 'kopiert' : id}
    </Button>
  </header>
  {#if entry?.summary}
    <p class="mb-3 max-w-[75ch] text-dr-klein text-dr-text-2">{entry.summary}</p>
  {/if}
  <div class={['rounded-dr-r3 border border-dr-rand bg-dr-hg', !bleed && 'p-6']}>
    {@render children()}
  </div>
</section>
