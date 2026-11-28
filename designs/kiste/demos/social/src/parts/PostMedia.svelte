<script>
  // kiste/social-media - Bilder im Beitrag (.r-bilder, Vorgabe 5.7): ein Bild allein steht quadratisch in voller
  // Breite, mehrere als Bildraster der Bibliothek; immer ganz eingepasst, nie beschnitten. Ein Druck auf ein Bild öffnet
  // den Bildbetrachter an dieser Stelle.
  import { AspectRatio, ImageGrid, FOCUS } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';

  /** @type {{ items: { id: string, caption: string }[], onopen: (index: number) => void }} */
  let { items, onopen } = $props();

  const grid = $derived(items.map((m) => ({ id: m.id, alt: m.caption })));
</script>

<div data-el="kiste/social-media" class="min-w-0">
  {#if items.length === 1}
    <button type="button" aria-label="{items[0].caption} groß ansehen" onclick={() => onopen(0)} class={['ki-taste block w-full max-w-[26rem] cursor-zoom-in rounded-ki-2', FOCUS]}>
      <AspectRatio ratio="square">
        {#snippet cover()}<Bild bild={bildFuer(items[0].id)} alt={items[0].caption} eager />{/snippet}
      </AspectRatio>
    </button>
  {:else}
    <ImageGrid items={grid} label="Bilder im Beitrag" onopen={(item) => onopen(items.findIndex((m) => m.id === item.id))}>
      {#snippet image(item)}<Bild bild={bildFuer(item.id)} alt={item.alt} eager />{/snippet}
    </ImageGrid>
  {/if}
</div>
