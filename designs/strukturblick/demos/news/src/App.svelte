<script>
  // Nachrichten "Tagesblick" im Werkzeug-Stil: Kopfleiste, Seitenleiste mit Ausgabe und Ressorts, Eilmeldung,
  // Inhalt in der Panelfläche, rechts Liveticker, Meistgelesen und Wetter, unten die Fußleiste.
  // Telefon: eigener Kopf, Ressortleiste und Reiterleiste unten. Tablet: Kopfleiste mit Schublade und Ressortleiste.
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/strukturblick/registry';
  import { Navbar, Sidebar, StatusBar, PhoneHeader, PhoneTabBar, IconButton, Button, Drawer, Toast, ErrorPage, Icon } from '@designkatalog/strukturblick';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { route, href, startRouter } from './lib/router.svelte.js';
  import { watchScreen, mode, isWide } from './lib/screen.svelte.js';
  import { saved, toggleSaved, ticker, startTicker, toasts, dismiss, notify } from './lib/state.svelte.js';
  import { paperTitle, storyById, isSection, issueDate } from './stories.js';
  import NewsNav from './parts/NewsNav.svelte';
  import BreakingBar from './parts/BreakingBar.svelte';
  import SectionTabs from './parts/SectionTabs.svelte';
  import LiveTicker from './parts/LiveTicker.svelte';
  import MostRead from './parts/MostRead.svelte';
  import WeatherTile from './parts/WeatherTile.svelte';
  import Front from './views/Front.svelte';
  import Section from './views/Section.svelte';
  import Sections from './views/Sections.svelte';
  import Article from './views/Article.svelte';
  import Live from './views/Live.svelte';
  import Saved from './views/Saved.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'news' }))];

  $effect(() => startRouter());
  $effect(() => watchScreen());
  $effect(() => startTicker());

  let drawerOpen = $state(false);
  let breakingOpen = $state(true);

  const layout = $derived(mode());
  const phone = $derived(layout === 'phone');
  const desktop = $derived(layout === 'desktop');
  const wide = $derived(desktop && isWide());

  const story = $derived(route.page === 'artikel' ? storyById(route.id) : null);
  const view = $derived.by(() => {
    if (route.page === 'start') return 'titel';
    if (route.page === 'artikel') return story ? 'artikel' : 'fehlt';
    if (route.page === 'ressort') return isSection(route.id) ? 'ressort' : 'fehlt';
    if (['ressorts', 'live', 'gemerkt'].includes(route.page)) return route.page;
    return 'fehlt';
  });
  const titles = { titel: paperTitle, ressorts: 'Ressorts', live: 'Liveticker', gemerkt: 'Merkliste', fehlt: 'Nicht gefunden' };
  const title = $derived(view === 'artikel' ? (story?.section ?? '') : view === 'ressort' ? route.id : titles[view]);
  const back = $derived(view === 'artikel' && story ? href({ seite: 'ressort', id: story.section }) : view === 'ressort' ? href({ seite: 'ressorts' }) : undefined);

  const tab = $derived(route.page === 'ressorts' || route.page === 'ressort' ? 'ressorts' : route.page === 'live' ? 'live' : route.page === 'gemerkt' ? 'gemerkt' : 'titel');
  const tabs = [
    { value: 'titel', label: 'Titelseite', icon: 'newspaper', href: href() },
    { value: 'ressorts', label: 'Ressorts', icon: 'layer-group', href: href({ seite: 'ressorts' }) },
    { value: 'live', label: 'Live', icon: 'tower-broadcast', href: href({ seite: 'live' }) },
    { value: 'gemerkt', label: 'Merkliste', icon: 'bookmark', href: href({ seite: 'gemerkt' }) },
  ];

  // Rechte Spalte bzw. Teile nach dem Inhalt: auf der Liveticker-Seite ohne den Ticker selbst
  const showAside = $derived(view !== 'fehlt' && (wide || view === 'titel' || view === 'live'));
  const toast = $derived(toasts.list.at(-1));

  $effect(() => {
    document.title = view === 'artikel' && story ? `${story.title} · ${paperTitle}` : view === 'titel' ? `${paperTitle} · Strukturblick` : `${title} · ${paperTitle}`;
  });
  $effect(() => {
    if (layout !== 'tablet') drawerOpen = false;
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

{#snippet aside()}
  {#if view !== 'live'}<LiveTicker limit={4} />{/if}
  <MostRead />
  <WeatherTile />
{/snippet}

<div data-el="strukturblick/news-frame" class="flex min-h-dvh flex-col bg-sb-panel hyphens-auto [overflow-wrap:break-word]">
  <div class="sticky top-0 z-20">
    {#if phone}
      <PhoneHeader {title} backHref={back}>
        {#snippet action()}
          {#if view === 'artikel' && story}
            <IconButton
              icon="bookmark"
              size="lg"
              variant="quiet"
              label={saved.ids.includes(story.id) ? 'Nicht mehr merken' : 'Merken'}
              pressed={saved.ids.includes(story.id)}
              onclick={() => notify(toggleSaved(story.id) ? 'Meldung gemerkt.' : 'Nicht mehr gemerkt.', 'info')}
            />
          {:else}
            <span class="pr-2 font-sb-mono text-sb-klein whitespace-nowrap text-sb-text-2">{issueDate.date.slice(0, 6)}</span>
          {/if}
        {/snippet}
      </PhoneHeader>
    {:else}
      <Navbar brand={paperTitle} brandIcon="newspaper" brandHref={href()} label="Kopfleiste des Tagesblicks">
        {#snippet actions()}
          <span class="hidden items-center gap-2 text-sb-klein whitespace-nowrap text-sb-text-2 @min-[40rem]/kopf:flex">
            {issueDate.weekday} <span class="font-sb-mono">{issueDate.date}</span>
          </span>
          <Button variant="quiet" icon="tower-broadcast" href={href({ seite: 'live' })}>Live</Button>
          <Button variant="quiet" icon="bookmark" href={href({ seite: 'gemerkt' })} count={saved.ids.length}>Merkliste</Button>
          {#if layout === 'tablet'}
            <IconButton icon="bars" label="Navigation öffnen" pressed={drawerOpen} aria-expanded={drawerOpen} onclick={() => (drawerOpen = !drawerOpen)} />
          {/if}
        {/snippet}
      </Navbar>
    {/if}
    {#if !desktop}<SectionTabs />{/if}
  </div>

  <div class={['grid flex-1', desktop && 'grid-cols-[var(--sb-leiste-breite)_minmax(0,1fr)]']}>
    {#if desktop}
      <div class="min-w-0 bg-sb-leiste">
        <div class="sticky top-(--sb-kopf-hoehe) grid h-[calc(100dvh-var(--sb-kopf-hoehe)-var(--sb-fuss-hoehe))]">
          <Sidebar label="Tagesblick" footer="Ausgabe {issueDate.date}" footerIcon="calendar-day">
            <NewsNav />
          </Sidebar>
        </div>
      </div>
    {/if}

    <main id="inhalt" class="min-w-0">
      {#if breakingOpen && view !== 'fehlt' && (!phone || view === 'titel' || view === 'live')}
        <BreakingBar onclose={() => (breakingOpen = false)} />
      {/if}
      <div class={['grid gap-6 px-4 pt-5 pb-8', !phone && 'px-6', wide && 'grid-cols-[minmax(0,1fr)_var(--sb-inspektor-breite)]']}>
        <div class="@container/inhalt min-w-0">
          {#if view === 'titel'}
            <Front />
          {:else if view === 'artikel' && story}
            {#key story.id}<Article {story} />{/key}
          {:else if view === 'ressort'}
            {#key route.id}<Section name={route.id} />{/key}
          {:else if view === 'ressorts'}
            <Sections />
          {:else if view === 'live'}
            <Live />
          {:else if view === 'gemerkt'}
            <Saved />
          {:else}
            <ErrorPage title="Nicht gefunden" code="404" fill={false}>
              Diese Meldung gibt es nicht oder nicht mehr. Auf der Titelseite steht alles Aktuelle.
              {#snippet actions()}<Button variant="primary" icon="newspaper" href={href()} size={phone ? 'lg' : 'md'}>Zur Titelseite</Button>{/snippet}
            </ErrorPage>
          {/if}
        </div>
        {#if showAside}
          <div class="@container/inhalt min-w-0">
            <aside aria-label="Live, Meistgelesen und Wetter" class={['grid min-w-0 content-start gap-3', !wide && 'items-start @2xl/inhalt:grid-cols-2']}>
              {@render aside()}
            </aside>
          </div>
        {/if}
      </div>
    </main>
  </div>

  <div class="sticky bottom-0 z-20">
    {#if phone}
      <PhoneTabBar items={tabs} value={tab} label="Bereiche des Tagesblicks" />
    {:else}
      <StatusBar
        label="Zustand der Ausgabe"
        services={[{ tone: ticker.running ? 'warn' : 'idle', label: ticker.running ? 'Liveticker läuft' : 'Liveticker angehalten' }]}
        version={issueDate.date}
      >
        <span class="flex shrink-0 items-center gap-2"><Icon name="clock" class="text-sb-text-3" />Stand <span class="font-sb-mono">{ticker.entries[0]?.time}</span></span>
        <span class="flex shrink-0 items-center gap-2"><Icon name="bookmark" class="text-sb-text-3" /><span class="font-sb-mono">{saved.ids.length}</span> gemerkt</span>
      </StatusBar>
    {/if}
  </div>
</div>

{#if layout === 'tablet'}
  <Drawer bind:open={drawerOpen} title={paperTitle} icon="newspaper" side="left">
    <NewsNav onnavigate={() => (drawerOpen = false)} />
  </Drawer>
{/if}

{#if toast}
  {#key toast.id}
    <Toast tone={toast.tone} duration={4000} onclose={() => dismiss(toast.id)}>{toast.text}</Toast>
  {/key}
{/if}
