<script>
  // strukturblick/fade-mask - Rollende Reihe (Reiter, Pfad, Chips) ohne sichtbare Leiste, die am Ende weich
  // ausblendet statt hart abzuschneiden. Die Maske liegt nur an, solange es noch etwas zu rollen gibt.
  /** @type {{ edges?: 'end' | 'both', class?: string, children: import('svelte').Snippet }} */
  let { edges = 'end', class: className = '', children } = $props();

  /** @type {HTMLDivElement | undefined} */
  let node = $state();
  let overflow = $state(false);

  $effect(() => {
    if (!node) return;
    const measure = () => (overflow = node.scrollWidth > node.clientWidth + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  });
</script>

<div
  bind:this={node}
  data-el="strukturblick/fade-mask"
  class={['sb-ohne-leiste flex min-w-0 overflow-x-auto', overflow && (edges === 'both' ? 'sb-ausblenden-beide' : 'sb-ausblenden-rechts'), className]}
>
  {@render children()}
</div>
