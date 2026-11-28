<script>
  // kiste/aspect-ratio - Bildrahmen mit festem Seitenverhältnis (.r-bild 4:3, .h-bild 1:1, Abschnitt 4): Grund
  // --ki-papier-tief, 1 px --ki-papier-linie, Ecke 4. Das Bild kommt über das Snippet cover und wird nie beschnitten,
  // sondern eingepasst (0.2: object-fit contain). Ohne cover bleibt ein Platzhalter mit Symbol und Wort.
  import Icon from '../foundations/Icon.svelte';

  /**
   * @type {{ ratio?: 'square' | 'photo' | 'video' | 'wide', label?: string, class?: string,
   *   cover?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { ratio = 'photo', label = 'Kein Bild', class: className = '', cover, children } = $props();

  const ratios = { square: 'aspect-square', photo: 'aspect-4/3', video: 'aspect-video', wide: 'aspect-21/9' };
</script>

<div data-el="kiste/aspect-ratio" class={['ki-einpassen relative overflow-hidden rounded-ki-2 border border-ki-papier-linie bg-ki-papier-tief', ratios[ratio], className]}>
  {#if cover}
    <div class="absolute inset-0">{@render cover()}</div>
  {:else}
    <span class="absolute inset-0 grid place-items-center text-ki-tinte-leise">
      <span class="flex flex-col items-center gap-2 text-ki-klein"><Icon name="image" class="text-ki-icon-gross text-ki-tinte-blass" />{label}</span>
    </span>
  {/if}
  {@render children?.()}
</div>
