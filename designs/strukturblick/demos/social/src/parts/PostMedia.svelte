<script>
  // strukturblick/social-post-media - Bilder im Beitrag: ein Bild breit in einer Mulde, eine Galerie als Raster aus
  // einem großen und zwei kleinen Bildern. Klick öffnet die Bildansicht.
  import { AspectRatio } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { captions } from '../data.js';

  /** @type {{ images: string[], onopen: (index: number) => void }} */
  let { images, onopen } = $props();

  const BTN = 'block w-full cursor-zoom-in border-0 bg-transparent p-0 text-left sb-fokus';
</script>

<div data-el="strukturblick/social-post-media" class={images.length > 1 ? 'grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-1' : ''}>
  {#each images as key, i (key)}
    <button type="button" class={[BTN, images.length > 1 && i === 0 && 'row-span-2']} aria-label="{captions[key]} groß zeigen" onclick={() => onopen(i)}>
      <AspectRatio ratio={images.length === 1 ? 'video' : 'square'} label={captions[key]} class={images.length > 1 && i === 0 ? 'h-full' : ''}>
        {#snippet cover()}<Bild bild={bildFuer(key)} eager />{/snippet}
      </AspectRatio>
    </button>
  {/each}
</div>
