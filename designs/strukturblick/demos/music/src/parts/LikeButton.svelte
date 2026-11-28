<script>
  // Merken eines Titels: stiller Symbolknopf der Bibliothek als Umschalter, gemerkt eingelassen mit dem Herz im Akzent (Symbole nur solid).
  import { IconButton } from '@designkatalog/strukturblick';
  import { library } from '../lib/library.svelte.js';
  import { notify } from '../lib/notice.svelte.js';

  /** @type {{ trackKey: string, title: string, size?: 'xs' | 'sm' | 'md' | 'lg', class?: string }} */
  let { trackKey, title, size = 'sm', class: className = '' } = $props();

  const liked = $derived(library.liked.has(trackKey));

  function toggle() {
    const now = library.toggleLike(trackKey);
    notify(now ? `"${title}" gemerkt` : `"${title}" nicht mehr gemerkt`, { undo: () => library.toggleLike(trackKey) });
  }
</script>

<IconButton
  icon="heart"
  label={liked ? `${title}: nicht mehr merken` : `${title} merken`}
  variant="quiet"
  pressed={liked}
  {size}
  onclick={toggle}
  class={className}
/>
