<script>
  // dateiregie/dot-pattern - Hintergrundmuster (Abschnitt 4, background-pattern: dem Stil fremd). Ersatz, falls nötig:
  // ein ruhiges Punktraster aus --dr-rand (1 px je 16 px) auf dem Seitengrund --dr-hg, oder ein Linienraster aus
  // 1-px-Linien (variant linien). Keine Farbe, kein Verlauf; Tafeln darauf heben sich wie gewohnt ab.
  /**
   * @type {{ variant?: 'punkte' | 'linien', as?: string, class?: string, children?: import('svelte').Snippet }}
   */
  let { variant = 'punkte', as = 'div', class: className = '', children } = $props();

  const PATTERN = {
    punkte: 'bg-[radial-gradient(var(--dr-rand)_1px,transparent_1px)] bg-size-[16px_16px]',
    linien:
      'bg-[linear-gradient(var(--dr-rand)_1px,transparent_1px),linear-gradient(90deg,var(--dr-rand)_1px,transparent_1px)] bg-size-[24px_24px]',
  };
</script>

<svelte:element this={as} data-el="dateiregie/dot-pattern" class={['min-w-0 bg-dr-hg', PATTERN[variant], className]}>
  {@render children?.()}
</svelte:element>
