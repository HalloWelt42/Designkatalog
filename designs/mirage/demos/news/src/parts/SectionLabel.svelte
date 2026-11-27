<script>
  // Ressort und Zeit über einem Titel: farbiger Punkt, Ressort in Großbuchstaben, gedämpfte Zeit.
  import { TONE_TEXT, TONE_DOT } from '../lib/tones.js';
  import { toneOf, timeLabel } from '../stories.js';

  /** @type {{ story: any, time?: boolean, class?: string }} */
  let { story, time = true, class: className = '' } = $props();

  const tone = $derived(toneOf(story));
</script>

<p data-el="mirage/news-section-label" class={['flex flex-wrap items-center gap-x-2 gap-y-1 text-xs', className]}>
  <span class={['inline-flex items-center gap-1.5 font-semibold tracking-wider uppercase', TONE_TEXT[tone]]}>
    <span class={['size-1.5 rounded-full', TONE_DOT[tone]]} aria-hidden="true"></span>{story.section}
  </span>
  {#if time}<span class="text-gray-500 dark:text-gray-400"><time>{timeLabel(story)}</time></span>{/if}
</p>
