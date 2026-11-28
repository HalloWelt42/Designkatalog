<script>
  // Blog "Notizbuch" im Werkzeugstil der Dateiregie: Kopfleiste mit Leuchte (Bezug), Seitenleiste mit Bereichen,
  // Schlagworten und Verfassern bzw. im Artikel Lesefolge und Inhalt, Arbeitsfläche mit Titelzeile, Tafeln,
  // Aktionsleiste, Liste und Statuszeile. Tablet: Seitenleiste als Band oben. Telefon: eigener Kopf und untere Leiste.
  // Ansichten über ?seite= (start, artikel, schlagworte, verfasser, gemerkt).
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/dateiregie/registry';
  import {
    Navbar,
    Sidebar,
    PhoneHeader,
    PhoneTabBar,
    PhoneMore,
    StatusBar,
    Dialog,
    Drawer,
    ToastStack,
    ErrorPage,
    Button,
    Icon,
    NAVBAR_MARK,
  } from '@designkatalog/dateiregie';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { route, href, navigate, startRouter } from './lib/router.svelte.js';
  import { watchScreen, mode } from './lib/screen.svelte.js';
  import { saved, subscription, toasts } from './lib/state.svelte.js';
  import { blogTitle, postById, posts, authorById } from './posts.js';
  import BlogNav from './parts/BlogNav.svelte';
  import Subscribe from './parts/Subscribe.svelte';
  import Home from './views/Home.svelte';
  import Article from './views/Article.svelte';
  import Tags from './views/Tags.svelte';
  import Authors from './views/Authors.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'blog' }))];

  $effect(() => startRouter());
  $effect(() => watchScreen());

  const layout = $derived(mode());
  const phone = $derived(layout === 'phone');

  const post = $derived(route.page === 'artikel' ? postById(route.id) : null);
  const view = $derived.by(() => {
    if (route.page === 'start' || route.page === 'gemerkt') return 'liste';
    if (route.page === 'artikel') return post ? 'artikel' : 'fehlt';
    if (route.page === 'schlagworte') return 'schlagworte';
    if (route.page === 'verfasser') return !route.id || authorById(route.id) ? 'verfasser' : 'fehlt';
    return 'fehlt';
  });

  let moreOpen = $state(false);
  let subscribeOpen = $state(false);

  const status = $derived(
    subscription.active
      ? { tone: /** @type {const} */ ('gut'), label: 'Bezug aktiv', hint: subscription.weekly ? 'Wöchentliche Übersicht ist eingerichtet' : 'Hinweis bei jedem neuen Beitrag' }
      : { tone: /** @type {const} */ ('aus'), label: 'Bezug aus', hint: 'Bezug neuer Beiträge einrichten' },
  );

  const tools = $derived([
    { id: 'beitraege', label: 'Beiträge', icon: 'book-open', pressed: view === 'liste' && route.page !== 'gemerkt' },
    { id: 'gemerkt', label: 'Gemerkt', icon: 'bookmark', iconVariant: /** @type {const} */ ('regular'), pressed: route.page === 'gemerkt' },
    { id: 'schlagworte', label: 'Schlagworte', icon: 'hashtag', pressed: view === 'schlagworte' },
  ]);
  /** @param {string} id */
  function openTool(id) {
    if (id === 'beitraege') navigate(href());
    else navigate(href({ seite: id }));
  }

  const tab = $derived(route.page === 'gemerkt' ? 'gemerkt' : view === 'schlagworte' ? 'schlagworte' : view === 'verfasser' ? 'verfasser' : 'beitraege');
  const tabs = $derived([
    { id: 'beitraege', label: 'Beiträge', icon: 'book-open' },
    { id: 'schlagworte', label: 'Schlagworte', icon: 'hashtag' },
    { id: 'gemerkt', label: 'Gemerkt', icon: 'bookmark', iconVariant: /** @type {const} */ ('regular'), light: saved.ids.length ? /** @type {const} */ ('info') : undefined, lightLabel: `${saved.ids.length} gemerkt` },
    { id: 'verfasser', label: 'Verfasser', icon: 'users' },
  ]);
  /** @param {string} id */
  function openTab(id) {
    navigate(id === 'beitraege' ? href() : href({ seite: id }));
  }

  /** @param {string} id */
  function openMore(id) {
    moreOpen = false;
    if (id === 'bezug') subscribeOpen = true;
    else navigate(href({ seite: id }));
  }

  /** @param {boolean} active */
  function saveSubscription(active) {
    subscribeOpen = false;
    toasts.push(active ? 'Bezug gespeichert. Neue Beiträge erscheinen als Hinweis.' : 'Bezug ausgeschaltet.', active ? 'gut' : 'info');
  }

  const path = $derived(
    view === 'artikel' && post ? `notizbuch/${post.slug}` : view === 'liste' ? (route.page === 'gemerkt' ? 'notizbuch/gemerkt' : route.query.tag ? `notizbuch/schlagwort/${route.query.tag.toLowerCase()}` : 'notizbuch') : `notizbuch/${route.page}`,
  );

  $effect(() => {
    document.title = view === 'artikel' && post ? `${post.title} · ${blogTitle}` : `${blogTitle} · Dateiregie`;
  });
  $effect(() => {
    if (!phone) moreOpen = false;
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

{#snippet mark()}
  <span class={NAVBAR_MARK} aria-hidden="true"><Icon name="feather-pointed" /></span>
{/snippet}

{#snippet main()}
  {#if view === 'liste'}
    <Home {layout} />
  {:else if view === 'artikel' && post}
    {#key post.id}<Article {post} {layout} />{/key}
  {:else if view === 'schlagworte'}
    <Tags {layout} />
  {:else if view === 'verfasser'}
    <Authors {layout} />
  {:else}
    <ErrorPage title="Seite nicht gefunden" code="404">
      Diese Seite gibt es im Notizbuch nicht oder nicht mehr. Die Liste aller Beiträge hilft weiter.
      {#snippet actions()}<Button variant="primary" icon="book-open" size={phone ? 'lg' : 'md'} href={href()}>Alle Beiträge</Button>{/snippet}
    </ErrorPage>
  {/if}
{/snippet}

<div data-el="dateiregie/blog-frame" class="flex min-h-dvh flex-col bg-dr-hg text-dr-text hyphens-auto">
  {#if phone}
    <PhoneHeader name={blogTitle} {status} onstatus={() => (subscribeOpen = true)} onmore={() => (moreOpen = true)} {moreOpen} {mark} />
    <main id="inhalt" class="min-w-0 flex-1 px-3 pt-3 pb-6">{@render main()}</main>
    <PhoneTabBar items={tabs} current={tab} onselect={openTab} label="Bereiche des Notizbuchs" />
  {:else}
    <div class="sticky top-0 z-20">
      <Navbar name={blogTitle} {tools} ontool={openTool} {status} onstatus={() => (subscribeOpen = true)} {mark} />
    </div>
    <div class={['grid flex-1', layout === 'desktop' && 'grid-cols-[16.5rem_minmax(0,1fr)]']}>
      {#if layout === 'desktop'}
        <div class="min-w-0 bg-dr-bereich">
          <Sidebar label="Notizbuch" class="sticky top-(--dr-h3) h-[calc(100dvh-var(--dr-h3))]">
            <BlogNav {post} />
          </Sidebar>
        </div>
      {/if}
      <div class="flex min-w-0 flex-col">
        {#if layout === 'tablet'}
          <Sidebar layout="band" label="Notizbuch">
            <BlogNav {post} sections={['bereiche', 'schlagworte']} />
          </Sidebar>
        {/if}
        <main id="inhalt" class="min-w-0 flex-1 px-4 pt-3 pb-3">{@render main()}</main>
        <div class="sticky bottom-0 z-10 bg-dr-hg px-4 pb-3">
          <StatusBar path={path} version="v{design.version}" />
        </div>
      </div>
    </div>
  {/if}
</div>

{#if phone}
  <Drawer bind:open={moreOpen} title="Mehr" side="bottom">
    <PhoneMore
      items={[
        { id: 'bezug', label: 'Bezug einrichten', icon: 'bell' },
        { id: 'verfasser', label: 'Verfasser', icon: 'users' },
        { id: 'schlagworte', label: 'Schlagworte', icon: 'hashtag' },
      ]}
      onselect={openMore}
      status={{ tone: status.tone, label: status.label, text: subscription.active ? status.hint : 'Neue Beiträge erscheinen erst nach dem Einrichten als Hinweis.' }}
    />
  </Drawer>
  <Drawer bind:open={subscribeOpen} title="Bezug neuer Beiträge" side="bottom">
    <Subscribe phone onsave={saveSubscription} oncancel={() => (subscribeOpen = false)} />
  </Drawer>
{:else}
  <Dialog bind:open={subscribeOpen} title="Bezug neuer Beiträge" size="narrow">
    <Subscribe onsave={saveSubscription} oncancel={() => (subscribeOpen = false)} />
  </Dialog>
{/if}

<ToastStack {toasts} />
