<script>
  // Autorenkasten unter dem Beitrag: großer Avatar, Name, Rolle, kurze Vorstellung,
  // Folgen (Umschalter) und Verweis auf alle Beiträge dieser Person.
  import { Avatar, Eyebrow, ToggleButton, Link } from '@designkatalog/mirage';
  import { href } from '../lib/router.svelte.js';
  import { reactions } from '../lib/reactions.svelte.js';
  import { person, posts } from '../posts.js';

  /** @type {{ authorId: string }} */
  let { authorId } = $props();

  const author = $derived(person(authorId));
  const count = $derived(posts.filter((p) => p.author === authorId).length);
  const following = $derived(!!reactions.following[authorId]);
</script>

{#if author}
  <section data-el="mirage/blog-author-box" class="flex flex-col gap-5 rounded-2xl bg-gray-100 p-6 sm:flex-row sm:items-start md:p-8 dark:bg-mirage" aria-labelledby="autor-name">
    <Avatar name={author.name} tone={author.tone} size="md" />
    <div class="min-w-0 flex-1">
      <Eyebrow variant="aside" class="text-xs">Geschrieben von</Eyebrow>
      <div class="mt-1 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="autor-name" class="text-xl font-semibold text-gray-900 dark:text-white">{author.name}</h2>
          <p class="text-sm text-gray-500 dark:text-gray-400">{author.role} · {author.city}</p>
        </div>
        <ToggleButton
          shape="pill"
          icon="plus"
          iconPressed="check"
          bind:pressed={() => following, (on) => (reactions.following[authorId] = on)}
          class="min-h-11"
        >
          {following ? 'Du folgst' : 'Folgen'}
        </ToggleButton>
      </div>
      {#if author.bio}<p class="mt-3 leading-relaxed text-gray-600 dark:text-zinc-400">{author.bio}</p>{/if}
      <Link href={href({ autorin: author.id })} tone="indigo" class="mt-4 min-h-11 sm:min-h-0">
        {count === 1 ? 'Ein Beitrag' : `Alle ${count} Beiträge`} von {author.name.split(' ')[0]}
      </Link>
    </div>
  </section>
{/if}
