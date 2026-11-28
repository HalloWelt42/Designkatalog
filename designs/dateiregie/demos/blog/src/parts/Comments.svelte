<script>
  // dateiregie/blog-comments - Kommentare: Liste mit Avatar, Name und Datum in Chakra Petch, eigene Kommentare mit
  // Schildchen; darunter das Formular mit Prüfung (Name und Text Pflicht, Text höchstens 500 Zeichen).
  // Senden legt den Kommentar nur in dieser Sitzung ab und meldet es.
  import { Panel, MediaObject, Avatar, Badge, Field, Input, Textarea, Button, EmptyState } from '@designkatalog/dateiregie';
  import { formatDate, initials, personById } from '@designkatalog/demo-content';
  import { commentsOf, addComment, toasts } from '../lib/state.svelte.js';

  /** @type {{ post: import('../posts.js').Post, phone?: boolean }} */
  let { post, phone = false } = $props();

  const list = $derived(commentsOf(post.id));
  let name = $state('');
  let text = $state('');
  let tried = $state(false);
  const LIMIT = 500;

  const nameError = $derived(tried && !name.trim() ? 'Bitte einen Namen angeben.' : undefined);
  const textError = $derived(
    tried && !text.trim() ? 'Bitte einen Kommentar schreiben.' : text.length > LIMIT ? `Höchstens ${LIMIT} Zeichen, ${text.length - LIMIT} zu viel.` : undefined,
  );

  /** @param {SubmitEvent} event */
  function submit(event) {
    event.preventDefault();
    tried = true;
    if (!name.trim() || !text.trim() || text.length > LIMIT) return;
    addComment(post.id, name.trim(), text.trim());
    toasts.push('Kommentar steht unter dem Beitrag. Er gilt nur in dieser Sitzung.', 'gut');
    text = '';
    tried = false;
  }
  const who = (c) => (c.author ? (personById(c.author)?.name ?? 'Gast') : (c.name ?? 'Gast'));
</script>

<Panel title="Kommentare ({list.length})" icon="comments" label="Kommentare">
  <div data-el="dateiregie/blog-comments" class="grid gap-4">
    {#if list.length}
      <ol class="m-0 grid list-none gap-0 p-0">
        {#each list as c (c.id)}
          <li class="border-t border-dr-rand py-3 first:border-t-0 first:pt-0">
            <MediaObject title={who(c)} align="start">
              {#snippet media()}<Avatar initials={initials(who(c))} label={who(c)} tone={c.own ? 'info' : 'akzent'} />{/snippet}
              <p class="text-dr-klein leading-normal text-dr-text">{c.text}</p>
              {#snippet aside()}
                {#if c.own}<Badge tone="info">Von dir</Badge>{/if}
                <span class="dr-zahl text-dr-marke whitespace-nowrap text-dr-text-2">{formatDate(c.date)}</span>
              {/snippet}
            </MediaObject>
          </li>
        {/each}
      </ol>
    {:else}
      <EmptyState icon="comments" title="Noch keine Kommentare">Der erste Kommentar steht gleich hier.</EmptyState>
    {/if}

    <form class="grid gap-3 border-t border-dr-rand pt-3" onsubmit={submit} novalidate>
      <Field label="Name" required error={nameError}>
        {#snippet children({ id, describedby, invalid })}
          <Input {id} {describedby} {invalid} bind:value={name} size={phone ? 'lg' : 'md'} autocomplete="nickname" />
        {/snippet}
      </Field>
      <Field label="Kommentar" required help="{text.length} von {LIMIT} Zeichen" error={textError}>
        {#snippet children({ id, describedby, invalid })}
          <Textarea {id} {describedby} {invalid} bind:value={text} rows={4} />
        {/snippet}
      </Field>
      <div class="flex flex-wrap justify-end gap-2">
        <Button type="submit" variant="primary" icon="paper-plane" size={phone ? 'lg' : 'md'} block={phone}>Kommentar senden</Button>
      </div>
    </form>
  </div>
</Panel>
