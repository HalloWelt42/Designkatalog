<script>
  // dateiregie/social-post - Beitrag als Tafel: Kopf mit Avatar, Name (führt zum Profil), Kennung und Zeit, rechts die
  // Art des Anhangs als Schildchen (am Telefon unter dem Namen) und das Menü Mehr (am Telefon 44 px). Darunter Text, Schlagwörter als stille Knöpfe (filtern den
  // Verlauf), Anhang (Bild, Galerie, Ton, Umfrage), Aktionen und aufklappbare Kommentare.
  import { Panel, Avatar, Badge, FileKindBadge, Menu, Button } from '@designkatalog/dateiregie';
  import { personById, initials } from '@designkatalog/demo-content';
  import PostMedia from './PostMedia.svelte';
  import AudioTile from './AudioTile.svelte';
  import Poll from './Poll.svelte';
  import PostActions from './PostActions.svelte';
  import Comments from './Comments.svelte';
  import { href, navigate } from '../lib/router.svelte.js';
  import { net, tagsOf, setTrend, hidePost, copyLink, ME } from '../lib/social.svelte.js';
  import { mediaByPost, audioLength } from '../data.js';

  /**
   * @type {{ post: import('../lib/social.svelte.js').Post, phone?: boolean, onopenmedia?: (images: string[], index: number) => void }}
   */
  let { post, phone = false, onopenmedia } = $props();

  const author = $derived(personById(post.author));
  const tags = $derived(tagsOf(post.id));
  const images = $derived(mediaByPost[post.id] ?? []);
  let commentsShown = $state(net.commentsOpen);

  /** @param {string} id */
  function onmenu(id) {
    if (id === 'profil') navigate(href('profil', post.author));
    if (id === 'kopieren') copyLink(post.id);
    if (id === 'ausblenden') hidePost(post.id);
  }

  const menuItems = $derived([
    { id: 'profil', label: `Profil von ${author.name}`, icon: 'user' },
    { id: 'kopieren', label: 'Verweis kopieren', icon: 'link' },
    { separator: true },
    { id: 'ausblenden', label: 'Beitrag ausblenden', icon: 'eye-slash', danger: true, disabled: post.author === ME, reason: 'Eigene Beiträge bleiben sichtbar.' },
  ]);
</script>

{#snippet kind()}
  {#if post.media === 'wide' || post.media === 'gallery'}
    <FileKindBadge ending="jpg" />
  {:else if post.media === 'audio'}
    <FileKindBadge ending="mp3" />
  {:else if post.poll}
    <Badge tone="info" icon="square-poll-vertical">Umfrage</Badge>
  {/if}
{/snippet}

<article data-el="dateiregie/social-post" id="beitrag-{post.id}" aria-label="Beitrag von {author.name}" class="min-w-0 scroll-mt-20">
  <Panel as="div" label="Beitrag von {author.name}">
    <header class="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
      <Avatar initials={initials(author.name)} label={author.name} size={phone ? 'lg' : 'md'} />
      <div class="grid min-w-0">
        <a href={href('profil', post.author)} class="w-fit max-w-full rounded-dr-r1 font-semibold text-dr-text no-underline dr-fokus dr-umbruch hover:text-dr-akzent">{author.name}</a>
        <span class="dr-klein min-w-0 dr-umbruch">@{author.handle} · {post.ago}</span>
        {#if phone}<span class="mt-1 flex">{@render kind()}</span>{/if}
      </div>
      <div class="flex items-center gap-2">
        {#if !phone}{@render kind()}{/if}
        <Menu label="Mehr zum Beitrag" items={menuItems} onselect={onmenu} icon="ellipsis" iconOnly trigger="quiet" size={phone ? 'lg' : 'md'} align="end" />
      </div>
    </header>

    <p class="text-dr-gross leading-normal text-dr-text dr-umbruch">{post.text}</p>

    {#if tags.length}
      <div class="-mt-1 flex flex-wrap gap-2">
        {#each tags as tag (tag)}
          <Button variant="quiet" size={phone ? 'lg' : 'sm'} pressed={net.trend === tag} icon="hashtag" aria-label="Verlauf nach {tag} filtern" onclick={() => setTrend(tag)}>{tag.slice(1)}</Button>
        {/each}
      </div>
    {/if}

    {#if images.length}
      <PostMedia {images} {phone} onopen={(i) => onopenmedia?.(images, i)} />
    {:else if post.media === 'audio'}
      <AudioTile id={post.id} length={audioLength[post.id] ?? 200} {phone} />
    {:else if post.poll}
      <Poll {post} {phone} />
    {/if}

    <PostActions {post} {phone} bind:commentsShown />
    {#if commentsShown}<Comments postId={post.id} {phone} />{/if}
  </Panel>
</article>
