<script>
  // Seitenteil mirage/social-brand - Bildmarke und Name des Netzwerks, führt zum Start.
  // compact: Name nur ab xl sichtbar (in der schmalen Symbolleiste bleibt die Bildmarke).
  import { Icon } from '@designkatalog/mirage';
  import { social } from '../lib/social.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { FOCUS } from '../lib/classes.js';

  /** @type {{ compact?: boolean, class?: string }} */
  let { compact = false, class: className = '' } = $props();
</script>

<a href={href('start')} data-el="mirage/social-brand" class={['inline-flex min-h-11 items-center gap-2.5 rounded-xl', FOCUS, className]}>
  <span
    class="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-400 to-cyan-400 text-white shadow-lg shadow-violet-500/25 dark:from-violet-500 dark:to-cyan-500 dark:shadow-violet-500/20"
    aria-hidden="true"
  >
    <Icon name="circle-nodes" class="text-lg" />
  </span>
  <span class={['text-lg font-bold tracking-tight text-gray-900 dark:text-white', compact && 'sr-only xl:not-sr-only']}>{social.title}</span>
</a>
