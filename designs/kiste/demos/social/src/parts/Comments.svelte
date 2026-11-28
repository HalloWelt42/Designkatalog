<script>
  // kiste/social-comments - Kommentare unter einem Beitrag: je Kommentar Avatar, Name, Zeit und Text, getrennt durch
  // gestrichelte Linien; darunter ein Feld mit "Antworten". Ohne Text ist Antworten gesperrt und nennt den Grund.
  import { MediaObject, Avatar, Field, Input, Button } from '@designkatalog/kiste';
  import { personById } from '@designkatalog/demo-content';
  import { ME, commentsOf, addComment } from '../lib/social.svelte.js';

  /** @type {{ id: string }} */
  let { id } = $props();

  let draft = $state('');
  const list = $derived(commentsOf(id));

  function send(event) {
    event.preventDefault();
    if (!draft.trim()) return;
    addComment(id, draft);
    draft = '';
  }
</script>

<section data-el="kiste/social-comments" id="kommentare-{id}" aria-label="Kommentare" class="grid gap-3 border-t border-dashed border-ki-papier-linie pt-3">
  {#if list.length}
    <ul class="grid">
      {#each list as comment (comment.id)}
        {@const who = personById(comment.author)}
        <li class="border-b border-dashed border-ki-papier-linie py-2 last:border-b-0">
          <MediaObject title={who.name} sub={comment.ago} align="start">
            {#snippet media()}<Avatar name={who.name} size="sm" tone={comment.author === ME ? 'tinte' : 'messing'} />{/snippet}
            <span class="ki-umbruch">{comment.text}</span>
          </MediaObject>
        </li>
      {/each}
    </ul>
  {:else}
    <p class="text-ki-klein text-ki-tinte-leise">Noch keine Kommentare.</p>
  {/if}
  <form class="grid gap-2" onsubmit={send}>
    <Field label="Dein Kommentar">
      <Input bind:value={draft} placeholder="Freundlich antworten" autocomplete="off" />
    </Field>
    <div class="flex flex-wrap items-center gap-2">
      <Button type="submit" size="sm" icon="reply" disabled={!draft.trim()} reason="Erst etwas schreiben">Antworten</Button>
    </div>
  </form>
</section>
