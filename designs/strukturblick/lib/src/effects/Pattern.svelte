<script>
  // strukturblick/background-pattern - Hintergrundmuster der Vorlage: Punktraster der Leinwand (22 px),
  // Schraffur leerer Zellen, Gitter hinter Diagrammen. Linien in --sb-rand-1, wechseln mit dem Thema.
  /** @type {{ pattern?: 'dots' | 'hatch' | 'grid', as?: string, class?: string, children?: import('svelte').Snippet }} */
  let { pattern = 'dots', as = 'div', class: className = '', children } = $props();

  const patterns = { dots: 'sb-punktraster', hatch: 'sb-schraffur', grid: 'sb-gitter' };
</script>

<svelte:element this={as} data-el="strukturblick/background-pattern" class={[patterns[pattern], className]}>
  {@render children?.()}
</svelte:element>
