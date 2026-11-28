<script>
  // dateiregie/social-media-viewer - Bildansicht im Fenster: das Bild groß im festen Verhältnis, darunter die
  // Bildunterschrift und bei Galerien Zurück und Weiter mit der Lage in Chakra Petch. Pfeiltasten blättern.
  import { Dialog, AspectRatio, Button, Counter } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { captions } from '../data.js';

  /** @type {{ images: string[], index?: number, open?: boolean }} */
  let { images, index = $bindable(0), open = $bindable(false) } = $props();

  const current = $derived(images[index]);
  const many = $derived(images.length > 1);

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (!open || !many) return;
    if (event.key === 'ArrowRight' && index < images.length - 1) index += 1;
    if (event.key === 'ArrowLeft' && index > 0) index -= 1;
  }
</script>

<svelte:window {onkeydown} />

<Dialog bind:open title={captions[current] ?? 'Bild'} size="wide">
  <div data-el="dateiregie/social-media-viewer" class="grid gap-3">
    {#key current}
      <AspectRatio ratio="video" label="Bild">
        {#snippet cover()}<Bild bild={bildFuer(current)} alt={captions[current]} eager />{/snippet}
      </AspectRatio>
    {/key}
    {#if many}
      <div class="flex flex-wrap items-center justify-between gap-2">
        <Button icon="arrow-left" disabled={index === 0} onclick={() => (index -= 1)}>Zurück</Button>
        <span class="text-dr-marke text-dr-text-2"><Counter value={index + 1} tone="stark" /> von <Counter value={images.length} /></span>
        <Button iconRight="arrow-right" disabled={index === images.length - 1} onclick={() => (index += 1)}>Weiter</Button>
      </div>
      <p class="text-dr-marke text-dr-text-2">Pfeiltasten links und rechts blättern. Am ersten und letzten Bild endet die Reihe.</p>
    {/if}
  </div>
</Dialog>
