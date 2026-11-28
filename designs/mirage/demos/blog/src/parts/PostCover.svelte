<script>
  // Titelbild eines Beitrags: das echte Beispielbild zum Beitrag, darunter als Ersatz (und während des Ladens) das
  // Muster aus der Kennung in den Farben des Beitragstons, das mit Hell und Dunkel wechselt.
  // Höhe und Rundung bestimmt der Aufrufer.
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { cover } from '../lib/appearance.svelte.js';
  import { toneOf } from '../posts.js';

  /** @type {{ post: { id: string, title: string }, eager?: boolean, class?: string }} */
  let { post, eager = false, class: className = '' } = $props();

  const bild = $derived(bildFuer(post.id));
</script>

<div
  data-el="mirage/blog-post-cover"
  role={bild ? undefined : 'img'}
  aria-label={bild ? undefined : `Titelbild zu ${post.title}`}
  class={['relative overflow-hidden', className]}
  style:background={cover(post.id, toneOf(post))}
>
  {#if bild}
    <Bild {bild} {eager} class="absolute inset-0" />
  {:else}
    <div class="pointer-events-none absolute -top-16 -left-16 size-56 rounded-full bg-white/40 blur-3xl dark:bg-white/5" aria-hidden="true"></div>
  {/if}
</div>
