<script>
  // Angaben zu einem Beitrag: Verfasser mit Avatar, Datum, Lesezeit und Kommentare in Mono. Werte brechen nie mitten
  // im Wert um; die Zeile als Ganzes bricht bei Platzmangel zwischen den Angaben um. linked macht den Namen zum Verweis.
  import { Avatar, Icon } from '@designkatalog/strukturblick';
  import { formatDate } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { commentsOf } from '../lib/state.svelte.js';
  import { authorById } from '../posts.js';

  /** @type {{ post: import('../posts.js').Post, linked?: boolean, avatar?: boolean, class?: string }} */
  let { post, linked = false, avatar = true, class: className = '' } = $props();

  const person = $derived(authorById(post.author));
  const count = $derived(commentsOf(post.id).length);
</script>

<div data-el="strukturblick/blog-post-meta" class={['flex flex-wrap items-center gap-x-4 gap-y-1 text-sb-klein text-sb-text-2', className]}>
  <span class="flex items-center gap-2">
    {#if avatar}<Avatar label={person.name} size="sm" />{/if}
    {#if linked}
      <a href={href({ seite: 'verfasser', id: person.id })} class="font-semibold text-sb-text-1 no-underline hover:underline sb-fokus">{person.name}</a>
    {:else}
      <span class="font-semibold text-sb-text-1">{person.name}</span>
    {/if}
  </span>
  <span class="flex items-center gap-1.5 font-sb-mono whitespace-nowrap"><Icon name="calendar" class="text-sb-text-3" />{formatDate(post.date)}</span>
  <span class="flex items-center gap-1.5 font-sb-mono whitespace-nowrap"><Icon name="clock" class="text-sb-text-3" />{post.minutes} min</span>
  <span class="flex items-center gap-1.5 font-sb-mono whitespace-nowrap" title="Kommentare"><Icon name="comment" class="text-sb-text-3" />{count}<span class="sb-nur-vorleser"> Kommentare</span></span>
</div>
