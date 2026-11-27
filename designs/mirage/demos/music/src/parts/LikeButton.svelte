<script>
  // Gefällt-mir-Taste: leeres Herz, gemerkt gefülltes Herz in Rosa mit kurzem Hüpfer.
  import { Icon } from '@designkatalog/mirage';
  import { library } from '../lib/library.svelte.js';

  /** @type {{ trackKey: string, title?: string, size?: 'md' | 'lg', class?: string }} */
  let { trackKey, title = '', size = 'md', class: className = '' } = $props();

  const liked = $derived(library.liked.has(trackKey));
  const label = $derived(liked ? `${title || 'Titel'} nicht mehr merken` : `${title || 'Titel'} merken`);
  const sizes = { md: 'size-10 text-base', lg: 'size-12 text-lg' };
</script>

<button
  type="button"
  data-el="mirage/music-like-button"
  aria-pressed={liked}
  aria-label={label}
  title={label}
  onclick={() => library.toggleLike(trackKey)}
  class={[
    'grid shrink-0 place-items-center rounded-full transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70',
    liked ? 'text-rose-500 hover:bg-rose-500/10 dark:text-rose-400' : 'text-zinc-500 hover:bg-zinc-800/5 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/15 dark:hover:text-white',
    sizes[size],
    className,
  ]}
>
  {#key liked}
    <span class={['inline-grid', liked && 'like-pop']}><Icon name="heart" variant={liked ? 'solid' : 'regular'} /></span>
  {/key}
</button>

<style>
  .like-pop {
    animation: like-pop 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  @keyframes like-pop {
    from {
      transform: scale(0.6);
    }
    to {
      transform: scale(1);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .like-pop {
      animation: none;
    }
  }
</style>
