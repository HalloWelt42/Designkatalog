<script>
  // strukturblick/social-comments - Kommentare unter einem Beitrag: je Kommentar Kopfzeile und Text eingerückt,
  // darunter ein Feld zum Antworten mit Senden (Enter sendet). Der neue Kommentar erscheint sofort am Ende.
  import { Input, IconButton } from '@designkatalog/strukturblick';
  import AuthorLine from './AuthorLine.svelte';
  import { net, addComment, meName } from '../lib/social.svelte.js';
  import { viewport } from '../lib/viewport.svelte.js';

  /** @type {{ postId: string }} */
  let { postId } = $props();
  let text = $state('');
  const list = $derived(net.comments[postId] ?? []);

  function submit(event) {
    event.preventDefault();
    if (!text.trim()) return;
    addComment(postId, text.trim());
    text = '';
  }
</script>

<div data-el="strukturblick/social-comments" class="flex flex-col gap-3 bg-sb-panel-2 p-3 sb-mulde">
  {#each list as c (c.id)}
    <div class="flex flex-col gap-1">
      <AuthorLine id={c.author} ago={c.ago} size="sm" />
      <p class="m-0 pl-[calc(var(--sb-zeile)-0.5rem+0.75rem)] text-sb-klein [overflow-wrap:anywhere]">{c.text}</p>
    </div>
  {/each}
  <form class="flex items-center gap-2" onsubmit={submit}>
    <Input bind:value={text} label="Antwort als {meName}" placeholder="Antworten" size={viewport.wide ? 'md' : 'lg'} class="min-w-0 flex-1" />
    <IconButton type="submit" icon="paper-plane" label="Antwort senden" variant="primary" size={viewport.wide ? 'md' : 'lg'} disabled={!text.trim()} />
  </form>
</div>
