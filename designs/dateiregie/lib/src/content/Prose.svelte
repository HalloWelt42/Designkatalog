<script>
  // dateiregie/prose - Langtext (Vorgabe 4, ergänzt: .text): höchstens 68 Zeichen breit, Zeilenhöhe 1,5, Grundschrift;
  // Absätze 12 px auseinander, Zwischentitel h2 20 px 700, h3 16 px 700, Listen eingerückt, Verweise in Akzent 600
  // mit Unterstrich (Fokus als Fläche), Code im Text auf --dr-flaeche-2. Der Inhalt kommt als gewöhnliches HTML.
  /** @type {{ as?: string, class?: string, children: import('svelte').Snippet }} */
  let { as = 'div', class: className = '', children } = $props();
</script>

<svelte:element this={as} data-el="dateiregie/prose" class={['dr-text max-w-[68ch] text-dr-gross leading-[1.5] text-dr-text', className]}>
  {@render children()}
</svelte:element>

<style>
  .dr-text :global(:where(p, ul, ol, pre, blockquote, figure) + :where(p, ul, ol, pre, blockquote, figure)) {
    margin-top: var(--dr-a3);
  }
  .dr-text :global(h2) {
    font-size: var(--dr-titel);
    font-weight: 700;
    line-height: 1.2;
    margin: var(--dr-a5) 0 var(--dr-a2);
  }
  .dr-text :global(h3) {
    font-size: var(--dr-gross);
    font-weight: 700;
    margin: var(--dr-a4) 0 var(--dr-a1);
  }
  .dr-text :global(:where(h2, h3):first-child) {
    margin-top: 0;
  }
  .dr-text :global(:where(ul, ol)) {
    margin-bottom: 0;
    padding-left: 1.3rem;
  }
  .dr-text :global(ul) {
    list-style: disc;
  }
  .dr-text :global(ol) {
    list-style: decimal;
  }
  .dr-text :global(li + li) {
    margin-top: var(--dr-a1);
  }
  .dr-text :global(a) {
    color: var(--dr-akzent);
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 2px;
    text-decoration-thickness: 1px;
  }
  .dr-text :global(a:hover) {
    text-decoration-thickness: 2px;
  }
  .dr-text :global(code) {
    font-family: var(--dr-schrift-code);
    font-size: var(--dr-marke);
    background: var(--dr-flaeche-2);
    border-radius: var(--dr-r1);
    padding: 1px var(--dr-a1);
    overflow-wrap: anywhere;
  }
  .dr-text :global(strong) {
    font-weight: 600;
  }
</style>
