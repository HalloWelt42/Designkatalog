<script>
  // Verfasser: ohne Kennung alle als gleich hohe Karten, mit Kennung das Profil mit allen Beiträgen.
  import { Grid, Section, Heading, Lead } from '@designkatalog/kiste';
  import { authors, postsBy } from '../posts.js';
  import AuthorCard from '../parts/AuthorCard.svelte';
  import PostCard from '../parts/PostCard.svelte';
  import PostList from '../parts/PostList.svelte';

  /** @type {{ author?: any, phone?: boolean }} */
  let { author, phone = false } = $props();
  const list = $derived(author ? postsBy(author.id) : []);
</script>

{#if author}
  {#if phone}<Heading level={1}>{author.name}</Heading>{/if}
  <!-- eigene Hülle: im Rollfeld würde h-full der Karte die ganze Höhe nehmen -->
  <div class="min-w-0"><AuthorCard {author} big title="Über {author.name.split(' ')[0]}" /></div>
  <Section title="Beiträge" count="{list.length} {list.length === 1 ? 'Beitrag' : 'Beiträge'}">
    {#if phone}
      <PostList items={list} variant="zeilen" label="Beiträge von {author.name}" />
    {:else}
      <Grid pattern="karten">{#each list as post (post.id)}<PostCard {post} />{/each}</Grid>
    {/if}
  </Section>
{:else}
  {#if phone}
    <div class="grid gap-1"><Heading level={1}>Verfasser</Heading><Lead><b>{authors.length}</b> Menschen schreiben hier</Lead></div>
  {/if}
  <Grid pattern="drei">{#each authors as person (person.id)}<AuthorCard author={person} />{/each}</Grid>
{/if}
