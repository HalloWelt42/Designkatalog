<script>
  // strukturblick/social-media-viewer - Bildansicht im Dialog: großes Bild in einer Mulde, Unterschrift und bei
  // Galerien Blättern mit Knöpfen und Pfeiltasten; Zähler "2 von 3" in Mono.
  import { Dialog, AspectRatio, IconButton } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { captions } from '../data.js';

  /** @type {{ images: string[], index: number, open: boolean }} */
  let { images, index = $bindable(0), open = $bindable(false) } = $props();
  const key = $derived(images[index]);

  const step = (d) => (index = (index + d + images.length) % images.length);
  function onkeydown(event) {
    if (!open || images.length < 2) return;
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  }
</script>

<svelte:window {onkeydown} />

<Dialog bind:open title={captions[key] ?? 'Bild'} icon="image" size="lg">
  <div data-el="strukturblick/social-media-viewer" class="flex flex-col gap-3">
    <AspectRatio ratio="video" label={captions[key]}>
      {#snippet cover()}<Bild bild={bildFuer(key)} eager />{/snippet}
    </AspectRatio>
    {#if images.length > 1}
      <div class="flex items-center justify-between gap-2">
        <IconButton icon="arrow-left" label="Vorheriges Bild" size="lg" onclick={() => step(-1)} />
        <span class="font-sb-mono text-sb-klein whitespace-nowrap">{index + 1} von {images.length}</span>
        <IconButton icon="arrow-right" label="Nächstes Bild" size="lg" onclick={() => step(1)} />
      </div>
    {/if}
  </div>
</Dialog>
