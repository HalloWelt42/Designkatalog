<script>
  // Seitenteil mirage/social-post - Beitrag im Verlauf: Kopf mit Avatar, Name, Kennung, Zeit und Menü, Text, Medien,
  // Umfrage, Aktionen und aufklappbare Kommentare. Karte im Stil der Unterseiten (gray-100, dunkel mirage).
  import { Avatar, Menu } from '@designkatalog/mirage';
  import { personById } from '@designkatalog/demo-content';
  import PostMedia from './PostMedia.svelte';
  import Poll from './Poll.svelte';
  import PostActions from './PostActions.svelte';
  import Comments from './Comments.svelte';
  import { social } from '../lib/social.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { ui } from '../lib/ui.svelte.js';
  import { avatarTone } from '../data.js';
  import { CARD, FOCUS } from '../lib/classes.js';

  /** @type {{ post: import('../lib/social.svelte.js').Post }} */
  let { post } = $props();

  const uid = $props.id();
  let commentsOpen = $state(false);

  const author = $derived(personById(post.author));
  const own = $derived(post.author === social.meId);
  const first = $derived(author.name.split(' ')[0]);
  const followed = $derived(social.following.has(author.id));

  const menuItems = $derived(
    own
      ? [
          { label: 'Link kopieren', icon: 'link', onselect: () => social.copyLink(post) },
          { separator: /** @type {const} */ (true) },
          { label: 'Beitrag löschen', icon: 'trash-can', tone: /** @type {const} */ ('danger'), onselect: () => (ui.confirmDelete = post.id) },
        ]
      : [
          { label: post.saved ? 'Nicht mehr merken' : 'Merken', icon: 'bookmark', onselect: () => social.toggleSave(post) },
          { label: followed ? `${first} nicht mehr folgen` : `${first} folgen`, icon: followed ? 'user-minus' : 'user-plus', onselect: () => social.toggleFollow(author.id) },
          { label: 'Link kopieren', icon: 'link', onselect: () => social.copyLink(post) },
          { separator: /** @type {const} */ (true) },
          { label: 'Beitrag ausblenden', icon: 'eye-slash', onselect: () => social.hide(post) },
        ],
  );
</script>

<article data-el="mirage/social-post" aria-labelledby="{uid}-author" class={[CARD, 'p-4 sm:p-5']}>
  <header class="flex items-start gap-3">
    <a href={href('profil', author.id)} class={['group flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-xl', FOCUS]}>
      <Avatar name={author.name} tone={avatarTone[author.id]} />
      <span class="min-w-0">
        <span class="flex min-w-0 flex-wrap items-baseline gap-x-2">
          <span id="{uid}-author" class="truncate font-semibold text-gray-900 group-hover:underline dark:text-white">{author.name}</span>
          <span class="truncate text-sm text-gray-500 dark:text-zinc-500">@{author.handle}</span>
        </span>
        <span class="block text-xs text-gray-500 dark:text-zinc-500">{author.role} · {post.ago}</span>
      </span>
    </a>
    <Menu label="Mehr zu diesem Beitrag" iconOnly items={menuItems} placement="bottom-end" class="-mt-1 -mr-1 max-md:[&>button]:size-11" />
  </header>

  <p class="mt-3 text-base leading-relaxed text-pretty whitespace-pre-line text-gray-700 dark:text-zinc-300">{post.text}</p>

  {#if post.media}
    <PostMedia {post} />
  {/if}
  {#if post.poll}
    <Poll {post} />
  {/if}

  <PostActions {post} bind:commentsOpen commentsId="{uid}-comments" />

  {#if commentsOpen}
    <Comments {post} id="{uid}-comments" />
  {/if}
</article>
