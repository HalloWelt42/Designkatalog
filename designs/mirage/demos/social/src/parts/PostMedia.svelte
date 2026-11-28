<script>
  // Seitenteil mirage/social-post-media - Medien eines Beitrags: breites Bild, Galerie als Raster (erstes Bild groß),
  // Tonstück als Wellenform-Kachel. Echte Beispielbilder, wo vorhanden, sonst CSS-Flächen. Bilder öffnen die Bildansicht.
  import { Bild } from '@designkatalog/demo-kit';
  import { personById } from '@designkatalog/demo-content';
  import AudioTile from './AudioTile.svelte';
  import { cover } from '../lib/theme.svelte.js';
  import { ui } from '../lib/ui.svelte.js';
  import { media } from '../data.js';
  import { mediaItems } from '../lib/media.js';
  import { FOCUS } from '../lib/classes.js';

  /** @type {{ post: import('../lib/social.svelte.js').Post }} */
  let { post } = $props();

  const info = $derived(media[post.id] ?? {});
  const items = $derived(mediaItems(post));

  const open = (index) => (ui.lightbox = { items, index });
</script>

<div data-el="mirage/social-post-media" class="mt-4">
  {#if post.media === 'audio'}
    <AudioTile seed={post.id} title={info.title ?? 'Tonstück'} secs={info.secs ?? 180} artist={personById(post.author).name} />
  {:else if post.media === 'gallery'}
    <div class="grid aspect-[4/3] grid-cols-2 grid-rows-2 gap-1.5 overflow-hidden rounded-xl sm:aspect-[16/10]">
      {#each items as item, i (item.seed)}
        <button
          type="button"
          aria-label="{item.caption} groß ansehen"
          class={['relative overflow-hidden transition duration-300 hover:opacity-90', i === 0 ? 'row-span-2' : '', FOCUS]}
          style:background={cover(item.seed)}
          onclick={() => open(i)}
        >
          {#if item.bild}<span class="absolute inset-0" aria-hidden="true"><Bild bild={item.bild} /></span>{/if}
          {#if i === items.length - 1}
            <span class="absolute right-2.5 bottom-2.5 rounded-full bg-black/40 px-2 py-0.5 text-xs text-white backdrop-blur-sm">{items.length} Bilder</span>
          {/if}
        </button>
      {/each}
    </div>
  {:else}
    <button
      type="button"
      aria-label="{items[0].caption} groß ansehen"
      class={['relative block aspect-[16/9] w-full overflow-hidden rounded-xl ring-1 ring-black/5 transition duration-300 hover:opacity-95 dark:ring-white/10', FOCUS]}
      style:background={cover(items[0].seed)}
      onclick={() => open(0)}
    >
      {#if items[0].bild}<span class="absolute inset-0" aria-hidden="true"><Bild bild={items[0].bild} /></span>{/if}
      <span class="absolute bottom-3 left-3 rounded-full bg-black/40 px-2.5 py-1 text-xs text-white backdrop-blur-sm">{items[0].caption}</span>
    </button>
  {/if}
</div>
