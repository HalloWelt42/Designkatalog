<script>
  // Seitenteil mirage/social-media-grid - Medien eines Profils als Raster quadratischer Kacheln (Bilder öffnen die
  // Bildansicht, Galerien zeigen ihre Anzahl); Tonstücke stehen als spielbare Kacheln über die volle Breite.
  import { Icon } from '@designkatalog/mirage';
  import { personById } from '@designkatalog/demo-content';
  import AudioTile from './AudioTile.svelte';
  import { cover } from '../lib/theme.svelte.js';
  import { ui } from '../lib/ui.svelte.js';
  import { media } from '../data.js';
  import { FOCUS } from '../lib/classes.js';

  /** @type {{ posts: import('../lib/social.svelte.js').Post[] }} */
  let { posts } = $props();

  const images = $derived(posts.filter((p) => p.media === 'wide' || p.media === 'gallery'));
  const sounds = $derived(posts.filter((p) => p.media === 'audio'));

  function itemsOf(post) {
    const captions = media[post.id]?.captions ?? ['Bild zum Beitrag'];
    return post.media === 'gallery'
      ? captions.map((caption, i) => ({ seed: `${post.id}-${i}`, caption }))
      : [{ seed: post.id, caption: captions[0] }];
  }
</script>

<div data-el="mirage/social-media-grid" class="space-y-3">
  {#if images.length}
    <ul class="grid grid-cols-3 gap-1.5 sm:gap-2">
      {#each images as post (post.id)}
        {@const items = itemsOf(post)}
        <li>
          <button
            type="button"
            aria-label="{items[0].caption} groß ansehen"
            class={['relative block aspect-square w-full overflow-hidden rounded-xl ring-1 ring-black/5 transition duration-300 hover:opacity-90 dark:ring-white/10', FOCUS]}
            style:background={cover(items[0].seed)}
            onclick={() => (ui.lightbox = { items, index: 0 })}
          >
            {#if items.length > 1}
              <span class="absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-black/40 text-white backdrop-blur-sm" aria-hidden="true">
                <Icon name="images" class="text-xs" />
              </span>
            {/if}
          </button>
        </li>
      {/each}
    </ul>
  {/if}
  {#each sounds as post (post.id)}
    <AudioTile seed={post.id} title={media[post.id]?.title ?? 'Tonstück'} secs={media[post.id]?.secs ?? 180} artist={personById(post.author).name} />
  {/each}
</div>
