<script>
  // dateiregie/blog-article-info - Angaben zum Beitrag: Eckdaten als Begriffsliste (Datum, Lesezeit, Wörter,
  // Kommentare in Chakra Petch) und der Verfasser mit Avatar, Aufgabe, Vorstellung und Verweis auf alle Beiträge.
  import { Panel, DescriptionList, MediaObject, Avatar, IconLink } from '@designkatalog/dateiregie';
  import { formatDate } from '@designkatalog/demo-content';
  import { authorById, postsBy, wordsOf } from '../posts.js';
  import { commentsOf } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ post: import('../posts.js').Post }} */
  let { post } = $props();
  const author = $derived(authorById(post.author));
</script>

<div data-el="dateiregie/blog-article-info" class="grid content-start gap-3">
  <Panel title="Angaben" icon="circle-info">
    <DescriptionList
      items={[
        { term: 'Erschienen', value: formatDate(post.date), kind: 'zahl' },
        { term: 'Lesezeit', value: `${post.minutes} min`, kind: 'zahl' },
        { term: 'Wörter', value: wordsOf(post).toLocaleString('de-DE'), kind: 'zahl' },
        { term: 'Kommentare', value: String(commentsOf(post.id).length), kind: 'zahl' },
        { term: 'Adresse', value: `notizbuch/${post.slug}`, kind: 'code' },
      ]}
    />
  </Panel>
  {#if author}
    <Panel title="Verfasser" icon="user-pen">
      <MediaObject title={author.name} text="{author.role}, {author.city}" align="start">
        {#snippet media()}<Avatar initials={author.initials} label={author.name} size="lg" />{/snippet}
      </MediaObject>
      <p class="dr-klein">{author.bio}</p>
      <IconLink href={href({ seite: 'verfasser', id: author.id })} icon="arrow-right">Alle {postsBy(author.id).length} Beiträge</IconLink>
    </Panel>
  {/if}
</div>
