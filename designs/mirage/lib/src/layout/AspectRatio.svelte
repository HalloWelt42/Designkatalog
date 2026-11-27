<script>
  // mirage/aspect-ratio - Fläche mit festem Seitenverhältnis, Inhalt füllt sie.
  /** @type {{ ratio?: 'video' | 'square' | 'photo' | 'portrait' | 'wide', class?: string, children?: import('svelte').Snippet }} */
  let { ratio = 'video', class: className = '', children } = $props();

  const ratios = { video: 'aspect-video', square: 'aspect-square', photo: 'aspect-4/3', portrait: 'aspect-3/4', wide: 'aspect-21/9' };
</script>

<div data-el="mirage/aspect-ratio" class={['relative overflow-hidden', ratios[ratio], className]}>
  {@render children?.()}
</div>
