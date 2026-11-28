<script>
  // strukturblick/aspect-ratio - Rahmen mit festem Seitenverhältnis als eingelassene Mulde, Ecke 0.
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

<div data-el="strukturblick/aspect-ratio" class={['relative overflow-hidden bg-sb-mulde sb-mulde', ratios[ratio], className]}>
  {#if cover}
    <div class="absolute inset-0">{@render cover()}</div>
  {:else}
    <span class="absolute inset-0 grid place-items-center text-sb-text-3">
      <span class="flex flex-col items-center gap-1 text-sb-marke"><Icon name="image" class="text-sb-titel" />{label}</span>
    </span>
  {/if}
  {@render children?.()}
</div>
