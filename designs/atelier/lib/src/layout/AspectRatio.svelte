<script>
  // atelier/aspect-ratio - Rahmen mit festem Seitenverhältnis (Vorgabe 4): Leinwand 1200/630, Variante 16/9,
  // Projektkarte 16/10, Kachel und Kurve 1/1. Grund --at-feld, Linie 1 px --at-rand. Das Bild kommt über das
  // Snippet cover und füllt den Rahmen; ohne cover bleibt ein Platzhalter mit Symbol und Wort.
  import Icon from '../foundations/Icon.svelte';

  /**
   * @type {{ ratio?: 'leinwand' | 'video' | 'karte' | 'quadrat', label?: string, class?: string,
   *   cover?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { ratio = 'video', label = 'Kein Bild', class: className = '', cover, children } = $props();

  const ratios = { leinwand: 'aspect-[1200/630]', video: 'aspect-video', karte: 'aspect-[16/10]', quadrat: 'aspect-square' };
</script>

<div data-el="atelier/aspect-ratio" class={['relative overflow-hidden bg-at-feld shadow-[0_0_0_1px_var(--at-rand)]', ratios[ratio], className]}>
  {#if cover}
    <div class="absolute inset-0">{@render cover()}</div>
  {:else}
    <span class="absolute inset-0 grid place-items-center text-at-text-3">
      <span class="flex flex-col items-center gap-at-l4 text-at-status"><Icon name="image" class="text-[calc(1.375rem*var(--at-faktor))]" />{label}</span>
    </span>
  {/if}
  {@render children?.()}
</div>
