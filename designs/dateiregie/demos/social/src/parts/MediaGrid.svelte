<script>
  // dateiregie/social-media-grid - Bilder eines Profils als quadratische Kacheln im Raster (drei, auf schmalem Feld
  // zwei); Klick oder "Groß zeigen" öffnet die Bildansicht. Ohne Bilder ein Leerzustand.
  import { AspectRatio, IconButton, EmptyState } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { captions } from '../data.js';

  /** @type {{ images: string[], phone?: boolean, onopen?: (images: string[], index: number) => void }} */
  let { images, phone = false, onopen } = $props();
</script>

<div data-el="dateiregie/social-media-grid" class="@container min-w-0">
  {#if images.length}
    <ul class="m-0 grid list-none grid-cols-2 gap-2 p-0 @min-[30rem]:grid-cols-3">
      {#each images as image, i (image)}
        <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions (Tastatur über "Groß zeigen") -->
        <li class="relative min-w-0 cursor-zoom-in" onclick={() => onopen?.(images, i)}>
          <AspectRatio ratio="square" label="Bild">
            {#snippet cover()}<Bild bild={bildFuer(image)} alt={captions[image]} />{/snippet}
          </AspectRatio>
          <span class="absolute right-2 bottom-2">
            <IconButton icon="expand" label="{captions[image] ?? 'Bild'} groß zeigen" size={phone ? 'lg' : 'md'} onclick={(e) => { e.stopPropagation(); onopen?.(images, i); }} />
          </span>
        </li>
      {/each}
    </ul>
  {:else}
    <EmptyState icon="image" tone="leise" title="Noch keine Bilder" headingLevel={3}>Bilder aus Beiträgen erscheinen hier.</EmptyState>
  {/if}
</div>
