<script>
  // Zeile unter dem Artikelkopf: Autorin mit Avatar, Lesedauer und Schlagworte (als Filterlinks zur Startansicht).
  import { Avatar, Icon } from '@designkatalog/mirage';
  import { href } from '../lib/router.svelte.js';
  import { person } from '../posts.js';

  /** @type {{ post: any }} */
  let { post } = $props();

  const author = $derived(person(post.author));
</script>

<div data-el="mirage/blog-post-meta" class="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-gray-600 dark:text-zinc-400">
  {#if author}
    <a
      href={href({ autorin: author.id })}
      class="inline-flex min-h-11 items-center gap-2.5 rounded-full pr-2 transition duration-200 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 dark:hover:text-white"
    >
      <Avatar name={author.name} tone={author.tone} size="xs" />
      <span class="font-medium">{author.name}</span>
    </a>
  {/if}
  <span class="inline-flex items-center gap-1.5"><Icon name="clock" variant="regular" class="opacity-60" />{post.minutes} Minuten Lesezeit</span>
  <span class="flex flex-wrap items-center gap-1.5">
    {#each post.tags as tag (tag)}
      <a
        href={href({ schlagwort: tag })}
        class="inline-flex min-h-11 items-center rounded-full px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 sm:min-h-0"
      >
        <span class="rounded-full bg-purple-100 px-2 py-0.5 text-xs font-medium text-purple-700 transition duration-200 hover:bg-purple-200 dark:bg-purple-900/50 dark:text-purple-300 dark:hover:bg-purple-900/80">{tag}</span>
      </a>
    {/each}
  </span>
</div>
