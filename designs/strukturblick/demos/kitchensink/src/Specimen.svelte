<script>
  // Musterblock im Kitchensink: Name, deutscher Name, Kennung (kopierbar), Beschreibung, Beispiel.
  // Die Musterfläche hat den Seitengrund der Vorlage (Lehre 3), damit Karten und Tafeln sich wie auf der Seite abheben.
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
    <h3 class="m-0 text-sb-titel font-semibold">{entry?.name ?? id}</h3>
    <span class="text-sb-klein text-sb-text-2">{entry?.de}</span>
    <button
      type="button"
      onclick={copy}
      class="ml-auto inline-flex min-h-(--sb-zeile) items-center rounded-sb-knopf border-0 bg-sb-mulde px-2 font-sb-mono text-sb-marke text-sb-text-2 sb-mulde hover:text-sb-text-1 sb-fokus"
      title="Kennung kopieren"
    >
      {copied ? 'kopiert' : id}
    </button>
  </header>
  {#if entry?.summary}
    <p class="mt-0 mb-3 max-w-[75ch] text-sb-klein text-sb-text-2">{entry.summary}</p>
  {/if}
  <div class={['bg-sb-seite shadow-[0_0_0_1px_var(--sb-rand-1)]', !bleed && 'p-6']}>
    {@render children()}
  </div>
</section>
