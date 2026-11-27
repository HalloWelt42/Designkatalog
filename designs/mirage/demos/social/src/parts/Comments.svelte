<script>
  // Seitenteil mirage/social-comments - aufgeklapptes Kommentarfeld: letzte Kommentare als Sprechblasen, Hinweis auf
  // ältere, Eingabe mit Senden-Taste. Fokus springt beim Aufklappen ins Feld.
  import { Avatar, Input, IconButton } from '@designkatalog/mirage';
  import { personById } from '@designkatalog/demo-content';
  import { social } from '../lib/social.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { avatarTone, limits } from '../data.js';
  import { plural } from '../lib/format.js';

  /** @type {{ post: import('../lib/social.svelte.js').Post, id: string }} */
  let { post, id } = $props();

  let text = $state('');
  /** @type {HTMLInputElement | null} */ let field = $state(null);

  const older = $derived(Math.max(0, post.comments - post.commentList.length));
  const me = $derived(social.me);

  $effect(() => {
    field?.focus({ preventScroll: true });
  });

  function submit(event) {
    event.preventDefault();
    if (social.addComment(post, text)) text = '';
  }
</script>

<div data-el="mirage/social-comments" {id} class="mt-4 border-t border-black/5 pt-4 dark:border-white/10">
  {#if older > 0}
    <p class="mb-3 text-xs text-gray-500 dark:text-zinc-500">{plural(older, 'älterer Kommentar', 'ältere Kommentare')} hier nicht gezeigt</p>
  {/if}
  {#if post.commentList.length}
    <ul class="space-y-3" aria-label="Kommentare">
      {#each post.commentList as comment (comment.id)}
        {@const person = personById(comment.who)}
        <li class="flex gap-2.5">
          <a href={href('profil', person.id)} tabindex="-1" aria-hidden="true" class="shrink-0"><Avatar name={person.name} tone={avatarTone[person.id]} size="xs" /></a>
          <div class="min-w-0 rounded-2xl rounded-tl-md bg-white/70 px-3.5 py-2 dark:bg-slate-950/30">
            <p class="text-xs">
              <a href={href('profil', person.id)} class="font-semibold text-gray-900 hover:underline dark:text-white">{person.name}</a>
              <span class="text-gray-500 dark:text-zinc-500">· {comment.ago}</span>
            </p>
            <p class="mt-0.5 text-sm leading-relaxed text-gray-700 dark:text-zinc-300">{comment.text}</p>
          </div>
        </li>
      {/each}
    </ul>
  {:else}
    <p class="text-sm text-gray-500 dark:text-zinc-500">Noch keine Kommentare. Schreib den ersten.</p>
  {/if}

  <form class="mt-4 flex items-center gap-2.5" onsubmit={submit}>
    <Avatar name={me.name} tone={avatarTone[me.id]} size="xs" class="max-sm:hidden" />
    <Input
      bind:value={text}
      bind:ref={field}
      placeholder="Antworten"
      aria-label="Kommentar schreiben"
      maxlength={limits.comment}
      enterkeyhint="send"
      inputClass="max-md:h-11"
    >
      {#snippet trailing()}
        <IconButton type="submit" label="Kommentar senden" icon="paper-plane" size="sm" shape="round" disabled={!text.trim()} />
      {/snippet}
    </Input>
  </form>
</div>
