<script>
  // Angaben zu einer Meldung: Ressort als Marke, Tag und Uhrzeit, Lesezeit in Mono, optional der Verfasser.
  // Werte brechen nie mitten im Wert um.
  import { Badge, Icon } from '@designkatalog/strukturblick';
  import { authorOf, sectionInfoOf } from '../stories.js';

  /** @type {{ story: import('../stories.js').Story, author?: boolean, section?: boolean, class?: string }} */
  let { story, author = false, section = true, class: className = '' } = $props();
</script>

<span data-el="strukturblick/news-story-meta" class={['flex flex-wrap items-center gap-x-3 gap-y-1 text-sb-marke text-sb-text-2', className]}>
  {#if section}<Badge tone="accent" icon={sectionInfoOf(story.section).icon}>{story.section}</Badge>{/if}
  {#if story.day !== 'Heute'}<span class="whitespace-nowrap">{story.day}</span>{/if}
  <span class="flex items-center gap-1.5 font-sb-mono whitespace-nowrap"><Icon name="clock" class="text-sb-text-3" />{story.time}</span>
  <span class="font-sb-mono whitespace-nowrap">{story.minutes} min</span>
  {#if author}<span class="whitespace-nowrap">{authorOf(story).name}</span>{/if}
</span>
