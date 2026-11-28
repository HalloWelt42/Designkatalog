<script>
  // Artikelansicht: Pfad, Titelbild, Titel, Angaben, Langtext, Aktionen (Merken, Verweis kopieren), Verfasser,
  // Kommentare und Weiterlesen. Die Angaben mit Fortschritt und Verzeichnis stehen am breiten Rechner in der
  // rechten Spalte (App), sonst kompakt unter dem Kopf.
  import { Breadcrumb, Heading, Lead, Badge, Figure, ToggleButton, Button, Divider } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { saved, toggleSaved, notify } from '../lib/state.svelte.js';
  import { mode, isWide } from '../lib/screen.svelte.js';
  import { blogTitle, imageOf, relatedTo } from '../posts.js';
  import PostMeta from '../parts/PostMeta.svelte';
  import ArticleBody from '../parts/ArticleBody.svelte';
  import ArticleInfo from '../parts/ArticleInfo.svelte';
  import AuthorBox from '../parts/AuthorBox.svelte';
  import Comments from '../parts/Comments.svelte';
  import RelatedPosts from '../parts/RelatedPosts.svelte';

  /** @type {{ post: import('../posts.js').Post }} */
  let { post } = $props();

  const phone = $derived(mode() === 'phone');
  const isSaved = $derived(saved.ids.includes(post.id));

  async function copyLink() {
    const url = new URL(href({ seite: 'artikel', id: post.id }), location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      notify('Verweis kopiert.');
    } catch {
      notify('Kopieren war nicht möglich. Der Verweis steht in der Adresszeile.', 'error');
    }
  }
</script>

<article class="flex min-w-0 flex-col gap-5">
  {#if !phone}
    <Breadcrumb items={[{ label: blogTitle, href: href() }, { label: post.tags[0], href: href({ tag: post.tags[0] }) }, { label: post.title }]} />
  {/if}
  <header class="flex min-w-0 flex-col gap-3">
    <span class="flex flex-wrap gap-1">
      {#each post.tags as tag (tag)}
        {#if phone}<Badge tone="second" icon="hashtag">{tag}</Badge>{:else}<a href={href({ tag })} class="no-underline sb-fokus"><Badge tone="second" icon="hashtag">{tag}</Badge></a>{/if}
      {/each}
    </span>
    <Heading level={1} variant="page" class="text-sb-seitentitel">{post.title}</Heading>
    <Lead size="article">{post.teaser}</Lead>
    <PostMeta {post} linked={!phone} />
  </header>

  <Figure ratio="wide" caption="Titelbild zum Beitrag {post.title}">
    {#snippet cover()}<Bild bild={imageOf(post)} eager />{/snippet}
  </Figure>

  {#if !isWide()}<ArticleInfo {post} toc={false} />{/if}

  <ArticleBody blocks={post.body} />

  <div class="flex flex-wrap items-center gap-2">
    <ToggleButton pressed={isSaved} icon="bookmark" size={phone ? 'lg' : 'md'} onchange={() => notify(toggleSaved(post.id) ? 'Beitrag gemerkt.' : 'Nicht mehr gemerkt.', 'info')}>
      {isSaved ? 'Gemerkt' : 'Merken'}
    </ToggleButton>
    <Button icon="link" size={phone ? 'lg' : 'md'} onclick={copyLink}>Verweis kopieren</Button>
  </div>

  <Divider />
  <AuthorBox id={post.author} />
  <Comments postId={post.id} />
  <Divider />
  <RelatedPosts posts={relatedTo(post)} />
</article>
