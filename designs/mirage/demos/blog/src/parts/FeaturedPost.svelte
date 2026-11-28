<script>
  // Hervorgehobener neuester Beitrag: große Blog-Karte mit Titelbild, Schlagworten, Titel, Anriss,
  // Autorin, Datum und Lesedauer. Telefon gestapelt, ab md Bild und Text nebeneinander.
  import { Avatar, Badge, CardArrow, StretchedLink } from '@designkatalog/mirage';
  import PostCover from './PostCover.svelte';
  import { href } from '../lib/router.svelte.js';
  import { person, longDate } from '../posts.js';

  /** @type {{ post: any }} */
  let { post } = $props();

  const author = $derived(person(post.author));
</script>

<article
  data-el="mirage/blog-featured-post"
  class="group relative z-0 overflow-hidden rounded-2xl bg-zinc-200/60 transition duration-300 hover:bg-violet-200/60 md:grid md:grid-cols-2 lg:grid-cols-5 dark:bg-mirage dark:hover:bg-violet-500/10"
>
  <PostCover {post} eager class="h-56 sm:h-72 md:h-full md:min-h-80 lg:col-span-3" />
  <div class="flex flex-col p-7 md:p-8 lg:col-span-2 xl:p-10">
    <div class="flex flex-wrap items-center gap-2">
      <Badge variant="new">Neu</Badge>
      {#each post.tags as tag (tag)}<Badge variant="category">{tag}</Badge>{/each}
    </div>
    <h2 class="mt-4 text-2xl leading-snug font-semibold text-pretty text-gray-900 sm:text-3xl dark:text-white">
      <StretchedLink href={href({ seite: 'artikel', id: post.id })}>{post.title}</StretchedLink>
    </h2>
    <p class="mt-3 leading-relaxed text-pretty text-gray-600 dark:text-zinc-400">{post.teaser}</p>
    <div class="mt-auto flex items-center justify-between gap-4 pt-7">
      {#if author}
        <div class="flex min-w-0 items-center gap-3">
          <Avatar name={author.name} tone={author.tone} />
          <div class="min-w-0 text-sm">
            <div class="truncate font-medium text-gray-800 dark:text-white">{author.name}</div>
            <div class="text-xs text-gray-500 dark:text-gray-400">
              <time datetime={post.date}>{longDate(post.date)}</time> · {post.minutes} Min. Lesezeit
            </div>
          </div>
        </div>
      {/if}
      <CardArrow class="size-4 shrink-0 transition duration-300 will-change-transform motion-safe:group-hover:translate-x-1" />
    </div>
  </div>
  <div class="absolute -top-10 -left-10 -z-10 h-3/4 w-40 rounded-full bg-white opacity-0 blur-3xl transition duration-300 group-hover:opacity-100 dark:bg-white/15" aria-hidden="true"></div>
</article>
