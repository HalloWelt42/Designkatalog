<script>
  // strukturblick/social-post - Beitrag: Kopfzeile mit Avatar, Text mit Schlagwörtern als Filter, Bilder, Tonstück oder
  // Umfrage, darunter die Aktionen (Gefällt mir, Kommentare, Teilen, Merken). Kommentare klappen darunter auf.
  import { Card, ToggleButton, Button, IconButton } from '@designkatalog/strukturblick';
  import AuthorLine from './AuthorLine.svelte';
  import PostMedia from './PostMedia.svelte';
  import AudioTile from './AudioTile.svelte';
  import Poll from './Poll.svelte';
  import Comments from './Comments.svelte';
  import { mediaByPost } from '../data.js';
  import { net, toggleLike, toggleSave, share, vote, tagsOf, setTrend } from '../lib/social.svelte.js';
  import { viewport } from '../lib/viewport.svelte.js';

  /** @type {{ post: import('../lib/social.svelte.js').Post, onopenmedia: (images: string[], index: number) => void }} */
  let { post, onopenmedia } = $props();

  let open = $state(false);
  const liked = $derived(net.liked.includes(post.id));
  const saved = $derived(net.saved.includes(post.id));
  const commentCount = $derived(post.comments + Math.max(0, (net.comments[post.id]?.length ?? 0) - 1));
  const images = $derived(mediaByPost[post.id] ?? []);
  const tags = $derived(tagsOf(post.id));
  const size = $derived(viewport.wide ? 'md' : 'lg');
</script>

<Card as="article" class="gap-3">
  <div data-el="strukturblick/social-post" class="flex flex-col gap-3">
    <AuthorLine id={post.author} ago={post.ago} />
    <p class="m-0 leading-[1.55] [overflow-wrap:anywhere]">{post.text}</p>
    {#if tags.length}
      <div class="flex flex-wrap gap-2">
        {#each tags as tag (tag)}
          <Button variant="quiet" size={viewport.wide ? 'sm' : 'lg'} onclick={() => setTrend(tag)} class="font-sb-mono text-sb-akzent">{tag}</Button>
        {/each}
      </div>
    {/if}
    {#if images.length}<PostMedia {images} onopen={(i) => onopenmedia(images, i)} />{/if}
    {#if post.media === 'audio'}<AudioTile id={post.id} />{/if}
    {#if post.poll}<Poll {size} options={post.poll} chosen={net.votes[post.id]} onvote={(i) => vote(post, i)} />{/if}
    <div class="flex flex-wrap items-center gap-2">
      <ToggleButton {size} icon="heart" pressed={liked} onchange={() => toggleLike(post)} count={post.likes + (liked ? 1 : 0)} aria-label="Gefällt mir">
        <span class={!viewport.wide && 'sb-nur-vorleser'}>Gefällt mir</span>
      </ToggleButton>
      <ToggleButton {size} icon="comment" pressed={open} onchange={(v) => (open = v)} count={commentCount} aria-expanded={open} aria-label="Kommentare">
        <span class="sb-nur-vorleser">Kommentare</span>
      </ToggleButton>
      <Button {size} icon="share-nodes" count={post.shares} onclick={() => share(post)} aria-label="Teilen"><span class="sb-nur-vorleser">Teilen</span></Button>
      <IconButton {size} icon="bookmark" label={saved ? 'Gemerkt, entfernen' : 'Merken'} pressed={saved} onclick={() => toggleSave(post)} class="ml-auto" />
    </div>
    {#if open}<Comments postId={post.id} />{/if}
  </div>
</Card>
