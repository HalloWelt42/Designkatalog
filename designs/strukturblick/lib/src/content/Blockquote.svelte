<script>
  // strukturblick/blockquote - Zitat (Abschnitt 4, ergänzt): eingelassene beschreibbare Fläche, Text in --titel,
  // Quelle darunter klein in --text-3. Keine Linie am linken Rand und keine Anführungszeichen-Grafik (Regel des Stils).
  /** @type {{ source?: string, cite?: string, class?: string, children: import('svelte').Snippet }} */
  let { source, cite, class: className = '', children } = $props();
</script>

<figure data-el="strukturblick/blockquote" class={['m-0 bg-sb-eingabe px-4 py-3 sb-mulde', className]}>
  <blockquote {cite} class="m-0 max-w-[64ch] text-sb-titel leading-[1.5] text-sb-text-1">{@render children()}</blockquote>
  {#if source}<figcaption class="mt-2 text-sb-klein text-sb-text-3">{source}</figcaption>{/if}
</figure>
