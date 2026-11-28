<script>
  // dateiregie/social-comments - Kommentare unter einem Beitrag: je Kommentar Avatar, Name, Zeit und Text auf der
  // Bereichsfläche, darunter ein Feld zum Antworten. Antworten ist gesperrt, solange das Feld leer ist; der Grund steht
  // in der Kurzinfo. Enter sendet.
  import { Avatar, Input, Button, Tooltip, EmptyState } from '@designkatalog/dateiregie';
  import { personById, initials } from '@designkatalog/demo-content';
  import { commentsOf, addComment, me } from '../lib/social.svelte.js';

  /** @type {{ postId: string, phone?: boolean }} */
  let { postId, phone = false } = $props();

  let text = $state('');
  const list = $derived(commentsOf(postId));
  const empty = $derived(!text.trim());

  function send() {
    if (empty) return;
    addComment(postId, text);
    text = '';
  }
</script>

<section data-el="dateiregie/social-comments" aria-label="Kommentare" class="grid gap-2">
  {#if list.length}
    <ul class="m-0 grid list-none gap-2 p-0">
      {#each list as c (c.id)}
        {@const who = personById(c.author)}
        <li class="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2">
          <Avatar initials={initials(who.name)} label={who.name} size="sm" tone="neutral" />
          <div class="grid min-w-0 gap-0.5 rounded-dr-r2 bg-dr-bereich px-3 py-2">
            <span class="flex flex-wrap items-baseline gap-x-2 text-dr-marke">
              <b class="font-semibold text-dr-text">{who.name}</b><span class="text-dr-text-2">{c.ago}</span>
            </span>
            <p class="text-dr-klein text-dr-text dr-umbruch">{c.text}</p>
          </div>
        </li>
      {/each}
    </ul>
  {:else}
    <EmptyState icon="comment" tone="leise" title="Noch keine Kommentare" headingLevel={4}>Schreib die erste Antwort.</EmptyState>
  {/if}
  <form class="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2" onsubmit={(e) => { e.preventDefault(); send(); }}>
    <Avatar initials={initials(me.name)} label="Du, {me.name}" size="sm" />
    <Input bind:value={text} size={phone ? 'lg' : 'md'} placeholder="Antworten ..." aria-label="Antwort schreiben" maxlength="280" />
    <Tooltip text={empty ? 'Erst Text eingeben, dann antworten.' : 'Antwort senden'} reason={empty} align="end">
      {#snippet children(attrs)}
        <Button type="submit" variant="primary" size={phone ? 'lg' : 'md'} icon="paper-plane" disabled={empty} aria-label="Antwort senden" {...attrs}>
          <span class="@max-[30rem]/tafel:dr-nur-vorleser">Antworten</span>
        </Button>
      {/snippet}
    </Tooltip>
  </form>
</section>
