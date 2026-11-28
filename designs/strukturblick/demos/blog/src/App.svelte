<script>
  // Blog "Notizbuch" im Werkzeug-Stil: Kopfleiste, Seitenleiste mit Beiträgen, Schlagworten und Verfassern,
  // Inhalt in der Panelfläche, rechts die Übersicht bzw. die Angaben zum Artikel, unten die Fußleiste.
  // Telefon: eigener Kopf und Reiterleiste unten. Tablet: Kopfleiste mit Schublade. Ansichten über ?seite=.
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/strukturblick/registry';
  import {
    Navbar,
    Sidebar,
    StatusBar,
    PhoneHeader,
    PhoneTabBar,
    IconButton,
    Button,
    Drawer,
    Toast,
    ErrorPage,
    Icon,
  } from '@designkatalog/strukturblick';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { route, href, startRouter } from './lib/router.svelte.js';
  import { watchScreen, mode, isWide } from './lib/screen.svelte.js';
  import { saved, toggleSaved, toasts, dismiss, notify } from './lib/state.svelte.js';
  import { blogTitle, posts, postById, authors, totalMinutes } from './posts.js';
  import BlogNav from './parts/BlogNav.svelte';
  import Overview from './parts/Overview.svelte';
  import ArticleInfo from './parts/ArticleInfo.svelte';
  import Home from './views/Home.svelte';
  import Article from './views/Article.svelte';
  import Tags from './views/Tags.svelte';
  import Authors from './views/Authors.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'blog' }))];

  $effect(() => startRouter());
  $effect(() => watchScreen());

  let drawerOpen = $state(false);

  const layout = $derived(mode());
  const phone = $derived(layout === 'phone');
  const desktop = $derived(layout === 'desktop');
  const wide = $derived(desktop && isWide());

  const post = $derived(route.page === 'artikel' ? postById(route.id) : null);
  const author = $derived(route.page === 'verfasser' && route.id ? authors.find((a) => a.id === route.id) : null);
  const view = $derived.by(() => {
    if (route.page === 'start' || route.page === 'gemerkt') return 'liste';
    if (route.page === 'artikel') return post ? 'artikel' : 'fehlt';
    if (route.page === 'schlagworte') return 'schlagworte';
    if (route.page === 'verfasser') return !route.id || author ? 'verfasser' : 'fehlt';
    return 'fehlt';
  });

  const titles = $derived({
    liste: route.page === 'gemerkt' ? 'Gemerkt' : route.query.tag || blogTitle,
    artikel: post?.title ?? '',
    schlagworte: 'Schlagworte',
    verfasser: author?.name ?? 'Verfasser',
    fehlt: 'Nicht gefunden',
  });
  const title = $derived(titles[view]);
  // Zurück am Telefon: Artikel zur Liste, Profil zur Verfasserliste, gefilterte Liste zu den Schlagworten
  const back = $derived(
    view === 'artikel' ? href() : view === 'verfasser' && author ? href({ seite: 'verfasser' }) : view === 'liste' && route.query.tag ? href({ seite: 'schlagworte' }) : undefined,
  );

  const tab = $derived(
    route.page === 'gemerkt' ? 'gemerkt' : route.page === 'schlagworte' || route.query.tag ? 'schlagworte' : route.page === 'verfasser' ? 'verfasser' : 'beitraege',
  );
  const tabs = $derived([
    { value: 'beitraege', label: 'Beiträge', icon: 'book-open', href: href() },
    { value: 'schlagworte', label: 'Schlagworte', icon: 'hashtag', href: href({ seite: 'schlagworte' }) },
    { value: 'gemerkt', label: 'Gemerkt', icon: 'bookmark', href: href({ seite: 'gemerkt' }) },
    { value: 'verfasser', label: 'Verfasser', icon: 'users', href: href({ seite: 'verfasser' }) },
  ]);

  const toast = $derived(toasts.list.at(-1));

  $effect(() => {
    document.title = view === 'liste' && title === blogTitle ? `${blogTitle} · Strukturblick` : `${title} · ${blogTitle}`;
  });

  // Wechselt die Form (Tablet zu Rechner), schließt die Schublade
  $effect(() => {
    if (layout !== 'tablet') drawerOpen = false;
  });
</script>

<DemoKit
  title="{design.name} · Blog"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/blog/"
  darkClass={design.darkClass}
  {elements}
/>

