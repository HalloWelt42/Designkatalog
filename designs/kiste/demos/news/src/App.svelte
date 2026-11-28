<script>
  // Nachrichten "Tagesblick" im Lagerbuch-Stil von Kiste. Rechner: Seitenleiste mit Titelseite, Liveticker, Gemerkt
  // und den Ressorts; die Titelseite nutzt die volle Breite, Ressort und Meldung zeigen in der Mittelspalte alle
  // Meldungen des Tages samt Suche. Tablet: eingeklappte Leiste, die Liste als Schublade. Telefon: Handy-Hülle, der
  // erhabene Knopf öffnet den Liveticker. Ein Takt liefert neue Tickereinträge, solange er nicht angehalten ist.
  // Ansichten über ?seite= (start, ressort, ressorts, artikel, live, gemerkt).
  import { DemoKit, setTheme, isDark } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/kiste/registry';
  import { AppShell, Sidebar, PageHeader, PhoneHeader, TabBar, PhoneMore, Breadcrumb, SearchInput, IconButton, Button, ToggleButton, Dialog, Toast, ErrorPage, Chip } from '@designkatalog/kiste';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { route, href, navigate, startRouter } from './lib/router.svelte.js';
  import { watchScreen, shellForm } from './lib/screen.svelte.js';
  import { reading, toggleSaved, live, pushLive } from './lib/state.svelte.js';
  import { notes, notify, dismiss } from './lib/toasts.svelte.js';
  import { paper, stories, storyById, sections, inSection, styleOf, chipTone, search, authorOf, formatDate, today } from './stories.js';
  import StoryList from './parts/StoryList.svelte';
  import Front from './views/Front.svelte';
  import SectionView from './views/SectionView.svelte';
  import Sections from './views/Sections.svelte';
  import Article from './views/Article.svelte';
  import Live from './views/Live.svelte';
  import Saved from './views/Saved.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'news' }))];

  $effect(() => startRouter());
  $effect(() => watchScreen());

  // Takt des Livetickers: alle 12 Sekunden ein neuer Eintrag, bis der Vorrat leer ist; ruht beim Anhalten
  const TICK_MS = 12000;
  $effect(() => {
    if (live.paused) return;
    const timer = setInterval(() => {
      if (!pushLive()) clearInterval(timer);
    }, TICK_MS);
    return () => clearInterval(timer);
  });

  const form = $derived(shellForm());
  const phone = $derived(form === 'handy');

  const story = $derived(route.page === 'artikel' ? storyById(route.id) : null);
  const section = $derived(route.page === 'ressort' && sections.includes(route.id) ? route.id : '');
  const view = $derived.by(() => {
    if (route.page === 'start') return 'start';
    if (route.page === 'artikel') return story ? 'artikel' : 'fehlt';
    if (route.page === 'ressort') return section ? 'ressort' : 'fehlt';
    if (['ressorts', 'live', 'gemerkt'].includes(route.page)) return route.page;
    return 'fehlt';
  });

  // Mittelspalte: alle Meldungen, Suche nur hier
  let query = $state('');
  const middleList = $derived(search(stories, query));
  const withMiddle = $derived(view === 'artikel' || view === 'ressort');

  let treeOpen = $state(false);
  // Mittelspalte breiter als die Vorgabe (300), damit Schlagzeilen in den Zeilen lesbar bleiben
  let middleWidth = $state(360);
  let moreOpen = $state(false);
  $effect(() => {
    void route.page;
    void route.id;
    treeOpen = false;
    moreOpen = false;
  });

  const unread = $derived(stories.filter((s) => !reading.read.includes(s.id)).length);
  const navValue = $derived(view === 'artikel' && story ? `ressort-${story.section}` : view === 'ressort' ? `ressort-${section}` : view);
  const navItems = $derived([
    { id: 'start', label: 'Titelseite', icon: 'newspaper', count: unread, countLabel: 'ungelesen', href: href() },
    { id: 'live', label: 'Liveticker', icon: 'tower-broadcast', count: live.unseen, countLabel: 'neue Einträge', href: href({ seite: 'live' }) },
    { id: 'gemerkt', label: 'Gemerkt', icon: 'bookmark', count: reading.saved.length, countLabel: 'gemerkt', href: href({ seite: 'gemerkt' }) },
    { id: 'ressorts', label: 'Alle Ressorts', icon: 'layer-group', href: href({ seite: 'ressorts' }) },
    { heading: 'Ressorts' },
    ...sections.map((s) => ({ id: `ressort-${s}`, label: s, icon: styleOf(s).icon, count: inSection(s).length, countLabel: 'Meldungen', href: href({ seite: 'ressort', id: s }) })),
  ]);

  const tabValue = $derived(view === 'start' || view === 'artikel' ? 'start' : view === 'ressort' || view === 'ressorts' ? 'ressorts' : view === 'gemerkt' ? 'gemerkt' : view === 'live' ? '' : 'mehr');
  const tabItems = $derived([
    { id: 'start', label: 'Heute', icon: 'newspaper', count: unread || undefined, countLabel: 'ungelesen' },
    { id: 'ressorts', label: 'Ressorts', icon: 'layer-group' },
    { id: 'gemerkt', label: 'Gemerkt', icon: 'bookmark' },
    { id: 'mehr', label: 'Mehr', icon: 'ellipsis', count: live.unseen || undefined, countLabel: 'neu im Liveticker' },
  ]);
  /** @param {string} id */
  function onTab(id) {
    if (id === 'mehr') moreOpen = true;
    else navigate(id === 'start' ? href() : href({ seite: id }));
  }
  const moreItems = $derived([
    { heading: 'Ausgabe' },
    { id: 'live', label: 'Liveticker', icon: 'tower-broadcast', count: live.entries.length, detail: live.paused ? 'angehalten' : 'läuft' },
    { id: 'ressorts', label: 'Alle Ressorts', icon: 'layer-group', count: sections.length },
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
    if (!story) return;
    const now = toggleSaved(story.id);
    notify(now ? 'Meldung gemerkt' : 'Nicht mehr gemerkt', { icon: 'bookmark', undo: () => toggleSaved(story.id) });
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
    view === 'artikel' && story ? story.title : view === 'ressort' ? section : view === 'ressorts' ? 'Ressorts' : view === 'live' ? 'Liveticker' : view === 'gemerkt' ? 'Gemerkt' : view === 'fehlt' ? 'Nicht gefunden' : paper,
  );
  const crumbItems = $derived([
    { id: 'titel', label: paper, href: href() },
    ...(view === 'artikel' && story ? [{ id: 'ressort', label: story.section, href: href({ seite: 'ressort', id: story.section }) }] : []),
    ...(view !== 'start' ? [{ id: 'hier', label: title }] : [{ id: 'hier', label: `Ausgabe vom ${formatDate(today)}` }]),
  ]);
  $effect(() => {
    document.title = view === 'artikel' && story ? `${story.title} · ${paper}` : `${paper} · Kiste`;
  });
</script>

<DemoKit
  title="{design.name} · Nachrichten"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/news/"
  darkClass={design.darkClass}
  {elements}
/>

{#snippet articleActions()}
  {#if story}
    <ToggleButton pressed={reading.saved.includes(story.id)} onchange={toggleCurrent} icon="bookmark">{reading.saved.includes(story.id) ? 'Gemerkt' : 'Merken'}</ToggleButton>
  {/if}
{/snippet}
{#snippet articleTools()}
  <IconButton variant="bare" icon="link" label="Verweis kopieren" onclick={copyLink} />
{/snippet}

{#snippet content()}
  {#if view === 'start'}
    <Front {phone} />
  {:else if view === 'artikel' && story}
    {#key story.id}<Article {story} {phone} />{/key}
  {:else if view === 'ressort'}
    <SectionView {section} {phone} />
  {:else if view === 'ressorts'}
    <Sections {phone} />
  {:else if view === 'live'}
    <Live {phone} />
  {:else if view === 'gemerkt'}
    <Saved {phone} />
  {:else}
    <ErrorPage kind="fehlt" code="404" title="Seite nicht gefunden" text="Diese Meldung gibt es in der heutigen Ausgabe nicht.">
      {#snippet action()}<Button variant="primary" icon="newspaper" size={phone ? 'lg' : 'md'} href={href()}>Zur Titelseite</Button>{/snippet}
    </ErrorPage>
  {/if}
{/snippet}

<AppShell {form} bind:treeOpen label={title} treeLabel="Meldungen" treeIcon="list" noMiddle={!withMiddle} bind:middleWidth>
  {#snippet sidebar(ctx)}
    <Sidebar
      form={ctx.form === 'tablet' ? 'tablet' : 'rechner'}
      brand={paper}
      brandHref={href()}
      items={navItems}
      value={navValue}
      label="Ausgabe"
      user={{ name: 'Lena Brandt', detail: 'Leserin seit 2021' }}
      version={formatDate(today)}
      status={live.paused ? 'getrennt' : 'verbunden'}
      statusLabel={live.paused ? 'Liveticker angehalten' : 'Liveticker läuft'}
      ontheme={toggleTheme}
    />
  {/snippet}
  {#snippet middleHead()}
    <SearchInput bind:value={query} label="Meldungen durchsuchen" placeholder="Meldungen durchsuchen" />
    <span></span><span></span>
  {/snippet}
  {#snippet middle()}
    <StoryList items={middleList} look="liste" current={story?.id} label="Alle Meldungen" onreset={() => (query = '')} resetLabel="Suche leeren" />
  {/snippet}
  {#snippet header(ctx)}
    {#if ctx.form === 'handy'}
      <PhoneHeader title={view === 'start' ? undefined : title} scrolled={ctx.scrolled} brand={view === 'start' ? paper : undefined} back={view === 'start' ? undefined : { label: view === 'artikel' && story ? story.section : paper, href: view === 'artikel' && story ? href({ seite: 'ressort', id: story.section }) : href() }}>
        {#snippet actions()}
          {#if view === 'artikel' && story}
            <IconButton variant="bare" icon="bookmark" iconVariant={reading.saved.includes(story.id) ? 'solid' : 'regular'} label={reading.saved.includes(story.id) ? 'Nicht mehr merken' : 'Merken'} pressed={reading.saved.includes(story.id)} onclick={toggleCurrent} />
          {/if}
        {/snippet}
      </PhoneHeader>
    {:else}
      <PageHeader title={view === 'artikel' && story ? story.section : title} level={view === 'artikel' ? 2 : 1} actions={view === 'artikel' ? articleActions : undefined} fixed={view === 'artikel' ? articleTools : undefined}>
        {#snippet crumbs()}<Breadcrumb items={crumbItems} />{/snippet}
        {#snippet sub()}
          {#if view === 'artikel' && story}
            <Chip label={story.section} icon={styleOf(story.section).icon} tone={chipTone(story.section)} />
            <span>von <b>{authorOf(story)?.name ?? 'Redaktion'}</b>, heute <b>{story.time}</b> Uhr, <b>{story.minutes}</b> min Lesezeit</span>
          {:else if view === 'start'}
            <span><b>{stories.length}</b> Meldungen in <b>{sections.length}</b> Ressorts, davon <b>{unread}</b> ungelesen</span>
          {:else if view === 'ressort'}
            <span><b>{inSection(section).length}</b> Meldungen heute</span>
          {:else if view === 'live'}
            <span><b>{live.entries.length}</b> Einträge, neue alle 12 Sekunden</span>
          {:else if view === 'gemerkt'}
            <span><b>{reading.saved.length}</b> zum späteren Lesen</span>
          {:else if view === 'ressorts'}
            <span><b>{sections.length}</b> Bereiche der Ausgabe</span>
          {/if}
        {/snippet}
      </PageHeader>
    {/if}
  {/snippet}
  {#snippet tabbar()}
    <TabBar items={tabItems} value={tabValue} onselect={onTab} label="Bereiche der Ausgabe" scan={{ label: 'Liveticker', icon: 'tower-broadcast', onclick: () => navigate(href({ seite: 'live' })) }} />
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
