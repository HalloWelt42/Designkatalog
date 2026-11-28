<script>
  // Verfasserkasten unter dem Artikel: großer Avatar, Name, Aufgabe und Ort, kurze Vorstellung, Zahl der Beiträge
  // in Mono und der Weg zu allen Beiträgen dieser Person.
  import { Card, Avatar, Button, Counter } from '@designkatalog/strukturblick';
  import { href } from '../lib/router.svelte.js';
  import { mode } from '../lib/screen.svelte.js';
  import { authorById, postsBy } from '../posts.js';

  /** @type {{ id: string }} */
  let { id } = $props();
  const person = $derived(authorById(id));
</script>

<div data-el="strukturblick/blog-author-box" class="min-w-0">
  <Card title="Verfasser" icon="user-pen">
    <div class="flex min-w-0 items-start gap-3">
      <Avatar label={person.name} size="lg" />
      <div class="flex min-w-0 flex-1 flex-col gap-1">
        <span class="text-sb-titel font-semibold">{person.name}</span>
        <span class="text-sb-klein text-sb-text-3">{person.role} · {person.city}</span>
        {#if person.bio}<p class="m-0 mt-1 text-sb-text-2">{person.bio}</p>{/if}
      </div>
    </div>
    {#snippet footer()}
      <Button icon="list" href={href({ seite: 'verfasser', id })} size={mode() === 'phone' ? 'lg' : 'md'}>
        Alle Beiträge
        {#snippet after()}<Counter value={postsBy(id).length} />{/snippet}
      </Button>
    {/snippet}
  </Card>
</div>
