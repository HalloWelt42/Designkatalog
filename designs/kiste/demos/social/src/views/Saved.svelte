<script>
  // Gemerkt: alle gemerkten Beiträge in der Reihenfolge des Merkens; leer mit einem Weg zurück in den Verlauf.
  import { Stack, EmptyState, Button, Heading, Lead } from '@designkatalog/kiste';
  import { href } from '../lib/router.svelte.js';
  import { savedPosts } from '../lib/social.svelte.js';
  import PostCard from '../parts/PostCard.svelte';

  /** @type {{ phone: boolean, onopenmedia: (items: { id: string, caption: string }[], index: number) => void }} */
  let { phone, onopenmedia } = $props();

  const posts = $derived(savedPosts());
</script>

{#if phone}
  <div class="grid gap-1">
    <Heading level={1}>Gemerkt</Heading>
    <Lead><b>{posts.length}</b> {posts.length === 1 ? 'Beitrag' : 'Beiträge'} zum späteren Lesen</Lead>
  </div>
{/if}
<Stack gap={4}>
  {#each posts as post (post.id)}
    <PostCard {post} {onopenmedia} />
  {:else}
    <EmptyState icon="bookmark" title="Nichts gemerkt" text="Merken an einem Beitrag legt ihn hier ab.">
      {#snippet action()}<Button icon="house" href={href('start')}>Zum Verlauf</Button>{/snippet}
    </EmptyState>
  {/each}
</Stack>
