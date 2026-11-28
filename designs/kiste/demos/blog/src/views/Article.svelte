<script>
  // Beitrag: Titelbild und Text, Kommentare, Weiterlesen. Rechner und Tablet mit Seitenspalte (Eigenschaften,
  // Inhalt, Schlagworte, Verfasser); am Telefon einspaltig mit Titelblock oben und den Angaben unter dem Text.
  import { Grid, Section, Panel, Properties, Toc, Heading, Eyebrow, ImageViewer, Link } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { comments } from '../lib/state.svelte.js';
  import { formatDate, wordsOf, relatedTo, authorById, anchorOf, imageOf, captionOf } from '../posts.js';
  import ArticleBody from '../parts/ArticleBody.svelte';
  import Comments from '../parts/Comments.svelte';
  import PostCard from '../parts/PostCard.svelte';
  import PostList from '../parts/PostList.svelte';
  import TagChips from '../parts/TagChips.svelte';
  import AuthorCard from '../parts/AuthorCard.svelte';

  /** @type {{ post: any, phone?: boolean }} */
  let { post, phone = false } = $props();

  const author = $derived(authorById(post.author));
  const count = $derived(comments.list.filter((c) => c.post === post.id).length);
  const headings = $derived(post.body.filter((b) => b.type === 'h2').map((b) => ({ id: anchorOf(b.text), label: b.text, href: `#${anchorOf(b.text)}` })));
  const facts = $derived([
    { key: 'Veröffentlicht', value: formatDate(post.date) },
    { key: 'Lesezeit', value: `${post.minutes} Minuten` },
    { key: 'Wörter', value: `${wordsOf(post)}`, computed: true },
    { key: 'Kommentare', value: `${count}` },
  ]);
  const related = $derived(relatedTo(post, phone ? 3 : 2));
  let viewer = $state(false);
  let tocValue = $state('');
</script>

{#if phone}
  <div class="grid gap-2">
    <Eyebrow><time datetime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min Lesezeit</Eyebrow>
    <Heading level={1}>{post.title}</Heading>
    <p class="m-0 text-ki-tinte-leise">von <Link inline href={href({ seite: 'verfasser', id: post.author })}>{author?.name}</Link></p>
    <TagChips tags={post.tags} />
  </div>
{/if}

<Grid pattern="detail">
  <ArticleBody {post} onimage={() => (viewer = true)} />
  <Section title="Kommentare" count="{count} {count === 1 ? 'Kommentar' : 'Kommentare'}" id="kommentare">
    <Comments postId={post.id} {phone} />
  </Section>
  <Section title="Weiterlesen" count="{related.length} Beiträge">
    {#if phone}
      <PostList items={related} variant="zeilen" label="Weiterlesen" />
    {:else}
      <Grid pattern="karten">
        {#each related as other (other.id)}<PostCard post={other} />{/each}
      </Grid>
    {/if}
  </Section>
  {#snippet side()}
    <Panel title="Eigenschaften"><Properties items={facts} label="Eigenschaften des Beitrags" /></Panel>
    {#if headings.length && !phone}
      <Panel title="Inhalt"><Toc items={headings} bind:value={tocValue} title="" label="Inhalt des Beitrags" /></Panel>
    {/if}
    {#if !phone}<Panel title="Schlagworte"><TagChips tags={post.tags} /></Panel>{/if}
    {#if author}<AuthorCard {author} title="Verfasst von" />{/if}
  {/snippet}
</Grid>

<ImageViewer bind:open={viewer} items={[{ id: post.id, title: post.title, caption: captionOf(post.id) }]}>
  {#snippet image()}<Bild bild={imageOf(post.id)} eager alt={imageOf(post.id)?.alt} />{/snippet}
</ImageViewer>
