<script>
  // Gemerkte Beiträge dieser Sitzung; leer ein Leerzustand mit dem Weg zurück zu allen Beiträgen.
  import { Grid, EmptyState, Button, Heading, Lead } from '@designkatalog/kiste';
  import { href } from '../lib/router.svelte.js';
  import { saved } from '../lib/state.svelte.js';
  import { posts } from '../posts.js';
  import PostCard from '../parts/PostCard.svelte';
  import PostList from '../parts/PostList.svelte';

  /** @type {{ phone?: boolean }} */
  let { phone = false } = $props();
  const list = $derived(posts.filter((p) => saved.ids.includes(p.id)));
</script>

{#if phone}
  <div class="grid gap-1">
    <Heading level={1}>Gemerkt</Heading>
    <Lead><b>{list.length}</b> {list.length === 1 ? 'Beitrag' : 'Beiträge'} zum späteren Lesen</Lead>
  </div>
{/if}
{#if list.length}
  {#if phone}
    <PostList items={list} variant="zeilen" label="Gemerkte Beiträge" />
  {:else}
    <Grid pattern="karten">{#each list as post (post.id)}<PostCard {post} level={2} />{/each}</Grid>
  {/if}
{:else}
  <EmptyState icon="bookmark" title="Noch nichts gemerkt" text="Mit Merken legst du Beiträge für später hierher.">
    {#snippet action()}<Button variant="primary" icon="book-open" href={href()}>Zu den Beiträgen</Button>{/snippet}
  </EmptyState>
{/if}