{#snippet aside()}
  {#if view === 'artikel' && post}
    {#key post.id}<ArticleInfo {post} />{/key}
  {:else if view !== 'fehlt'}
    <Overview />
  {/if}
{/snippet}

<div data-el="strukturblick/blog-frame" class="flex min-h-dvh flex-col bg-sb-panel hyphens-auto [overflow-wrap:break-word]">
  {#if phone}
    <div class="sticky top-0 z-20">
      <PhoneHeader {title} backHref={back} backLabel="Zurück">
        {#snippet action()}
          {#if view === 'artikel' && post}
            <IconButton
              icon="bookmark"
              size="lg"
              variant="quiet"
              label={saved.ids.includes(post.id) ? 'Nicht mehr merken' : 'Merken'}
              pressed={saved.ids.includes(post.id)}
              onclick={() => notify(toggleSaved(post.id) ? 'Beitrag gemerkt.' : 'Nicht mehr gemerkt.', 'info')}
            />
          {:else}
            <span class="flex items-center gap-1.5 pr-2 font-sb-mono text-sb-klein text-sb-text-2"><Icon name="book-open" />{posts.length}</span>
          {/if}
        {/snippet}
      </PhoneHeader>
    </div>
  {:else}
    <div class="sticky top-0 z-20">
      <Navbar brand={blogTitle} brandIcon="feather-pointed" brandHref={href()} label="Kopfleiste des Notizbuchs">
        {#snippet actions()}
          <Button variant="quiet" icon="bookmark" href={href({ seite: 'gemerkt' })} count={saved.ids.length}>Gemerkt</Button>
          {#if layout === 'tablet'}
            <IconButton icon="bars" label="Navigation öffnen" pressed={drawerOpen} aria-expanded={drawerOpen} onclick={() => (drawerOpen = !drawerOpen)} />
          {/if}
        {/snippet}
      </Navbar>
    </div>
  {/if}

  <div class={['grid flex-1', desktop && 'grid-cols-[var(--sb-leiste-breite)_minmax(0,1fr)]']}>
    {#if desktop}
      <div class="min-w-0 bg-sb-leiste">
        <div class="sticky top-(--sb-kopf-hoehe) grid h-[calc(100dvh-var(--sb-kopf-hoehe)-var(--sb-fuss-hoehe))]">
          <Sidebar label="Notizbuch" footer="{posts.length} Beiträge · {totalMinutes} min Lesezeit" footerIcon="feather-pointed">
            <BlogNav />
          </Sidebar>
        </div>
      </div>
    {/if}

    <main id="inhalt" class="min-w-0">
      <div class={['grid gap-6 px-4 pt-5 pb-8', !phone && 'px-6', wide && 'grid-cols-[minmax(0,1fr)_var(--sb-inspektor-breite)]']}>
        <div class="@container/inhalt min-w-0">
          {#if view === 'liste'}
            <Home />
          {:else if view === 'artikel' && post}
            {#key post.id}<Article {post} />{/key}
          {:else if view === 'schlagworte'}
            <Tags />
          {:else if view === 'verfasser'}
            <Authors />
          {:else}
            <ErrorPage title="Nicht gefunden" code="404" fill={false}>
              Diese Seite gibt es im Notizbuch nicht oder nicht mehr. Die Liste aller Beiträge hilft weiter.
              {#snippet actions()}<Button variant="primary" icon="book-open" href={href()} size={phone ? 'lg' : 'md'}>Alle Beiträge</Button>{/snippet}
            </ErrorPage>
          {/if}
        </div>
        {#if wide}
          <aside aria-label="Übersicht" class="sticky top-[calc(var(--sb-kopf-hoehe)+1.25rem)] min-w-0 self-start">{@render aside()}</aside>
        {:else if view !== 'artikel' && view !== 'fehlt'}
          <aside aria-label="Übersicht" class="@container/inhalt min-w-0">{@render aside()}</aside>
        {/if}
      </div>
    </main>
  </div>

  {#if phone}
    <div class="sticky bottom-0 z-20">
      <PhoneTabBar items={tabs} value={tab} label="Bereiche des Notizbuchs" />
    </div>
  {:else}
    <div class="sticky bottom-0 z-20">
      <StatusBar label="Zustand des Notizbuchs" services={[{ tone: 'good', label: 'Kommentare offen' }]} version="28.11.2026">
        <span class="flex shrink-0 items-center gap-2"><Icon name="book-open" class="text-sb-text-3" /><span class="font-sb-mono">{posts.length}</span> Beiträge</span>
        <span class="flex shrink-0 items-center gap-2"><Icon name="bookmark" class="text-sb-text-3" /><span class="font-sb-mono">{saved.ids.length}</span> gemerkt</span>
      </StatusBar>
    </div>
  {/if}
</div>

{#if layout === 'tablet'}
  <Drawer bind:open={drawerOpen} title={blogTitle} icon="feather-pointed" side="left">
    <BlogNav onnavigate={() => (drawerOpen = false)} />
  </Drawer>
{/if}

{#if toast}
  {#key toast.id}
    <Toast tone={toast.tone} duration={4000} onclose={() => dismiss(toast.id)}>{toast.text}</Toast>
  {/key}
{/if}
