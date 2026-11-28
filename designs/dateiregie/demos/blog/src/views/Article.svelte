<script>
  // Artikel: Pfad, Titelzeile, Angaben mit Merken und Adresse kopieren, Text mit Titelbild in einer Tafel,
  // rechts (Rechner) die Angaben, darunter Kommentare und Weiterlesen.
  import { Breadcrumb, TitleRow, Panel, AspectRatio, Avatar, ToggleButton, Button, IconLink } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { formatDate } from '@designkatalog/demo-content';
  import { blogTitle, imageOf, authorById } from '../posts.js';
  import { saved, toggleSaved, toasts } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import TagBadge from '../parts/TagBadge.svelte';
  import ArticleBody from '../parts/ArticleBody.svelte';
  import ArticleInfo from '../parts/ArticleInfo.svelte';
  import Comments from '../parts/Comments.svelte';
  import Related from '../parts/Related.svelte';

  /** @type {{ post: import('../posts.js').Post, layout: 'phone' | 'tablet' | 'desktop' }} */
  let { post, layout } = $props();
  const phone = $derived(layout === 'phone');
  const author = $derived(authorById(post.author));
  const isSaved = $derived(saved.ids.includes(post.id));

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(location.href.replace(/[?&]aufnahme\b/, ''));
      toasts.push('Adresse des Beitrags kopiert.');
    } catch {
      toasts.push('Kopieren ist hier nicht erlaubt. Die Adresse steht oben im Browser.', 'warn');
    }
  }
</script>

<article class="grid grid-cols-[minmax(0,1fr)] gap-3" aria-labelledby="artikel-titel">
  {#if phone}
    <IconLink href={href()} iconStart="arrow-left">Alle Beiträge</IconLink>
  {:else}
    <Breadcrumb
      label="Pfad zum Beitrag"
      items={[
        { id: 'start', label: blogTitle, href: href(), icon: 'book-open' },
        { id: 'tag', label: post.tags[0], href: href({ tag: post.tags[0] }) },
        { id: 'artikel', label: post.title },
      ]}
    />
  {/if}

  <div id="artikel-titel"><TitleRow title={post.title} text={post.teaser} /></div>

  <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
    <span class="flex min-w-0 items-center gap-2">
      {#if author}<Avatar initials={author.initials} label={author.name} size="sm" />{/if}
      <span class="text-dr-klein font-semibold">{author?.name}</span>
    </span>
    <span class="flex flex-wrap items-center gap-x-2 text-dr-marke text-dr-text-2">
      <span class="dr-zahl whitespace-nowrap">{formatDate(post.date)}</span><span aria-hidden="true">·</span>
      <span class="whitespace-nowrap"><span class="dr-zahl">{post.minutes}</span> min Lesezeit</span>
    </span>
    <span class="flex flex-wrap gap-1.5">{#each post.tags as t (t)}<TagBadge tag={t} link />{/each}</span>
    <span class="ml-auto flex flex-wrap gap-2">
      <ToggleButton size={phone ? 'lg' : 'md'} icon="bookmark" pressed={isSaved} onchange={() => toasts.push(toggleSaved(post.id) ? 'Beitrag gemerkt.' : 'Nicht mehr gemerkt.')}>
        {isSaved ? 'Gemerkt' : 'Merken'}
      </ToggleButton>
      <Button size={phone ? 'lg' : 'md'} icon="link" onclick={copyAddress}>Adresse kopieren</Button>
    </span>
  </div>

  <div class={['grid items-start gap-3', layout === 'desktop' && 'grid-cols-[minmax(0,1fr)_19rem]']}>
    <Panel label="Text des Beitrags" class="scroll-mt-16" as="section">
      <div id="artikel-text" class="grid scroll-mt-16 gap-4">
        <AspectRatio ratio="wide">{#snippet cover()}<Bild bild={imageOf(post)} eager />{/snippet}</AspectRatio>
        <ArticleBody {post} />
      </div>
    </Panel>
    <div class={layout === 'desktop' ? 'sticky top-[calc(var(--dr-h3)+0.75rem)]' : ''}>
      <ArticleInfo {post} />
    </div>
  </div>

  <div id="kommentare" class="scroll-mt-16"><Comments {post} {phone} /></div>
  <Related {post} {phone} />
</article>
