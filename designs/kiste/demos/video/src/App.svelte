<script>
  // Mediathek "Leinwand" im Lagerbuch-Stil von Kiste. Rechner: Seitenleiste mit Mediathek, Weiterschauen, Merkliste
  // und den Arten; die Mediathek nutzt die volle Breite, beim Ansehen stehen alle Titel in der Mittelspalte (Suche),
  // der Spieler als Nachtfläche im Inhalt. Tablet: eingeklappte Leiste, die Titel als Schublade. Telefon: Handy-Hülle,
  // der erhabene Knopf spielt ab oder hält an. Die Uhr des Spielers läuft als Takt mit Aufräumen.
  // Ansichten über ?seite= (start mit ?art=, ansehen, weiterschauen, merkliste).
  import { DemoKit, setTheme, isDark } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/kiste/registry';
  import { AppShell, Sidebar, PageHeader, PhoneHeader, TabBar, PhoneMore, Breadcrumb, SearchInput, IconButton, Button, ToggleButton, Dialog, Toast, ErrorPage, CodeStamp } from '@designkatalog/kiste';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { route, href, navigate, startRouter } from './lib/router.svelte.js';
  import { watchScreen, shellForm } from './lib/screen.svelte.js';
  import { player, tick, list, toggleList, watching, progress } from './lib/player.svelte.js';
  import { notes, notify, dismiss } from './lib/toasts.svelte.js';
  import { libraryTitle, titles, titleById, kinds, iconOf, featuredTitle, formatLength, clock } from './library.js';
  import TitleList from './parts/TitleList.svelte';
  import Home from './views/Home.svelte';
  import Watch from './views/Watch.svelte';
  import Shelf from './views/Shelf.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'video' }))];

  $effect(() => startRouter());
  $effect(() => watchScreen());

  // Uhr des Spielers: vier Schritte je Sekunde, solange abgespielt wird
  const STEP_MS = 250;
  $effect(() => {
    if (!player.playing) return;
    const timer = setInterval(() => tick(STEP_MS / 1000), STEP_MS);
    return () => clearInterval(timer);
  });

  const form = $derived(shellForm());
  const phone = $derived(form === 'handy');

  const title = $derived(route.page === 'ansehen' ? titleById(route.id) : null);
  const kind = $derived(kinds.includes(route.query.art) ? route.query.art : '');
  const view = $derived.by(() => {
    if (route.page === 'start') return 'start';
    if (route.page === 'ansehen') return title ? 'ansehen' : 'fehlt';
    if (route.page === 'weiterschauen' || route.page === 'merkliste') return route.page;
    return 'fehlt';
  });
  // Verlässt man die Abspielseite, hält die Wiedergabe an
  $effect(() => {
    if (view !== 'ansehen') player.playing = false;
  });

  let query = $state('');
  const middleList = $derived(query.trim() ? titles.filter((t) => `${t.title} ${t.kind} ${t.code}`.toLowerCase().includes(query.trim().toLowerCase())) : titles);
  let middleWidth = $state(340);
  let treeOpen = $state(false);
  let moreOpen = $state(false);
  $effect(() => {
    void route.page;
    void route.id;
    treeOpen = false;
    moreOpen = false;
  });

  const navValue = $derived(view === 'start' ? (kind ? `art-${kind}` : 'start') : view === 'ansehen' && title ? `art-${title.kind}` : view);
  const navItems = $derived([
    { id: 'start', label: 'Mediathek', icon: 'film', count: titles.length, countLabel: 'Titel', href: href() },
    { id: 'weiterschauen', label: 'Weiterschauen', icon: 'clock-rotate-left', count: watching().length, countLabel: 'angefangen', href: href({ seite: 'weiterschauen' }) },
    { id: 'merkliste', label: 'Merkliste', icon: 'bookmark', count: list.ids.length, countLabel: 'gemerkt', href: href({ seite: 'merkliste' }) },
    { heading: 'Arten' },
    ...kinds.map((k) => ({ id: `art-${k}`, label: k, icon: iconOf(k), count: titles.filter((t) => t.kind === k).length, countLabel: 'Titel', href: href({ art: k }) })),
  ]);

  const tabValue = $derived(view === 'start' ? 'start' : view === 'weiterschauen' ? 'weiterschauen' : view === 'merkliste' ? 'merkliste' : '');
  const tabItems = [
    { id: 'start', label: 'Mediathek', icon: 'film' },
    { id: 'weiterschauen', label: 'Weiter', icon: 'clock-rotate-left' },
    { id: 'merkliste', label: 'Merkliste', icon: 'bookmark' },
    { id: 'mehr', label: 'Mehr', icon: 'ellipsis' },
  ];
  /** @param {string} id */
  function onTab(id) {
    if (id === 'mehr') moreOpen = true;
    else navigate(id === 'start' ? href() : href({ seite: id }));
  }
  // Haupthandlung am Telefon: auf der Abspielseite abspielen und anhalten, sonst den zuletzt geladenen Titel öffnen
  function mainAction() {
    if (view === 'ansehen') player.playing = !player.playing;
    else navigate(href({ seite: 'ansehen', id: player.id || watching()[0]?.id || featuredTitle.id }));
  }
  const moreItems = $derived([
    { heading: 'Arten' },
    ...kinds.map((k) => ({ id: `art-${k}`, label: k, icon: iconOf(k), count: titles.filter((t) => t.kind === k).length })),
    { heading: 'Darstellung' },
    { id: 'thema', label: isDark() ? 'Helles Thema' : 'Dunkles Thema', icon: 'circle-half-stroke', detail: 'Zwischen hell und dunkel wechseln' },
  ]);
  /** @param {string} id */
  function onMore(id) {
    if (id === 'thema') {
      toggleTheme();
      moreOpen = false;
    } else navigate(href({ art: id.replace('art-', '') }));
  }
  function toggleTheme() {
    setTheme(isDark() ? 'light' : 'dark');
  }
  function toggleCurrent() {
    if (!title) return;
    const now = toggleList(title.id);
    notify(now ? 'Auf der Merkliste' : 'Von der Merkliste genommen', { icon: 'bookmark', undo: () => toggleList(title.id) });
  }

  const pageTitle = $derived(
    view === 'ansehen' && title ? title.title : view === 'weiterschauen' ? 'Weiterschauen' : view === 'merkliste' ? 'Merkliste' : view === 'fehlt' ? 'Nicht gefunden' : kind || libraryTitle,
  );
  const crumbItems = $derived([
    { id: 'mediathek', label: libraryTitle, href: href() },
    ...(view === 'ansehen' && title ? [{ id: 'art', label: title.kind, href: href({ art: title.kind }) }] : []),
    ...(view !== 'start' || kind ? [{ id: 'hier', label: pageTitle }] : []),
  ]);
  $effect(() => {
    document.title = view === 'ansehen' && title ? `${title.title} · ${libraryTitle}` : `${libraryTitle} · Kiste`;
  });
