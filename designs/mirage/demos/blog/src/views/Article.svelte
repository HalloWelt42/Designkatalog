<script>
  // Artikelansicht: Kopf (Zurück, Titel, Datum), Autorin, Lesedauer und Schlagworte, Titelbild, Langtext.
  // Rechner: rechts klebendes Inhaltsverzeichnis mit verbleibender Lesezeit. Telefon und Tablet: Inhaltstaste
  // über dem Text. Darunter Aktionen, Autorenkasten, Kommentare mit Formular und weitere Beiträge.
  import { ArticleHeader, Container, DocsToc } from '@designkatalog/mirage';
  import PostMeta from '../parts/PostMeta.svelte';
  import PostCover from '../parts/PostCover.svelte';
  import ArticleBody from '../parts/ArticleBody.svelte';
  import ArticleToc from '../parts/ArticleToc.svelte';
  import ArticleActions from '../parts/ArticleActions.svelte';
  import AuthorBox from '../parts/AuthorBox.svelte';
  import Comments from '../parts/Comments.svelte';
  import RelatedPosts from '../parts/RelatedPosts.svelte';
  import { href } from '../lib/router.svelte.js';
  import { bodyOf, tocOf, commentsOf, relatedTo, longDate } from '../posts.js';

  /** @type {{ post: any }} */
  let { post } = $props();

  /** @type {HTMLElement | undefined} */ let body = $state();

  const blocks = $derived(bodyOf(post));
  const toc = $derived(tocOf(post));
</script>

<Container class="mt-8 md:mt-12">
  <article class="mx-auto max-w-5xl" aria-labelledby="artikel-titel">
    <ArticleHeader title={post.title} date={longDate(post.date)} datetime={post.date} backHref={href()} backLabel="Alle Beiträge" image={false} />
    <div class="mt-1"><PostMeta {post} /></div>
    <PostCover {post} eager class="mt-6 h-56 rounded-2xl sm:h-80 lg:h-[420px]" />

    <div class="mt-4 flex items-start gap-12 lg:mt-10">
      <div class="min-w-0 grow">
        {#if toc.length}
          <div class="lg:hidden"><DocsToc items={toc} label="Inhalt" class="mt-2" /></div>
        {/if}
        <div class="mx-auto max-w-3xl">
          <ArticleBody {blocks} bind:element={body} />
          <div class="mt-10 border-t border-gray-200/80 pt-6 dark:border-white/10">
            <ArticleActions {post} />
          </div>
          <div class="mt-10"><AuthorBox authorId={post.author} /></div>
          <div class="mt-14"><Comments comments={commentsOf(post.id)} /></div>
        </div>
      </div>
      <aside class="sticky top-24 hidden w-56 shrink-0 lg:block" aria-label="Seitenleiste des Beitrags">
        <ArticleToc items={toc} minutes={post.minutes} source={body} />
      </aside>
    </div>
  </article>

  <div class="mx-auto mt-20 max-w-5xl">
    <RelatedPosts posts={relatedTo(post)} />
  </div>
</Container>
