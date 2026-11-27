<script>
  // Gemerkte Beiträge, mit Leerzustand.
  import { Button, EmptyState } from '@designkatalog/mirage';
  import PostCard from '../parts/PostCard.svelte';
  import { social } from '../lib/social.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { plural } from '../lib/format.js';
  import { MUTED } from '../lib/classes.js';
</script>

<div class="space-y-4">
  <div class="flex items-baseline justify-between gap-4">
    <h1 class="hidden text-2xl font-bold text-gray-800 md:block dark:text-white">Gemerkt</h1>
    <p class={['text-sm', MUTED]}>{plural(social.saved.length, 'Beitrag', 'Beiträge')} gemerkt</p>
  </div>
  {#if social.saved.length}
    <ul class="space-y-4" aria-label="Gemerkte Beiträge">
      {#each social.saved as post (post.id)}
        <li><PostCard {post} /></li>
      {/each}
    </ul>
  {:else}
    <EmptyState icon="bookmark" title="Noch nichts gemerkt">
      Tippe bei einem Beitrag auf das Lesezeichen, dann findest du ihn hier wieder.
      {#snippet actions()}
        <Button variant="primary" shape="pill" href={href('start')}>Zum Verlauf</Button>
      {/snippet}
    </EmptyState>
  {/if}
</div>
