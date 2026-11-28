<script>
  // Titelbild einer Meldung: das echte Beispielbild zur Meldung, darunter als Ersatz (und während des Ladens) das
  // Muster aus der Kennung in den Farben des Ressorts, hell und dunkel passend.
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { cover } from '../lib/appearance.svelte.js';
  import { toneOf } from '../stories.js';

  /** @type {{ story: { id: string, section: string, title: string }, eager?: boolean, class?: string, children?: import('svelte').Snippet }} */
  let { story, eager = false, class: className = '', children } = $props();

  const bild = $derived(bildFuer(story.id));
</script>

<div
  data-el="mirage/news-story-cover"
  role={bild ? undefined : 'img'}
  aria-label={bild ? undefined : `Symbolbild zu ${story.title}`}
  class={['relative overflow-hidden', className]}
  style:background={cover(story.id, toneOf(story))}
>
  {#if bild}
    <Bild {bild} {eager} class="absolute inset-0" />
  {:else}
    <div class="pointer-events-none absolute -top-12 -left-12 size-48 rounded-full bg-white/40 blur-3xl dark:bg-white/5" aria-hidden="true"></div>
  {/if}
  {@render children?.()}
</div>
