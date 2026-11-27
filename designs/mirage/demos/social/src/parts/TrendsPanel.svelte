<script>
  // Seitenteil mirage/social-trends - Trends als Seitenkasten: Rang, Schlagwort, Anzahl der Beiträge. Ein Klick filtert
  // den Verlauf nach dem Schlagwort (zurücksetzen über den Filter im Verlauf), der aktive Trend ist markiert.
  import { Icon } from '@designkatalog/mirage';
  import { social } from '../lib/social.svelte.js';
  import { navigate } from '../lib/router.svelte.js';
  import { plural } from '../lib/format.js';
  import { CARD, EYEBROW, FOCUS } from '../lib/classes.js';

  const uid = $props.id();

  function pick(tag) {
    social.tag = social.tag === tag ? null : tag;
    navigate('start');
  }
</script>

<section data-el="mirage/social-trends" aria-labelledby="{uid}-title" class={[CARD, 'p-5']}>
  <h2 id="{uid}-title" class={EYEBROW}>Trends</h2>
  <ol class="mt-3 -mx-2 space-y-0.5">
    {#each social.trends as [tag, posts], i (tag)}
      <li>
        <button
          type="button"
          aria-pressed={social.tag === tag}
          class={[
            'flex min-h-12 w-full items-center gap-3 rounded-xl px-2 py-2 text-left ring-1 transition duration-200',
            social.tag === tag
              ? 'bg-violet-100 ring-violet-300/70 dark:bg-violet-950/50 dark:ring-violet-400/30'
              : 'ring-transparent hover:bg-snow-flurry-50/70 hover:ring-snow-flurry-100 dark:hover:bg-violet-400/20 dark:hover:ring-violet-400/40',
            FOCUS,
          ]}
          onclick={() => pick(tag)}
        >
          <span class="w-5 text-center text-sm font-semibold text-gray-400 tabular-nums dark:text-zinc-600">{i + 1}</span>
          <span class="min-w-0 flex-1">
            <span class="block truncate text-sm font-semibold text-gray-900 dark:text-white">{tag}</span>
            <span class="block text-xs text-gray-500 dark:text-zinc-500">{plural(posts, 'Beitrag', 'Beiträge')}</span>
          </span>
          <Icon name={social.tag === tag ? 'check' : 'arrow-trend-up'} class="text-xs text-gray-400 dark:text-zinc-500" />
        </button>
      </li>
    {/each}
  </ol>
</section>
