<script>
  // Kommentare zu einem Beitrag: Liste mit Avatar, Name, Datum und Text, je Eintrag "Antworten"
  // (setzt die Anrede ins Formular). Ohne Kommentare ein leerer Zustand. Darunter das Formular.
  import { Avatar, Button, EmptyState } from '@designkatalog/mirage';
  import CommentForm from './CommentForm.svelte';
  import { person, longDate } from '../posts.js';

  /** @type {{ comments: Array<{ id: string, author: string, date: string, text: string }> }} */
  let { comments } = $props();

  /** @type {CommentForm | undefined} */ let form = $state();

  const entries = $derived(comments.map((comment) => ({ ...comment, person: person(comment.author) })));
</script>

<section data-el="mirage/blog-comments" aria-labelledby="kommentare-titel">
  <h2 id="kommentare-titel" class="flex items-center gap-2 text-2xl font-semibold text-gray-900 dark:text-white">
    Kommentare
    <span class="rounded-full bg-gray-100 px-2.5 py-0.5 text-sm font-medium text-gray-600 tabular-nums dark:bg-mirage dark:text-zinc-400">{entries.length}</span>
  </h2>
  {#if entries.length}
    <ol class="mt-6 flex flex-col gap-4">
      {#each entries as comment (comment.id)}
        <li class="flex gap-4 rounded-2xl bg-gray-100 p-5 dark:bg-mirage">
          <Avatar name={comment.person?.name ?? 'Gast'} tone={comment.person?.tone} />
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-baseline gap-x-2">
              <span class="font-medium text-gray-900 dark:text-white">{comment.person?.name ?? 'Gast'}</span>
              <time class="text-xs text-gray-500 dark:text-gray-400" datetime={comment.date}>{longDate(comment.date)}</time>
            </div>
            <p class="mt-1.5 leading-relaxed text-pretty text-gray-600 dark:text-zinc-400">{comment.text}</p>
            <Button variant="ghost" size="sm" icon="reply" class="mt-2 -ml-3 min-h-11 sm:min-h-0" onclick={() => form?.replyTo(comment.person?.name.split(' ')[0] ?? 'Gast')}>
              Antworten
            </Button>
          </div>
        </li>
      {/each}
    </ol>
  {:else}
    <EmptyState variant="dashed" icon="comments" title="Noch keine Kommentare" class="mt-6 py-10">Der erste Gedanke zu diesem Beitrag fehlt noch.</EmptyState>
  {/if}
  <div class="mt-8">
    <CommentForm bind:this={form} />
  </div>
</section>
