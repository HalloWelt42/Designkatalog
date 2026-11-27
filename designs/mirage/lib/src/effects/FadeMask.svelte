<script>
  // mirage/fade-mask - Ausblendmaske an Kanten (Vorgabe 1.8), von voll sichtbar zu transparent:
  // y (oben und unten ab 75 %), x (links und rechts ab 70 %), left/right (nach links bzw. rechts ab 30 %),
  // top/bottom (komplett nach oben bzw. unten auslaufend), radial (ab 50 %, Mittelpunkt oben) und
  // hover (läuft beim Überfahren einer umgebenden group nach rechts aus).
  /**
   * @type {{
   *   edge?: 'y' | 'x' | 'left' | 'right' | 'top' | 'bottom' | 'radial' | 'hover',
   *   as?: string,
   *   class?: string,
   *   children: import('svelte').Snippet
   * }}
   */
  let { edge = 'y', as = 'div', class: className = '', children } = $props();

  const masks = {
    y: 'mask-y-from-75%',
    x: 'mask-x-from-70%',
    left: 'mask-l-from-30%',
    right: 'mask-r-from-30%',
    top: 'mask-t-from-0%',
    bottom: 'mask-b-from-0%',
    radial: 'mask-radial-from-50% mask-radial-farthest-side mask-radial-at-top',
    hover: 'transition duration-150 group-hover:mask-r-from-0%',
  };
</script>

<svelte:element this={as} data-el="mirage/fade-mask" class={[masks[edge], className]}>
  {@render children()}
</svelte:element>
