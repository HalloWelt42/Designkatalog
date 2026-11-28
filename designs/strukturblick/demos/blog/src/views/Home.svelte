<script>
  // Startansicht: Aufmacher (neuester Beitrag, nur ohne Filter), Filterzeile und Artikelliste.
  // seite=gemerkt zeigt dieselbe Liste nur mit den gemerkten Beiträgen. Filter stehen in der Adresse.
  import { Heading, Lead, EmptyState, Button } from '@designkatalog/strukturblick';
  import { route, href } from '../lib/router.svelte.js';
  import { saved } from '../lib/state.svelte.js';
  import { mode } from '../lib/screen.svelte.js';
  import { posts, tagline, tagIcon } from '../posts.js';
  import FeaturedPost from '../parts/FeaturedPost.svelte';
  import ListFilter from '../parts/ListFilter.svelte';
  import PostList from '../parts/PostList.svelte';

  const savedView = $derived(route.page === 'gemerkt');
  const tag = $derived(route.query.tag ?? '');
  const q = $derived((route.query.q ?? '').toLowerCase());
  const size = $derived(mode() === 'phone' ? 'lg' : 'md');
  const filtered = $derived(!!(tag || q));

  const base = $derived(savedView ? posts.filter((p) => saved.ids.includes(p.id)) : posts);
  const matches = $derived(
    base
      .filter((p) => !tag || p.tags.includes(tag))
      .filter((p) => !q || `${p.title} ${p.teaser}`.toLowerCase().includes(q))
      .toSorted((a, b) => (route.query.sort === 'kurz' ? a.minutes - b.minutes || b.date.localeCompare(a.date) : b.date.localeCompare(a.date))),
  );
  const featured = $derived(!savedView && !filtered && route.query.sort !== 'kurz' ? matches[0] : null);
  const rest = $derived(featured ? matches.slice(1) : matches);
</script>

<div class="flex min-w-0 flex-col gap-5">
  <header class="flex min-w-0 flex-col gap-1">
    {#if savedView}
      <Heading level={1} variant="page" icon="bookmark">Gemerkt</Heading>
      <Lead>Beiträge, die du dir für später vorgemerkt hast. Die Liste gilt nur für diese Sitzung.</Lead>
    {:else if tag}
      <Heading level={1} variant="page" icon={tagIcon(tag)}>{tag}</Heading>
      <Lead>Alle Beiträge mit dem Schlagwort {tag}.</Lead>
    {:else}
      <Heading level={1} variant="page" icon="book-open">Alle Beiträge</Heading>
      <Lead>{tagline}.</Lead>
    {/if}
  </header>

  {#if featured}<FeaturedPost post={featured} />{/if}

  <ListFilter count={matches.length} total={base.length} />

  {#if rest.length}
    <PostList posts={rest} label={savedView ? 'Gemerkte Beiträge' : 'Beiträge'} />
  {:else if savedView && !saved.ids.length}
    <EmptyState variant="center" icon="bookmark" title="Noch nichts gemerkt">
      Mit "Merken" im Artikel landet ein Beitrag hier.
      {#snippet actions()}<Button icon="book-open" href={href()} {size}>Zu allen Beiträgen</Button>{/snippet}
    </EmptyState>
  {:else if !featured}
    <EmptyState variant="center" icon="magnifying-glass" title="Kein Beitrag passt">
      Andere Suchwörter versuchen oder den Filter entfernen.
      {#snippet actions()}<Button icon="filter-circle-xmark" {size} href={href(savedView ? { seite: 'gemerkt' } : {})}>Filter entfernen</Button>{/snippet}
    </EmptyState>
  {/if}
</div>
