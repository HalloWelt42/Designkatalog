<script>
  // Seitenteil mirage/social-feed-header - Kopf des Verlaufs: Titel, Auswahl "Für dich" oder "Folge ich" und, wenn ein
  // Trend gewählt ist, der Filter als entfernbare Pille mit Anzahl der Treffer.
  import { Segmented, Chip } from '@designkatalog/mirage';
  import { social } from '../lib/social.svelte.js';
  import { plural } from '../lib/format.js';

  const modes = [
    { value: 'all', label: 'Für dich' },
    { value: 'following', label: 'Folge ich' },
  ];
</script>

<div data-el="mirage/social-feed-header" class="space-y-3">
  <div class="flex items-center justify-between gap-4">
    <h1 class="hidden text-2xl font-bold text-gray-800 md:block dark:text-white">Start</h1>
    <Segmented options={modes} bind:value={social.feedMode} label="Verlauf zeigen" class="max-md:w-full max-md:[&>button]:flex-1 max-md:[&>button]:min-h-11" />
  </div>
  {#if social.tag}
    <div class="flex flex-wrap items-center gap-3">
      <Chip variant="removable" icon="hashtag" onremove={() => (social.tag = null)} removeLabel="Filter {social.tag} entfernen">{social.tag.slice(1)}</Chip>
      <span class="text-sm text-gray-500 dark:text-zinc-500" aria-live="polite">{plural(social.feed.length, 'Beitrag', 'Beiträge')} zum Trend</span>
    </div>
  {/if}
</div>
