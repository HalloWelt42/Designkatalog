<script>
  // Profil: Kopf mit Titelbild und Kennzahlen, darunter Reiter Beiträge und Medien der Person.
  import { Tabs, AspectRatio, EmptyState } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import ProfileHeader from '../parts/ProfileHeader.svelte';
  import PostCard from '../parts/PostCard.svelte';
  import { postsBy } from '../lib/social.svelte.js';
  import { viewport } from '../lib/viewport.svelte.js';
  import { mediaByPost, captions } from '../data.js';

  /** @type {{ id: string, onopenmedia: (images: string[], index: number) => void }} */
  let { id, onopenmedia } = $props();
  const posts = $derived(postsBy(id));
  const images = $derived(posts.flatMap((p) => mediaByPost[p.id] ?? []));
  let tab = $state('beitraege');
  const options = $derived([
    { value: 'beitraege', label: 'Beiträge', icon: 'list', count: posts.length },
    { value: 'medien', label: 'Medien', icon: 'image', count: images.length },
  ]);
</script>

<div class="flex flex-col gap-3">
  <ProfileHeader {id} />
  <Tabs {options} bind:value={tab} label="Inhalte des Profils" size={viewport.wide ? 'md' : 'lg'}>
    {#snippet panel(value)}
      {#if value === 'beitraege'}
        <div class="flex flex-col gap-3">
          {#each posts as post (post.id)}
            <PostCard {post} {onopenmedia} />
          {:else}
            <EmptyState icon="feather">Noch keine Beiträge.</EmptyState>
          {/each}
        </div>
      {:else if images.length}
        <div class="grid grid-cols-2 gap-2 @container sm:grid-cols-3">
          {#each images as key, i (key)}
            <button type="button" class="block border-0 bg-transparent p-0 sb-fokus" aria-label="{captions[key]} groß zeigen" onclick={() => onopenmedia(images, i)}>
              <AspectRatio ratio="square" label={captions[key]}>
                {#snippet cover()}<Bild bild={bildFuer(key)} eager />{/snippet}
              </AspectRatio>
            </button>
          {/each}
        </div>
      {:else}
        <EmptyState icon="image">Keine Bilder in den Beiträgen.</EmptyState>
      {/if}
    {/snippet}
  </Tabs>
</div>
