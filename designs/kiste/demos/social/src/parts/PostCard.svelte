<script>
  // kiste/social-post - Beitrag als Fläche (.r-flaeche, Vorgabe 5.7): oben die Nutzerzeile (Avatar, Name, Kennung und
  // Zeit, rechts die Handlungen als Menü), darunter Text mit Schlagwörtern als Verweise, Anhang (Bilder, Tonstück,
  // Umfrage) und die Handlungen als stille Knöpfe. Gefällt mir und Merken schalten (gedrückt als Tintenfläche),
  // Kommentare klappen die Kommentare auf, Teilen kopiert den Verweis.
  import { Panel, MediaObject, Avatar, RowActions, Button, ButtonGroup, Link, Chip } from '@designkatalog/kiste';
  import { personById } from '@designkatalog/demo-content';
  import { href, navigate } from '../lib/router.svelte.js';
  import {
    ME,
    tagsOf,
    likesOf,
    isLiked,
    isSaved,
    isOpen,
    toggleLike,
    toggleSave,
    toggleComments,
    hidePost,
    copyLink,
    setTrend,
    net,
  } from '../lib/social.svelte.js';
  import { mediaByPost, audioByPost } from '../data.js';
  import PostMedia from './PostMedia.svelte';
  import AudioTile from './AudioTile.svelte';
  import Poll from './Poll.svelte';
  import Comments from './Comments.svelte';

  /** @type {{ post: import('../lib/social.svelte.js').Post, onopenmedia: (items: { id: string, caption: string }[], index: number) => void, ontrend?: () => void }} */
  let { post, onopenmedia, ontrend } = $props();

  const who = $derived(personById(post.author));
  const liked = $derived(isLiked(post.id));
  const saved = $derived(isSaved(post.id));
  const open = $derived(isOpen(post.id));
  const own = $derived(post.author === ME);

  const menu = $derived([
    { id: 'profil', label: own ? 'Eigenes Profil ansehen' : `Profil von ${who.name.split(' ')[0]} ansehen`, icon: 'user' },
    { id: 'merken', label: saved ? 'Aus Gemerkt entfernen' : 'Merken', icon: 'bookmark', iconVariant: saved ? 'solid' : 'regular' },
    { id: 'verweis', label: 'Verweis kopieren', icon: 'link' },
    { separator: true },
    { id: 'ausblenden', label: 'Ausblenden', icon: 'eye-slash', danger: true },
  ]);

  /** @param {string} id */
  function onaction(id) {
    if (id === 'profil') navigate(href('profil', post.author));
    if (id === 'merken') toggleSave(post.id);
    if (id === 'verweis') copyLink(post.id);
    if (id === 'ausblenden') hidePost(post.id);
  }

  /** @param {string} tag */
  function chooseTag(tag) {
    setTrend(tag);
    ontrend?.();
  }
</script>

<Panel as="article" class="scroll-mt-4">
  <div data-el="kiste/social-post" id="beitrag-{post.id}" class="grid min-w-0 gap-3">
    <MediaObject title={who.name} sub="@{who.handle}" align="start" wrap>
      {#snippet media()}<Avatar name={who.name} tone={own ? 'tinte' : 'messing'} />{/snippet}
      {#snippet aside()}<RowActions items={menu} name="Beitrag von {who.name}" onselect={onaction} />{/snippet}
      <span class="font-ki-code text-ki-winzig text-ki-tinte-leise">{post.ago}</span>
    </MediaObject>

    <p class="ki-umbruch text-ki-grund leading-relaxed">{post.text}</p>
    {#if post.audience === 'folgende'}<p><Chip label="Nur für Folgende" icon="users" tone="messing" /></p>{/if}

    {#if tagsOf(post.id).length}
      <p class="flex flex-wrap gap-x-3">
        {#each tagsOf(post.id) as tag (tag)}
          <Link href="?" onclick={(/** @type {MouseEvent} */ e) => { e.preventDefault(); chooseTag(tag); }} aria-pressed={net.trend === tag}>{tag}</Link>
        {/each}
      </p>
    {/if}

    {#if mediaByPost[post.id]}
      <PostMedia items={mediaByPost[post.id]} onopen={(index) => onopenmedia(mediaByPost[post.id], index)} />
    {:else if audioByPost[post.id]}
      <AudioTile id={post.id} title={audioByPost[post.id].title} length={audioByPost[post.id].length} author={who.name} />
    {:else if post.poll}
      <Poll id={post.id} options={post.poll} />
    {/if}

    <ButtonGroup label="Handlungen zum Beitrag" class="-mx-1">
      <Button variant="quiet" size="sm" icon="heart" iconVariant={liked ? 'solid' : 'regular'} pressed={liked} count={likesOf(post)} onclick={() => toggleLike(post.id)}>
        Gefällt mir
      </Button>
      <Button variant="quiet" size="sm" icon="comment" iconVariant="regular" count={post.comments} aria-expanded={open} aria-controls="kommentare-{post.id}" onclick={() => toggleComments(post.id)}>
        Kommentare
      </Button>
      <Button variant="quiet" size="sm" icon="share-nodes" count={post.shares} onclick={() => copyLink(post.id)}>Teilen</Button>
      <Button variant="quiet" size="sm" icon="bookmark" iconVariant={saved ? 'solid' : 'regular'} pressed={saved} onclick={() => toggleSave(post.id)}>
        {saved ? 'Gemerkt' : 'Merken'}
      </Button>
    </ButtonGroup>

    {#if open}<Comments id={post.id} />{/if}
  </div>
</Panel>