</script>

<DemoKit
  title="{design.name} · Video"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/video/"
  darkClass={design.darkClass}
  {elements}
/>

{#snippet watchActions()}
  {#if title}
    <ToggleButton pressed={list.ids.includes(title.id)} onchange={toggleCurrent} icon="bookmark">{list.ids.includes(title.id) ? 'Gemerkt' : 'Merken'}</ToggleButton>
    <Button variant="primary" icon={player.playing ? 'pause' : 'play'} onclick={() => (player.playing = !player.playing)}>{player.playing ? 'Anhalten' : 'Abspielen'}</Button>
  {/if}
{/snippet}
{#snippet startActions()}
  <Button variant="primary" icon="play" onclick={mainAction}>{watching().length ? 'Weiterschauen' : 'Abspielen'}</Button>
{/snippet}

{#snippet content()}
  {#if view === 'start'}
    <Home {phone} />
  {:else if view === 'ansehen' && title}
    {#key title.id}<Watch {title} {phone} upNext={form !== 'rechner'} />{/key}
  {:else if view === 'weiterschauen' || view === 'merkliste'}
    <Shelf kind={view} {phone} />
  {:else}
    <ErrorPage kind="fehlt" code="404" title="Titel nicht gefunden" text="Diesen Titel gibt es in der Mediathek nicht oder nicht mehr.">
      {#snippet action()}<Button variant="primary" icon="film" size={phone ? 'lg' : 'md'} href={href()}>Zur Mediathek</Button>{/snippet}
    </ErrorPage>
  {/if}
{/snippet}

<AppShell {form} bind:treeOpen bind:middleWidth label={pageTitle} treeLabel="Titel" treeIcon="film" noMiddle={view !== 'ansehen'}>
  {#snippet sidebar(ctx)}
    <Sidebar
      form={ctx.form === 'tablet' ? 'tablet' : 'rechner'}
      brand={libraryTitle}
      brandHref={href()}
      items={navItems}
      value={navValue}
      label="Mediathek"
      user={{ name: 'Tomasz Nowak', detail: 'Haushalt Nowak' }}
      version={player.playing && player.id ? `läuft ${clock(player.position)}` : 'bereit'}
      status={player.playing ? 'last' : 'verbunden'}
      statusLabel={player.playing ? 'Wiedergabe läuft' : 'Bereit zur Wiedergabe'}
      ontheme={toggleTheme}
    />
  {/snippet}
  {#snippet middleHead()}
    <SearchInput bind:value={query} label="Titel suchen" placeholder="Titel oder Code" />
    <span></span><span></span>
  {/snippet}
  {#snippet middle()}
    <TitleList items={middleList} current={title?.id} onreset={() => (query = '')} />
  {/snippet}
  {#snippet header(ctx)}
    {#if ctx.form === 'handy'}
      <PhoneHeader title={view === 'start' && !kind ? undefined : pageTitle} scrolled={ctx.scrolled} brand={view === 'start' && !kind ? libraryTitle : undefined} back={view === 'start' && !kind ? undefined : { label: libraryTitle, href: href() }}>
        {#snippet actions()}
          {#if view === 'ansehen' && title}
            <IconButton variant="bare" icon="bookmark" iconVariant={list.ids.includes(title.id) ? 'solid' : 'regular'} label={list.ids.includes(title.id) ? 'Von der Merkliste nehmen' : 'Merken'} pressed={list.ids.includes(title.id)} onclick={toggleCurrent} />
          {/if}
        {/snippet}
      </PhoneHeader>
    {:else}
      <PageHeader title={pageTitle} actions={view === 'ansehen' ? watchActions : view === 'start' ? startActions : undefined}>
        {#snippet crumbs()}<Breadcrumb items={crumbItems} />{/snippet}
        {#snippet sub()}
          {#if view === 'ansehen' && title}
            <CodeStamp code={title.code} label="Code" />
            <span><b>{title.kind}</b>, <b>{title.year}</b>, <b>{formatLength(title.minutes)}</b>, gesehen <b>{progress[title.id] ?? 0}</b> Prozent</span>
          {:else if view === 'start'}
            <span><b>{kind ? titles.filter((t) => t.kind === kind).length : titles.length}</b> Titel, <b>{watching().length}</b> angefangen, <b>{list.ids.length}</b> auf der Merkliste</span>
          {:else if view === 'weiterschauen'}
            <span><b>{watching().length}</b> angefangene Titel</span>
          {:else if view === 'merkliste'}
            <span><b>{list.ids.length}</b> Titel für später</span>
          {/if}
        {/snippet}
      </PageHeader>
    {/if}
  {/snippet}
  {#snippet tabbar()}
    <TabBar items={tabItems} value={tabValue} onselect={onTab} label="Bereiche der Mediathek" scan={{ label: view === 'ansehen' ? (player.playing ? 'Anhalten' : 'Abspielen') : 'Weiterschauen', icon: view === 'ansehen' && player.playing ? 'pause' : 'play', onclick: mainAction }} />
  {/snippet}
  {@render content()}
  {#snippet toasts()}
    {#each notes.list as note (note.id)}
      <Toast text={note.text} tone={note.tone} icon={note.icon} onundo={note.undo ? () => (note.undo?.(), dismiss(note.id)) : undefined} ondismiss={() => dismiss(note.id)} onexpire={() => dismiss(note.id)} />
    {/each}
  {/snippet}
</AppShell>

{#if phone}
  <Dialog bind:open={moreOpen} title="Mehr">
    <PhoneMore items={moreItems} onselect={onMore} />
  </Dialog>
{/if}
