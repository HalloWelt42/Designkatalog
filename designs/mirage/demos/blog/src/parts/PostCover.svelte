<script>
  // Titelbild eines Beitrags ohne Bilddatei: Muster aus der Kennung in den Farben des Beitragstons,
  // wechselt mit Hell und Dunkel. Höhe und Rundung bestimmt der Aufrufer.
  import { cover } from '../lib/appearance.svelte.js';
  import { toneOf } from '../posts.js';

  /** @type {{ post: { id: string, title: string }, class?: string }} */
  let { post, class: className = '' } = $props();
</script>

<div
  data-el="mirage/blog-post-cover"
  role="img"
  aria-label="Titelbild zu {post.title}"
  class={['relative overflow-hidden', className]}
  style:background={cover(post.id, toneOf(post))}
>
  <div class="pointer-events-none absolute -top-16 -left-16 size-56 rounded-full bg-white/40 blur-3xl dark:bg-white/5" aria-hidden="true"></div>
</div>
