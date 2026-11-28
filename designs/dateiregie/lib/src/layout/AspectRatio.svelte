<script>
  // dateiregie/aspect-ratio - Rahmen mit festem Seitenverhältnis (Vorgabe 4): 1 px Rand, Ecke 4 px, Grund --dr-flaeche-2.
  // Das Bild kommt über das Snippet cover und füllt den Rahmen (object-fit: cover beim Aufrufer).
  // Ohne cover bleibt ein Platzhalter mit Symbol sichtbar.
  import Icon from '../foundations/Icon.svelte';

  /**
   * @type {{ ratio?: 'video' | 'square' | 'photo' | 'portrait' | 'wide', label?: string, class?: string,
   *   cover?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { ratio = 'video', label = 'Kein Bild', class: className = '', cover, children } = $props();

  const ratios = { video: 'aspect-video', square: 'aspect-square', photo: 'aspect-4/3', portrait: 'aspect-3/4', wide: 'aspect-21/9' };
</script>

<div data-el="dateiregie/aspect-ratio" class={['relative overflow-hidden rounded-dr-r2 border border-dr-rand bg-dr-flaeche-2', ratios[ratio], className]}>
  {#if cover}
    <div class="absolute inset-0">{@render cover()}</div>
  {:else}
    <span class="absolute inset-0 grid place-items-center text-dr-text-3">
      <span class="flex flex-col items-center gap-1 text-dr-marke"><Icon name="image" class="text-dr-titel" />{label}</span>
    </span>
  {/if}
  {@render children?.()}
</div>
