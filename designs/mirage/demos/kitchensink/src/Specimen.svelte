<script>
  // Musterblock im Kitchensink: Name, deutscher Name, Kennung (kopierbar), Beschreibung, Beispiel.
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
  <header class="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
    <h3 class="text-lg font-semibold text-gray-900 dark:text-white">{entry?.name ?? id}</h3>
    <span class="text-sm text-gray-500 dark:text-zinc-400">{entry?.de}</span>
    <button
      type="button"
      onclick={copy}
      class="ml-auto inline-flex min-h-9 items-center gap-2 rounded-md bg-gray-100 px-2.5 font-mono text-sm text-gray-700 ring-1 ring-gray-200 transition hover:bg-gray-200 dark:bg-mirage dark:text-slate-300 dark:ring-white/10 dark:hover:bg-cloud/70"
      title="Kennung kopieren"
    >
      {copied ? 'kopiert' : id}
    </button>
  </header>
  {#if entry?.summary}
    <p class="mb-4 max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-zinc-400">{entry.summary}</p>
  {/if}
  <div
    class={[
      'overflow-hidden rounded-2xl ring-1 ring-zinc-200/80 dark:ring-white/10',
      // Musterfläche im Seitengrund der Vorlage (weiß, dunkel night), damit Karten und Flächen wie auf einer Seite stehen
      bleed ? '' : 'bg-white p-6 dark:bg-night',
    ]}
  >
    {@render children()}
  </div>
</section>
