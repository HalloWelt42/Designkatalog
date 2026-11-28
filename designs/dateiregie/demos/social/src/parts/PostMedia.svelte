<script>
  // dateiregie/social-post-media - Bilder im Beitrag: ein Bild breit, eine Galerie als drei Quadrate (Telefon: das
  // erste breit, zwei darunter). Klick aufs Bild oder auf "Groß zeigen" öffnet die Bildansicht; die Taste trägt den Tastaturfokus.
  import { AspectRatio, IconButton } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { captions } from '../data.js';

  /** @type {{ images: string[], phone?: boolean, onopen?: (index: number) => void }} */
  let { images, phone = false, onopen } = $props();

  // Telefon: ein Bild 16:9, Galerie eins breit und zwei darunter; breit: ein Bild 21:9, Galerie drei Quadrate
  /** @param {number} i */
  const ratioOf = (i) => (images.length === 1 ? (phone ? 'video' : 'wide') : phone ? (i === 0 ? 'video' : 'photo') : 'square');
</script>

<div data-el="dateiregie/social-post-media" class={['grid gap-2', images.length > 1 && (phone ? 'grid-cols-2' : 'grid-cols-3')]}>
  {#each images as image, i (image)}
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions (Tastatur über die Taste "Groß zeigen") -->
    <div class={['relative min-w-0 cursor-zoom-in', phone && images.length > 1 && i === 0 && 'col-span-2']} onclick={() => onopen?.(i)}>
      <AspectRatio ratio={ratioOf(i)} label="Bild">
        {#snippet cover()}<Bild bild={bildFuer(image)} alt={captions[image]} />{/snippet}
      </AspectRatio>
      <span class="absolute right-2 bottom-2">
        <IconButton icon="expand" label="{captions[image] ?? 'Bild'} groß zeigen" size={phone ? 'lg' : 'md'} onclick={(e) => { e.stopPropagation(); onopen?.(i); }} />
      </span>
    </div>
  {/each}
</div>
