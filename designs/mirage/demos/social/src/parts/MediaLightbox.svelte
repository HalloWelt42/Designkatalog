<script>
  // Seitenteil mirage/social-media-lightbox - Bildansicht im Dialog der Bibliothek: großes Bild als Medienfläche,
  // Bildunterschrift, bei Galerien Vor und Zurück (auch mit den Pfeiltasten).
  import { Bild } from '@designkatalog/demo-kit';
  import { Dialog, IconButton } from '@designkatalog/mirage';
  import { ui } from '../lib/ui.svelte.js';
  import { cover } from '../lib/theme.svelte.js';

  let open = $state(false);
  $effect(() => {
    open = ui.lightbox !== null;
  });

  const box = $derived(ui.lightbox);
  const current = $derived(box ? box.items[box.index] : null);
  const many = $derived((box?.items.length ?? 0) > 1);
  // Letztes gezeigtes Bild bleibt stehen, während der Dialog ausblendet
  let item = $state(/** @type {{ seed: string, caption: string } | null} */ (null));
  $effect(() => {
    if (current) item = current;
  });

  function step(delta) {
    if (!box) return;
    box.index = (box.index + delta + box.items.length) % box.items.length;
  }

  function keydown(event) {
    if (!open || !box || !many) return;
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  }
</script>

<svelte:window onkeydown={keydown} />

<Dialog bind:open title={item?.caption ?? ''} description={many && box ? `Bild ${box.index + 1} von ${box.items.length}` : ''} glow="violet" size="lg" align="start" onclose={() => (ui.lightbox = null)}>
  {#if item}
    <div data-el="mirage/social-media-lightbox" class="relative">
      <div class="aspect-[4/3] w-full overflow-hidden rounded-xl ring-1 ring-black/5 sm:aspect-[16/10] dark:ring-white/10" style:background={cover(item.seed)} role={item.bild ? undefined : 'img'} aria-label={item.bild ? undefined : item.caption}>
        {#if item.bild}<Bild bild={item.bild} alt={item.caption} eager />{/if}
      </div>
      {#if many}
        <div class="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
          <IconButton label="Vorheriges Bild" icon="chevron-left" variant="glass" shape="round" size="lg" onclick={() => step(-1)} />
          <IconButton label="Nächstes Bild" icon="chevron-right" variant="glass" shape="round" size="lg" onclick={() => step(1)} />
        </div>
      {/if}
    </div>
  {/if}
</Dialog>
