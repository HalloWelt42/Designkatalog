<script>
  // strukturblick/prose - Langtext (Vorgabe E7, .ez-artikel): Lexikon-Artikel in großer Lesegröße (--titel, Zeilenhöhe 1,55),
  // jedes Kind höchstens 64ch breit. Darin gestaltet: h1 Seitentitel, h2 Zwischentitel in Akzent, Absätze, Merklisten,
  // Code in Mulden in Grundschrift, Hervorhebung. Bezugskasten, Beispiele und Verweise kommen als eigene Bauteile hinein.
  /** @type {{ as?: string, class?: string, children: import('svelte').Snippet }} */
  let { as = 'article', class: className = '', children } = $props();
</script>

<svelte:element
  this={as}
  data-el="strukturblick/prose"
  class={[
    'text-sb-titel leading-[1.55] text-sb-text-1 [&>*]:max-w-[64ch]',
    '[&_h1]:mt-4 [&_h1]:mb-2 [&_h1]:text-sb-seitentitel [&_h1]:leading-[1.2] [&_h1]:font-semibold',
    '[&_h2]:mt-6 [&_h2]:mb-2 [&_h2]:text-sb-titel [&_h2]:font-semibold [&_h2]:text-sb-akzent',
    '[&_p]:mt-0 [&_p]:mb-3 [&_ul]:mt-0 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-[1.2em] [&_li+li]:mt-2 [&_strong]:font-semibold',
    '[&_code]:text-sb-gross [&>:first-child]:mt-0',
    className,
  ]}
>
  {@render children()}
</svelte:element>
