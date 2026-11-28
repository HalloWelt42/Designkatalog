<script>
  // dateiregie/social-saved - Gemerkte Beiträge als Tafel: je Beitrag Autor und Anfang des Texts; Zeigen springt zum
  // Beitrag im Verlauf, das Kreuz nimmt ihn aus Gemerkt. Ohne gemerkte Beiträge ein Leerzustand mit Hinweis.
  import { Panel, MediaObject, Avatar, IconButton, CloseButton, EmptyState, Counter } from '@designkatalog/dateiregie';
  import { personById, initials } from '@designkatalog/demo-content';
  import { net, postById, toggleSave } from '../lib/social.svelte.js';

  /** @type {{ phone?: boolean, onshow?: (id: string) => void }} */
  let { phone = false, onshow } = $props();

  const posts = $derived(net.saved.map((id) => postById(id)).filter(Boolean));
  const short = (text) => (text.length > 64 ? `${text.slice(0, 62).trimEnd()} ...` : text);
</script>

<div data-el="dateiregie/social-saved" class="min-w-0">
  <Panel title="Gemerkt" icon="bookmark" iconVariant="regular">
    {#snippet head()}<Counter value={posts.length} tone="leise" label="gemerkte Beiträge" />{/snippet}
    {#if posts.length}
      <ul class="m-0 grid list-none gap-3 p-0">
        {#each posts as post (post.id)}
          {@const who = personById(post.author)}
          <li>
            <MediaObject title={who.name} text={short(post.text)} align="start">
              {#snippet media()}<Avatar initials={initials(who.name)} label={who.name} size="sm" tone="neutral" />{/snippet}
              {#snippet aside()}
                <IconButton size={phone ? 'lg' : 'sm'} variant="quiet" icon="arrow-right" label="Beitrag von {who.name} zeigen" onclick={() => onshow?.(post.id)} />
                <CloseButton size={phone ? 'lg' : 'sm'} label="Aus Gemerkt entfernen" onclick={() => toggleSave(post.id)} />
              {/snippet}
            </MediaObject>
          </li>
        {/each}
      </ul>
    {:else}
      <EmptyState icon="bookmark" tone="leise" title="Noch nichts gemerkt" headingLevel={3}>Merken am Beitrag legt ihn hier ab.</EmptyState>
    {/if}
  </Panel>
</div>
