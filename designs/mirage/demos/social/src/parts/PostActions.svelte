<script>
  // Seitenteil mirage/social-post-actions - Aktionen unter einem Beitrag: Gefällt mir (zählt um eins, bleibt gesetzt),
  // Kommentieren (klappt das Kommentarfeld auf), Teilen (Menü mit drei Wegen), Merken. Pillen wie in der Kopfleiste.
  import { Icon, Menu } from '@designkatalog/mirage';
  import { social } from '../lib/social.svelte.js';
  import { ui, notify } from '../lib/ui.svelte.js';
  import { navigate } from '../lib/router.svelte.js';
  import { count } from '../lib/format.js';
  import { personById } from '@designkatalog/demo-content';
  import { FOCUS, PILL, PILL_IDLE, PILL_LIKED, PILL_ON } from '../lib/classes.js';

  /** @type {{ post: import('../lib/social.svelte.js').Post, commentsOpen?: boolean, commentsId: string }} */
  let { post, commentsOpen = $bindable(false), commentsId } = $props();

  let pop = $state(false);
  let popTimer;

  function like() {
    social.toggleLike(post);
    pop = post.liked;
    clearTimeout(popTimer);
    popTimer = setTimeout(() => (pop = false), 320);
  }

  $effect(() => () => clearTimeout(popTimer));

  function sendAsMessage() {
    const author = personById(post.author);
    ui.shareDraft = `Schau mal, von ${author.name}: "${post.text}"`;
    navigate('nachrichten');
    notify('Gespräch wählen', 'Der Beitrag steht schon im Eingabefeld des Gesprächs, das du öffnest.', 'info');
  }

  const shareItems = $derived([
    { label: 'Im eigenen Verlauf teilen', icon: 'retweet', onselect: () => social.repost(post) },
    { label: 'Als Nachricht senden', icon: 'paper-plane', onselect: sendAsMessage },
    { separator: /** @type {const} */ (true) },
    { label: 'Link kopieren', icon: 'link', onselect: () => social.copyLink(post) },
  ]);
</script>

<div data-el="mirage/social-post-actions" class="mt-4 flex flex-wrap items-center gap-2">
  <button
    type="button"
    aria-pressed={post.liked}
    aria-label="Gefällt mir, {count(post.likes)}"
    class={[PILL, post.liked ? PILL_LIKED : PILL_IDLE, FOCUS]}
    onclick={like}
  >
    <Icon name="heart" variant={post.liked ? 'solid' : 'regular'} class={pop ? 'motion-safe:animate-[social-pop_320ms_ease-out]' : ''} />
    <span class="tabular-nums" aria-hidden="true">{count(post.likes)}</span>
  </button>

  <button
    type="button"
    aria-expanded={commentsOpen}
    aria-controls={commentsId}
    aria-label="Kommentare, {count(post.comments)}"
    class={[PILL, commentsOpen ? PILL_ON : PILL_IDLE, FOCUS]}
    onclick={() => (commentsOpen = !commentsOpen)}
  >
    <Icon name="comment" variant={commentsOpen ? 'solid' : 'regular'} />
    <span class="tabular-nums" aria-hidden="true">{count(post.comments)}</span>
  </button>

  <Menu label="Teilen" icon="share-nodes" items={shareItems} class="[&>button]:min-h-10 max-md:[&>button]:min-h-11" />

  <button
    type="button"
    aria-pressed={post.saved}
    aria-label={post.saved ? 'Gemerkt' : 'Merken'}
    title={post.saved ? 'Gemerkt' : 'Merken'}
    class={[PILL, 'ml-auto w-10 px-0 max-md:w-11', post.saved ? PILL_ON : PILL_IDLE, FOCUS]}
    onclick={() => social.toggleSave(post)}
  >
    <Icon name="bookmark" variant={post.saved ? 'solid' : 'regular'} />
  </button>
</div>
