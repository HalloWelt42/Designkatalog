<script>
  // Kommentare zum Beitrag: Liste mit Avatar, Name, Datum in Mono und Text, eigene Kommentare dieser Sitzung mit
  // Marke "neu". Darunter das Formular mit Name und Text samt Zeichenzähler und Prüfung. Senden legt den Kommentar
  // nur in dieser Sitzung ab, meldet das und sendet nichts. Ohne Kommentare steht ein Leerzustand.
  import { Card, Avatar, Badge, Counter, Field, Input, Textarea, Button, EmptyState } from '@designkatalog/strukturblick';
  import { formatDate } from '@designkatalog/demo-content';
  import { commentsOf, addComment, notify } from '../lib/state.svelte.js';
  import { mode } from '../lib/screen.svelte.js';
  import { authorById } from '../posts.js';

  /** @type {{ postId: string }} */
  let { postId } = $props();

  const list = $derived(commentsOf(postId));
  const phone = $derived(mode() === 'phone');
  const MAX = 500;

  let name = $state('');
  let text = $state('');
  let tried = $state(false);
  const nameError = $derived(tried && !name.trim() ? 'Bitte einen Namen angeben.' : undefined);
  const textError = $derived(tried && text.trim().length < 3 ? 'Der Kommentar braucht mindestens drei Zeichen.' : undefined);

  /** @param {SubmitEvent} event */
  function submit(event) {
    event.preventDefault();
    tried = true;
    if (nameError || textError) return;
    addComment(postId, name.trim(), text.trim());
    notify('Kommentar abgelegt. Er ist nur in dieser Sitzung sichtbar, gesendet wurde nichts.');
    text = '';
    tried = false;
  }
</script>

<section data-el="strukturblick/blog-comments" aria-labelledby="kommentare-titel" class="flex min-w-0 flex-col gap-3">
  <h2 id="kommentare-titel" class="m-0 flex items-center gap-2 text-sb-titel font-semibold">
    Kommentare <Counter value={list.length} tone="accent" />
  </h2>
  {#if list.length}
    <ol class="m-0 flex list-none flex-col gap-2 p-0">
      {#each list as comment (comment.id)}
        {@const who = comment.author ? authorById(comment.author).name : (comment.name ?? 'Gast')}
        <li class="grid grid-cols-[auto_minmax(0,1fr)] gap-3 bg-sb-panel-2 px-3 py-2.5 sb-erhaben-flach">
          <Avatar label={who} size="md" />
          <div class="flex min-w-0 flex-col gap-1">
            <span class="flex flex-wrap items-center gap-x-3 gap-y-0.5">
              <span class="font-semibold">{who}</span>
              <span class="font-sb-mono text-sb-marke whitespace-nowrap text-sb-text-3">{formatDate(comment.date)}</span>
              {#if comment.own}<Badge tone="good" icon="circle-check">neu</Badge>{/if}
            </span>
            <p class="m-0 text-sb-text-1 [overflow-wrap:break-word]">{comment.text}</p>
          </div>
        </li>
      {/each}
    </ol>
  {:else}
    <EmptyState icon="comments" title="Noch keine Kommentare">Schreib den ersten Kommentar zu diesem Beitrag.</EmptyState>
  {/if}

  <Card title="Kommentar schreiben" icon="pen">
    <form class="flex flex-col gap-3" novalidate onsubmit={submit}>
      <Field label="Name" required error={nameError}>
        {#snippet children(c)}<Input {...c} bind:value={name} autocomplete="nickname" size={phone ? 'lg' : 'md'} />{/snippet}
      </Field>
      <Field label="Kommentar" required error={textError}>
        {#snippet children(c)}<Textarea {...c} bind:value={text} rows={4} maxlength={MAX} placeholder="Was denkst du dazu?" />{/snippet}
      </Field>
      <div class="flex flex-wrap items-center gap-2">
        <Button type="submit" variant="primary" icon="paper-plane" size={phone ? 'lg' : 'md'}>Kommentar ablegen</Button>
        <span class="text-sb-klein text-sb-text-3">Wird nicht gesendet.</span>
      </div>
    </form>
  </Card>
</section>
