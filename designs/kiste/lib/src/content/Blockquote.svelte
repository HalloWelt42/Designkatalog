<script>
  // kiste/blockquote - Zitat (Abschnitt 4): Papier weich mit 1 px --ki-papier-linie, Ecke 4, Innenrand 16, keine
  // Seitenlinie. Text in der Titelschrift titel-3 400, Quelle darunter in Mono winzig Großbuchstaben (cite), wahlweise
  // mit Verweis (citeHref).
  /** @type {{ cite?: string, citeHref?: string, class?: string, children: import('svelte').Snippet }} */
  let { cite, citeHref, class: className = '', children } = $props();
</script>

<figure data-el="kiste/blockquote" class={['m-0 grid gap-3 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich p-4', className]}>
  <blockquote class="m-0 ki-titelschrift text-ki-titel-3 leading-[1.4] ki-umbruch" cite={citeHref}>{@render children()}</blockquote>
  {#if cite}
    <figcaption class="ki-etikett">
      {#if citeHref}<a href={citeHref} class="text-ki-messing-schrift underline">{cite}</a>{:else}{cite}{/if}
    </figcaption>
  {/if}
</figure>
