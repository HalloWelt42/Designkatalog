<script>
  // Startansicht: Kopf mit Titel und Lead, Schlagwortfilter und Suche, hervorgehobener neuester Beitrag,
  // Beitragsraster mit Seitenwahl; auf dem Rechner rechts die Seitenleiste (Autorinnen, Schlagworte, Post),
  // darunter auf Tablet zweispaltig, auf dem Telefon einspaltig unter den Beiträgen.
  // Schlagwort und Autorin stehen in der Adresse (?schlagwort=...&autorin=...), die Suche gilt nur hier.
  import { Bild } from '@designkatalog/demo-kit';
  import { titelbild } from '@designkatalog/demo-content';
  import { BlogHeader, Container, EmptyState, Button, Pagination, GlowBlob } from '@designkatalog/mirage';
  import TagFilter from '../parts/TagFilter.svelte';
  import FeaturedPost from '../parts/FeaturedPost.svelte';
  import PostGrid from '../parts/PostGrid.svelte';
  import AuthorList from '../parts/AuthorList.svelte';
  import TagCloud from '../parts/TagCloud.svelte';
  import NewsletterBox from '../parts/NewsletterBox.svelte';
  import { route, href, navigate } from '../lib/router.svelte.js';
  import { posts, bodyOf, authors, tagCounts, person, blogTitle, blogTagline } from '../posts.js';

  const PAGE_SIZE = 4;

  let query = $state('');
  let page = $state(1);

  const tag = $derived(route.query.schlagwort ?? '');
  const authorId = $derived(route.query.autorin ?? '');
  const author = $derived(authorId ? person(authorId) : null);

  const searchText = (post) => [post.title, post.teaser, ...bodyOf(post).map((b) => b.text ?? (b.items ?? []).join(' '))].join(' ').toLowerCase();

  const results = $derived.by(() => {
    const needle = query.trim().toLowerCase();
    return posts.filter(
      (post) => (!tag || post.tags.includes(tag)) && (!authorId || post.author === authorId) && (!needle || searchText(post).includes(needle)),
    );
  });

  const [featured, ...rest] = $derived(results);
  const pages = $derived(Math.max(1, Math.ceil(rest.length / PAGE_SIZE)));
  const shown = $derived(rest.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE));

  // Jede Änderung der Filter beginnt wieder bei Seite 1
  $effect(() => {
    void tag, authorId, query;
    page = 1;
  });

  function setFilter(next) {
    navigate(href({ schlagwort: tag, autorin: authorId, ...next }), { replace: true, keepScroll: true });
  }

  function reset() {
    query = '';
    navigate(href(), { replace: true, keepScroll: true });
  }

  function toPage(next) {
    page = next;
    document.getElementById('beitraege')?.scrollIntoView({ block: 'start' });
  }
</script>

<Container class="mt-8 md:mt-14">
  <div class="relative isolate">
    <!-- Titelbild der Seite dezent hinter dem Kopf, nach unten ausgeblendet, damit der Text lesbar bleibt -->
    <div class="pointer-events-none absolute inset-x-0 -top-6 -z-20 h-56 overflow-hidden rounded-3xl opacity-25 mask-b-from-10% sm:h-64 dark:opacity-20" aria-hidden="true">
      <Bild bild={titelbild('mirage', 'blog')} alt="" eager />
    </div>
    <GlowBlob tone="violet" size={60} blur={100} class="top-0 left-1/2 -z-10 -translate-x-1/2 opacity-60" />
    <BlogHeader title={blogTitle} lead={blogTagline} />
  </div>

  <div class="mt-6">
    <TagFilter
      tags={tagCounts}
      active={tag}
      {author}
      bind:query
      total={results.length}
      onselect={(value) => setFilter({ schlagwort: value })}
      onclearauthor={() => setFilter({ autorin: '' })}
    />
  </div>

  <div class="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_20rem]">
    <div id="beitraege" class="min-w-0 scroll-mt-24">
      <h2 class="sr-only">Beiträge</h2>
      {#if !featured}
        <EmptyState icon="magnifying-glass" title="Keine Beiträge gefunden">
          Mit diesen Filtern passt kein Beitrag. Ein anderes Schlagwort oder ein kürzerer Suchbegriff hilft.
          {#snippet actions()}
            <Button variant="secondary" icon="rotate-left" onclick={reset}>Filter zurücksetzen</Button>
          {/snippet}
        </EmptyState>
      {:else}
        {#if page === 1}<FeaturedPost post={featured} />{/if}
        {#if shown.length}
          <div class={page === 1 ? 'mt-5' : ''}>
            <PostGrid posts={shown} />
          </div>
        {/if}
        {#if pages > 1}
          <Pagination variant="simple" {page} {pages} prevLabel="Neuere" nextLabel="Ältere" label="Seiten der Beitragsliste" onchange={toPage} class="mt-5" />
        {/if}
      {/if}
    </div>

    <aside class="grid grid-cols-1 content-start gap-5 md:grid-cols-2 lg:sticky lg:top-24 lg:grid-cols-1 lg:self-start" aria-label="Seitenleiste">
      <AuthorList {authors} active={authorId} onselect={(id) => setFilter({ autorin: id })} />
      <TagCloud tags={tagCounts} active={tag} onselect={(value) => setFilter({ schlagwort: value })} />
      <div class="md:col-span-2 lg:col-span-1"><NewsletterBox /></div>
    </aside>
  </div>
</Container>
