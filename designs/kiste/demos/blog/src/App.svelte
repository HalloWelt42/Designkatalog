<script>
  // Blog "Notizbuch" im Lagerbuch-Stil von Kiste. Rechner: Rechner-Hülle mit Seitenleiste (Bereiche, Schlagworte,
  // Verfasser), Mittelspalte mit allen Beiträgen als kompakte Liste samt Suche, Inhalt mit Seitenkopf. Tablet:
  // eingeklappte Leiste, die Beitragsliste als Schublade von links. Telefon: Handy-Hülle mit Kopf und unterer Leiste,
  // der erhabene Knopf öffnet die Suche. Ansichten über ?seite= (start, beitrag, gemerkt, schlagworte, verfasser).
  import { DemoKit, setTheme, isDark, Bild } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/kiste/registry';
  import {
    AppShell,
    Sidebar,
    PageHeader,
    PhoneHeader,
    TabBar,
    PhoneMore,
    Breadcrumb,
    SearchInput,
    IconButton,
    Button,
    ToggleButton,
    Dialog,
    Toast,
    ErrorPage,
    Lead,
  } from '@designkatalog/kiste';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { route, href, navigate, startRouter } from './lib/router.svelte.js';
  import { watchScreen, shellForm } from './lib/screen.svelte.js';
  import { saved, toggleSaved, comments } from './lib/state.svelte.js';
  import { notes, notify, dismiss } from './lib/toasts.svelte.js';
  import { blogTitle, tagline, posts, postById, tags, postsWithTag, styleOf, authors, authorById, filterPosts, formatDate } from './posts.js';
  import PostList from './parts/PostList.svelte';
  import TagChips from './parts/TagChips.svelte';
  import Home from './views/Home.svelte';
  import Article from './views/Article.svelte';
  import Saved from './views/Saved.svelte';
  import Authors from './views/Authors.svelte';
  import Tags from './views/Tags.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'blog' }))];

  $effect(() => startRouter());
  $effect(() => watchScreen());

  const form = $derived(shellForm());
  const phone = $derived(form === 'handy');

  const post = $derived(route.page === 'beitrag' ? postById(route.id) : null);
  const author = $derived(route.page === 'verfasser' && route.id ? authorById(route.id) : null);
  const view = $derived.by(() => {
    if (route.page === 'start') return 'start';
    if (route.page === 'beitrag') return post ? 'beitrag' : 'fehlt';
    if (route.page === 'verfasser') return !route.id || author ? 'verfasser' : 'fehlt';
    if (route.page === 'gemerkt' || route.page === 'schlagworte') return route.page;
    return 'fehlt';
  });
  const tag = $derived(tags.includes(route.query.tag) ? route.query.tag : '');

  // Mittelspalte: Suche und "nur gemerkte" gelten nur hier, nicht in der Adresse
  let query = $state('');
  let onlySaved = $state(false);
  const middleList = $derived(filterPosts({ q: query, only: onlySaved ? saved.ids : null }));

  let treeOpen = $state(false);
  // Mittelspalte etwas breiter als die Vorgabe (300), damit Titel in den Zeilen ganz stehen; der Anfasser zieht weiter
  let middleWidth = $state(340);
  let searchOpen = $state(false);
  let moreOpen = $state(false);
  let phoneQuery = $state('');
  const phoneHits = $derived(phoneQuery.trim() ? filterPosts({ q: phoneQuery }) : posts.slice(0, 4));

  // Jeder Wechsel der Ansicht schließt Schublade und Blätter
  $effect(() => {
    void route.page;
    void route.id;
    void route.query.tag;
    treeOpen = false;
    searchOpen = false;
    moreOpen = false;
  });

  const navValue = $derived(
    view === 'beitrag' || (view === 'start' && !tag) ? 'start' : view === 'start' ? `tag-${tag}` : view,
  );
  const navItems = $derived([
    { id: 'start', label: 'Beiträge', icon: 'book-open', count: posts.length, countLabel: 'Beiträge', href: href() },
    { id: 'gemerkt', label: 'Gemerkt', icon: 'bookmark', count: saved.ids.length, countLabel: 'gemerkt', href: href({ seite: 'gemerkt' }) },
    { id: 'schlagworte', label: 'Schlagworte', icon: 'hashtag', href: href({ seite: 'schlagworte' }) },
    { id: 'verfasser', label: 'Verfasser', icon: 'users', count: authors.length, countLabel: 'Verfasser', href: href({ seite: 'verfasser' }) },
    { heading: 'Themen' },
    ...tags.map((t) => ({ id: `tag-${t}`, label: t, icon: styleOf(t).icon, count: postsWithTag(t).length, countLabel: 'Beiträge', href: href({ tag: t }) })),
  ]);

  const tabValue = $derived(view === 'beitrag' || view === 'start' ? 'start' : view === 'schlagworte' ? 'schlagworte' : view === 'gemerkt' ? 'gemerkt' : 'mehr');
  const tabItems = [
    { id: 'start', label: 'Beiträge', icon: 'book-open' },
    { id: 'schlagworte', label: 'Themen', icon: 'hashtag' },
    { id: 'gemerkt', label: 'Gemerkt', icon: 'bookmark' },
    { id: 'mehr', label: 'Mehr', icon: 'ellipsis' },
  ];
  /** @param {string} id */
  function onTab(id) {
    if (id === 'mehr') moreOpen = true;
    else if (id === 'start') navigate(href());
    else navigate(href({ seite: id }));
  }
  const moreItems = $derived([
    { heading: 'Notizbuch' },
    { id: 'verfasser', label: 'Verfasser', icon: 'users', count: authors.length, detail: 'Wer hier schreibt' },
    { id: 'schlagworte', label: 'Schlagworte', icon: 'hashtag', count: tags.length, detail: 'Alle Themen im Überblick' },
    { heading: 'Darstellung' },
    { id: 'thema', label: isDark() ? 'Helles Thema' : 'Dunkles Thema', icon: 'circle-half-stroke', detail: 'Zwischen hell und dunkel wechseln' },
  ]);
  /** @param {string} id */
  function onMore(id) {
    if (id === 'thema') {
      toggleTheme();
      moreOpen = false;
    } else navigate(href({ seite: id }));
  }

  function toggleTheme() {
    setTheme(isDark() ? 'light' : 'dark');
  }

  function toggleCurrent() {
    if (!post) return;
    const now = toggleSaved(post.id);
    notify(now ? 'Beitrag gemerkt' : 'Nicht mehr gemerkt', { icon: 'bookmark', undo: () => toggleSaved(post.id) });
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(location.href);
      notify('Verweis kopiert', { icon: 'link' });
    } catch {
      notify('Kopieren ist hier nicht erlaubt. Die Adresse steht oben im Browser.', { tone: 'fehler' });
    }
  }


  const title = $derived(
    view === 'beitrag' && post ? post.title : view === 'gemerkt' ? 'Gemerkt' : view === 'schlagworte' ? 'Schlagworte' : view === 'verfasser' ? (author?.name ?? 'Verfasser') : view === 'fehlt' ? 'Nicht gefunden' : tag || blogTitle,
  );
  const crumbItems = $derived([
    { id: 'notizbuch', label: blogTitle, href: href() },
    ...(view === 'beitrag' && post ? [{ id: 'tag', label: post.tags[0], href: href({ tag: post.tags[0] }) }] : []),
    ...(view === 'verfasser' && author ? [{ id: 'verfasser', label: 'Verfasser', href: href({ seite: 'verfasser' }) }] : []),
    ...(view !== 'start' || tag ? [{ id: 'hier', label: title }] : []),
  ]);

  $effect(() => {
    document.title = view === 'beitrag' && post ? `${post.title} · ${blogTitle}` : `${blogTitle} · Kiste`;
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

{#snippet headActions()}
  {#if view === 'beitrag' && post}
    <ToggleButton pressed={saved.ids.includes(post.id)} onchange={toggleCurrent} icon="bookmark">{saved.ids.includes(post.id) ? 'Gemerkt' : 'Merken'}</ToggleButton>
  {:else}
    <Button variant="primary" icon="book-open" href={href({ seite: 'beitrag', id: posts[0].id })}>Neuesten lesen</Button>
  {/if}
{/snippet}

{#snippet articleTools()}
  <IconButton variant="bare" icon="comment" label="Zu den Kommentaren" href="#kommentare" />
  <IconButton variant="bare" icon="link" label="Verweis kopieren" onclick={copyLink} />
{/snippet}

{#snippet content()}
  {#if view === 'start'}
    <Home {phone} />
  {:else if view === 'beitrag' && post}
    {#key post.id}<Article {post} {phone} />{/key}
  {:else if view === 'gemerkt'}
    <Saved {phone} />
  {:else if view === 'schlagworte'}
    <Tags {phone} />
  {:else if view === 'verfasser'}
    <Authors {author} {phone} />
  {:else}
    <ErrorPage kind="fehlt" title="Seite nicht gefunden" code="404" text="Diesen Beitrag gibt es im Notizbuch nicht oder nicht mehr.">
      {#snippet action()}<Button variant="primary" icon="book-open" size={phone ? 'lg' : 'md'} href={href()}>Alle Beiträge</Button>{/snippet}
    </ErrorPage>
  {/if}
{/snippet}

<AppShell {form} bind:treeOpen label={title} treeLabel="Beiträge" treeIcon="list" bind:middleWidth>
  {#snippet sidebar(ctx)}
    <Sidebar
      form={ctx.form === 'tablet' ? 'tablet' : 'rechner'}
      brand={blogTitle}
      brandHref={href()}
      items={navItems}
      value={navValue}
      label="Notizbuch"
      user={{ name: 'Mara Lindholm', detail: 'Redaktion' }}
      version="v{design.version}"
      statusLabel="Alle Beiträge geladen"
      ontheme={toggleTheme}
    />
  {/snippet}
  {#snippet middleHead()}
    <SearchInput bind:value={query} label="Beiträge durchsuchen" placeholder="Beiträge durchsuchen" />
    <IconButton icon="bookmark" label={onlySaved ? 'Alle Beiträge zeigen' : 'Nur gemerkte zeigen'} pressed={onlySaved} onclick={() => (onlySaved = !onlySaved)} />
    <span></span>
  {/snippet}
  {#snippet middle()}
    <PostList items={middleList} current={post?.id} variant="kompakt" label="Alle Beiträge" onreset={() => ((query = ''), (onlySaved = false))} />
  {/snippet}
  {#snippet header(ctx)}
    {#if ctx.form === 'handy'}
      <PhoneHeader
        title={view === 'start' && !tag ? undefined : title}
        scrolled={ctx.scrolled}
        brand={view === 'start' && !tag ? blogTitle : undefined}
        back={view === 'start' && !tag ? undefined : { label: view === 'beitrag' ? blogTitle : 'Beiträge', href: href() }}
      >
        {#snippet actions()}
          {#if view === 'beitrag' && post}
            <IconButton variant="bare" icon="bookmark" iconVariant={saved.ids.includes(post.id) ? 'solid' : 'regular'} label={saved.ids.includes(post.id) ? 'Nicht mehr merken' : 'Merken'} pressed={saved.ids.includes(post.id)} onclick={toggleCurrent} />
          {/if}
        {/snippet}
      </PhoneHeader>
    {:else}
      <PageHeader {title} wrap={view === 'beitrag'} actions={view === 'beitrag' || view === 'start' ? headActions : undefined} fixed={view === 'beitrag' ? articleTools : undefined}>
        {#snippet crumbs()}<Breadcrumb items={crumbItems} />{/snippet}
        {#snippet sub()}
          {#if view === 'beitrag' && post}
            <TagChips tags={post.tags} />
            <span>von <b>{authorById(post.author)?.name}</b>, <b>{formatDate(post.date)}</b>, <b>{post.minutes}</b> min Lesezeit</span>
          {:else if view === 'start'}
            <span>{tagline}</span>
          {:else if view === 'gemerkt'}
            <span><b>{saved.ids.length}</b> {saved.ids.length === 1 ? 'Beitrag' : 'Beiträge'} zum späteren Lesen</span>
          {:else if view === 'schlagworte'}
            <span><b>{tags.length}</b> Themen, <b>{posts.length}</b> Beiträge, <b>{comments.list.length}</b> Kommentare</span>
          {:else if view === 'verfasser'}
            <span>{author ? `${author.role} · ${author.city}` : `${authors.length} Menschen schreiben hier`}</span>
          {/if}
        {/snippet}
      </PageHeader>
    {/if}
  {/snippet}
  {#snippet tabbar()}
    <TabBar items={tabItems} value={tabValue} onselect={onTab} label="Bereiche des Notizbuchs" scan={{ label: 'Beiträge suchen', icon: 'magnifying-glass', onclick: () => (searchOpen = true) }} />
  {/snippet}
  {@render content()}
  {#snippet toasts()}
    {#each notes.list as note (note.id)}
      <Toast text={note.text} tone={note.tone} icon={note.icon} onundo={note.undo ? () => (note.undo?.(), dismiss(note.id)) : undefined} ondismiss={() => dismiss(note.id)} onexpire={() => dismiss(note.id)} />
    {/each}
  {/snippet}
</AppShell>

{#if phone}
  <Dialog bind:open={searchOpen} title="Suchen" sub="Titel, Anriss und Schlagworte">
    <div class="grid gap-4">
      <SearchInput bind:value={phoneQuery} label="Beiträge durchsuchen" placeholder="Wonach suchst du?" />
      {#if !phoneQuery.trim()}<Lead>Zuletzt erschienen</Lead>{/if}
      <PostList items={phoneHits} variant="zeilen" label="Treffer" onreset={() => (phoneQuery = '')} />
    </div>
  </Dialog>
  <Dialog bind:open={moreOpen} title="Mehr">
    <PhoneMore items={moreItems} onselect={onMore} />
  </Dialog>
{/if}
