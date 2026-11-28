<script>
  // kiste/blog-comments - Kommentare: je Kommentar Nutzerbild, Name, Datum in Mono und Text; eigene Kommentare tragen
  // die Marke "von dir". Darunter das Formular mit Name und Text; leer Gesendetes nennt den Fehler am Feld. Senden legt
  // den Kommentar nur in dieser Sitzung ab und bietet Rückgängig.
  import { MediaObject, Avatar, Badge, Form, Field, Input, Textarea, Button } from '@designkatalog/kiste';
  import { comments, addComment, removeComment } from '../lib/state.svelte.js';
  import { notify } from '../lib/toasts.svelte.js';
  import { personById, formatDate } from '@designkatalog/demo-content';

  /** @type {{ postId: string, phone?: boolean }} */
  let { postId, phone = false } = $props();

  const list = $derived(comments.list.filter((c) => c.post === postId));
  let name = $state('');
  let text = $state('');
  let tried = $state(false);
  const nameError = $derived(tried && !name.trim() ? 'Bitte einen Namen angeben.' : undefined);
  const textError = $derived(tried && text.trim().length < 3 ? 'Der Kommentar braucht mindestens drei Zeichen.' : undefined);

  /** @param {SubmitEvent} event */
  function send(event) {
    event.preventDefault();
    tried = true;
    if (nameError || textError) return;
    const id = addComment(postId, name.trim(), text.trim());
    text = '';
    tried = false;
    notify('Kommentar gespeichert', { icon: 'comment', undo: () => removeComment(id) });
  }
</script>

<div data-el="kiste/blog-comments" class="grid min-w-0 gap-5">
  {#if list.length}
    <ol class="m-0 grid list-none gap-4 p-0">
      {#each list as comment (comment.id)}
        {@const who = comment.own ? comment.name : personById(comment.author)?.name}
        <li class="min-w-0 border-b border-dashed border-ki-papier-linie pb-4 last:border-b-0 last:pb-0">
          <MediaObject title={who ?? 'Gast'} sub={formatDate(comment.date)} align="start">
            {#snippet media()}<Avatar name={who ?? 'Gast'} tone={comment.own ? 'moos' : 'messing'} />{/snippet}
            {#snippet aside()}{#if comment.own}<Badge tone="gut" icon="user-pen" label="von dir" />{/if}{/snippet}
            <span class="text-ki-grund text-ki-tinte">{comment.text}</span>
          </MediaObject>
        </li>
      {/each}
    </ol>
  {:else}
    <p class="m-0 text-ki-tinte-leise">Noch keine Kommentare. Der erste darf gern kurz sein.</p>
  {/if}
  <Form layout="stacked" onsubmit={send} label="Kommentar schreiben">
    <Field label="Name" error={nameError}><Input bind:value={name} autocomplete="name" placeholder="Wie möchtest du heißen?" /></Field>
    <Field label="Kommentar" error={textError} hint="Erscheint nur in dieser Sitzung."><Textarea bind:value={text} rows={3} placeholder="Was dir dazu einfällt" /></Field>
    {#snippet footer()}
      <div class="flex"><Button type="submit" variant="primary" icon="paper-plane" size={phone ? 'lg' : 'md'} block={phone}>Senden</Button></div>
    {/snippet}
  </Form>
</div>
