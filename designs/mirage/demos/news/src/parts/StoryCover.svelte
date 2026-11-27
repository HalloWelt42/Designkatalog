<script>
  // Titelbild einer Meldung ohne Bilddatei: Muster aus der Kennung in den Farben des Ressorts, hell und dunkel passend.
  import { cover } from '../lib/appearance.svelte.js';
  import { toneOf } from '../stories.js';

  /** @type {{ story: { id: string, section: string, title: string }, class?: string, children?: import('svelte').Snippet }} */
  let { story, class: className = '', children } = $props();
</script>

<div data-el="mirage/news-story-cover" role="img" aria-label="Symbolbild zu {story.title}" class={['relative overflow-hidden', className]} style:background={cover(story.id, toneOf(story))}>
  <div class="pointer-events-none absolute -top-12 -left-12 size-48 rounded-full bg-white/40 blur-3xl dark:bg-white/5" aria-hidden="true"></div>
  {@render children?.()}
</div>
