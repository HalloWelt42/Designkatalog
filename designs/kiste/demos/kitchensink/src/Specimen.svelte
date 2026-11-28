<script>
  // Musterblock im Kitchensink: Name, deutscher Name, Kennung (kopierbar), Beschreibung, Beispiel.
  // Die Musterfläche hat den Seitengrund der Vorlage (Papier mit Karoraster, Lehre 3), damit Karten, Kacheln und
  // Flächen in Papier weich sich wie in der App vom Grund abheben.
  import { Button } from '@designkatalog/kiste';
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
    <h3 class="text-ki-titel-2 font-medium">{entry?.name ?? id}</h3>
    <span class="text-ki-klein text-ki-tinte-weich">{entry?.de}</span>
    <Button size="sm" variant="quiet" class="ml-auto self-center font-ki-code" title="Kennung kopieren" onclick={copy}>
      {copied ? 'kopiert' : id}
    </Button>
  </header>
  {#if entry?.summary}
    <p class="mb-3 max-w-[75ch] text-ki-klein text-ki-tinte-weich">{entry.summary}</p>
  {/if}
  <div class={['ki-karo rounded-ki-2 border border-ki-papier-linie', !bleed && 'p-6']}>
    {@render children()}
  </div>
</section>
