<script>
  // Verlauf: Eingabekasten (Rechner, Tablet), aktiver Trend als Chip, Beiträge nach Auswahl, Trend und Suche.
  // Am Telefon stehen die Trends als Knöpfe über dem Verlauf, geschrieben wird über das Blatt.
  import { Card, Chip, Button, EmptyState } from '@designkatalog/strukturblick';
  import { social } from '@designkatalog/demo-content';
  import PostCard from '../parts/PostCard.svelte';
  import Composer from '../parts/Composer.svelte';
  import { net, feedPosts, setTrend } from '../lib/social.svelte.js';
  import { viewport } from '../lib/viewport.svelte.js';

  /** @type {{ onopenmedia: (images: string[], index: number) => void }} */
  let { onopenmedia } = $props();
  const posts = $derived(feedPosts());
</script>

<div class="flex flex-col gap-3">
  {#if viewport.wide}
    <Card><Composer /></Card>
  {:else}
    <Card title="Trends">
      <div class="flex flex-wrap gap-2">
        {#each social.trends as [tag] (tag)}
          <Button size="lg" onclick={() => setTrend(tag)} class="font-sb-mono" aria-pressed={net.trend === tag}>{tag}</Button>
        {/each}
      </div>
    </Card>
  {/if}
  {#if net.trend || net.query}
    <div class="flex flex-wrap items-center gap-2">
      {#if net.trend}<Chip field="trend" label={net.trend} size={viewport.wide ? 'md' : 'lg'} onremove={() => (net.trend = '')} removeLabel="Trend-Filter entfernen" />{/if}
      {#if net.query}<Chip field="suche" label={net.query} size={viewport.wide ? 'md' : 'lg'} onremove={() => (net.query = '')} removeLabel="Suche leeren" />{/if}
      <span class="text-sb-klein text-sb-text-2">{posts.length} {posts.length === 1 ? 'Beitrag' : 'Beiträge'}</span>
    </div>
  {/if}
  {#each posts as post (post.id)}
    <PostCard {post} {onopenmedia} />
  {:else}
    <Card>
      <EmptyState icon="magnifying-glass">Kein Beitrag passt zu dieser Auswahl.</EmptyState>
    </Card>
  {/each}
</div>
