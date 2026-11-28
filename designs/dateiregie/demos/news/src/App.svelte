<script>
  // Nachrichten "Tagesblick" im Werkzeugstil der Dateiregie: Kopfleiste mit Leuchte des Livetickers, Seitenleiste
  // mit Ausgabe, Ressorts und Lesestand, Arbeitsfläche mit Tafeln, Aktionsleiste, Liste und Statuszeile, in der die
  // Uhr des Tickers läuft. Tablet: Seitenleiste als Band oben. Telefon: eigener Kopf und untere Leiste.
  // Ansichten über ?seite= (start, ressort, ressorts, artikel, live, gemerkt).
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/dateiregie/registry';
  import { Navbar, Sidebar, PhoneHeader, PhoneTabBar, PhoneMore, StatusBar, Drawer, ToastStack, ErrorPage, Button, Icon, NAVBAR_MARK } from '@designkatalog/dateiregie';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { route, href, navigate, startRouter } from './lib/router.svelte.js';
  import { watchScreen, mode } from './lib/screen.svelte.js';
  import { reading, live, unseen, hasMore, runLive, toasts, markAllRead } from './lib/state.svelte.js';
  import { paperTitle, storyById, isSection } from './stories.js';
  import NewsNav from './parts/NewsNav.svelte';
  import Front from './views/Front.svelte';
  import Section from './views/Section.svelte';
  import Sections from './views/Sections.svelte';
  import Article from './views/Article.svelte';
  import Live from './views/Live.svelte';
  import Saved from './views/Saved.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'news' }))];

  $effect(() => startRouter());
  $effect(() => watchScreen());
  $effect(() => runLive());

  const layout = $derived(mode());
  const phone = $derived(layout === 'phone');

  const story = $derived(route.page === 'artikel' ? storyById(route.id) : null);
  const view = $derived.by(() => {
    if (route.page === 'start') return 'start';
    if (route.page === 'ressort') return isSection(route.id) ? 'ressort' : 'fehlt';
    if (route.page === 'ressorts') return 'ressorts';
    if (route.page === 'artikel') return story ? 'artikel' : 'fehlt';
    if (route.page === 'live') return 'live';
    if (route.page === 'gemerkt') return 'gemerkt';
    return 'fehlt';
  });

  let moreOpen = $state(false);

  const fresh = $derived(unseen());
  const status = $derived(
    live.auto && hasMore()
      ? { tone: /** @type {const} */ (fresh ? 'warn' : 'info'), label: fresh ? `Live: ${fresh} neu` : 'Live läuft', hint: 'Liveticker öffnen' }
      : { tone: /** @type {const} */ ('aus'), label: hasMore() ? 'Live angehalten' : 'Live beendet', hint: 'Liveticker öffnen' },
  );

  const tools = $derived([
    { id: 'start', label: 'Titelseite', icon: 'newspaper', pressed: view === 'start' },
    { id: 'ressorts', label: 'Ressorts', icon: 'layer-group', pressed: view === 'ressorts' || view === 'ressort' },
    { id: 'gemerkt', label: 'Gemerkt', icon: 'bookmark', iconVariant: /** @type {const} */ ('regular'), pressed: view === 'gemerkt' },
  ]);
  /** @param {string} id */
  const openTool = (id) => navigate(id === 'start' ? href() : href({ seite: id }));

  const tab = $derived(view === 'ressort' || view === 'ressorts' ? 'ressorts' : view === 'live' ? 'live' : view === 'gemerkt' ? 'gemerkt' : 'start');
  const tabs = $derived([
    { id: 'start', label: 'Titelseite', icon: 'newspaper' },
    { id: 'ressorts', label: 'Ressorts', icon: 'layer-group' },
    { id: 'live', label: 'Live', icon: 'tower-broadcast', light: fresh ? /** @type {const} */ ('warn') : undefined, lightLabel: `${fresh} neue Einträge` },
    { id: 'gemerkt', label: 'Gemerkt', icon: 'bookmark', iconVariant: /** @type {const} */ ('regular') },
  ]);

  /** @param {string} id */
  function openMore(id) {
    moreOpen = false;
    if (id === 'gelesen') {
      markAllRead();
      toasts.push('Alle Meldungen von heute stehen auf gelesen.', 'gut');
    } else if (id === 'ticker') {
      live.auto = !live.auto;
      toasts.push(live.auto ? 'Liveticker läuft wieder.' : 'Liveticker angehalten.');
    } else navigate(href({ seite: id }));
  }

  const work = $derived(
    live.auto && hasMore()
      ? { text: `Liveticker: nächster Eintrag in ${live.left} s`, value: Math.round(((12 - live.left) / 12) * 100), tone: /** @type {const} */ ('info'), cancellable: true }
      : null,
  );
  const path = $derived(view === 'artikel' && story ? `tagesblick/${story.section.toLowerCase()}/${story.id}` : view === 'ressort' ? `tagesblick/${route.id.toLowerCase()}` : `tagesblick/${view === 'start' ? 'titelseite' : view}`);

  $effect(() => {
    document.title = view === 'artikel' && story ? `${story.title} · ${paperTitle}` : `${paperTitle} · Dateiregie`;
  });
  $effect(() => {
    if (!phone) moreOpen = false;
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

{#snippet mark()}
  <span class={NAVBAR_MARK} aria-hidden="true"><Icon name="newspaper" /></span>
{/snippet}

{#snippet main()}
  {#if view === 'start'}
    <Front {layout} />
  {:else if view === 'ressort'}
    {#key route.id}<Section name={route.id} {layout} />{/key}
  {:else if view === 'ressorts'}
    <Sections {layout} />
  {:else if view === 'artikel' && story}
    {#key story.id}<Article {story} {layout} />{/key}
  {:else if view === 'live'}
    <Live {layout} />
  {:else if view === 'gemerkt'}
    <Saved {layout} />
  {:else}
    <ErrorPage title="Seite nicht gefunden" code="404">
      Diese Meldung oder dieses Ressort gibt es nicht oder nicht mehr. Die Titelseite zeigt alles von heute.
      {#snippet actions()}<Button variant="primary" icon="newspaper" size={phone ? 'lg' : 'md'} href={href()}>Zur Titelseite</Button>{/snippet}
    </ErrorPage>
  {/if}
{/snippet}

<div data-el="dateiregie/news-frame" class="flex min-h-dvh flex-col bg-dr-hg text-dr-text hyphens-auto">
  {#if phone}
    <PhoneHeader name={paperTitle} {status} onstatus={() => navigate(href({ seite: 'live' }))} onmore={() => (moreOpen = true)} {moreOpen} {mark} />
    <main id="inhalt" class="min-w-0 flex-1 px-3 pt-3 pb-6">{@render main()}</main>
    <PhoneTabBar items={tabs} current={tab} onselect={(id) => navigate(id === 'start' ? href() : href({ seite: id }))} label="Bereiche der Zeitung" />
  {:else}
    <div class="sticky top-0 z-20">
      <Navbar name={paperTitle} {tools} ontool={openTool} {status} onstatus={() => navigate(href({ seite: 'live' }))} {mark} />
    </div>
    <div class={['grid flex-1', layout === 'desktop' && 'grid-cols-[16.5rem_minmax(0,1fr)]']}>
      {#if layout === 'desktop'}
        <div class="min-w-0 bg-dr-bereich">
          <Sidebar label="Ausgabe und Ressorts" class="sticky top-(--dr-h3) h-[calc(100dvh-var(--dr-h3))]">
            <NewsNav />
          </Sidebar>
        </div>
      {/if}
      <div class="flex min-w-0 flex-col">
        {#if layout === 'tablet'}
          <Sidebar layout="band" label="Ausgabe und Lesestand">
            <NewsNav sections={['ausgabe', 'lesestand']} />
          </Sidebar>
        {/if}
        <main id="inhalt" class="min-w-0 flex-1 px-4 pt-3 pb-3">{@render main()}</main>
        <div class="sticky bottom-0 z-10 bg-dr-hg px-4 pb-3">
          <StatusBar {path} version="Ausgabe 28.11.2026" {work} cancelLabel="Anhalten" oncancel={() => (live.auto = false)} />
        </div>
      </div>
    </div>
  {/if}
</div>

{#if phone}
  <Drawer bind:open={moreOpen} title="Mehr" side="bottom">
    <PhoneMore
      items={[
        { id: 'gelesen', label: 'Alle als gelesen markieren', icon: 'check-double' },
        { id: 'ticker', label: live.auto ? 'Liveticker anhalten' : 'Liveticker fortsetzen', icon: live.auto ? 'pause' : 'play', disabled: !hasMore(), reason: 'Der Ticker hat keine weiteren Einträge.' },
        { id: 'ressorts', label: 'Alle Ressorts', icon: 'layer-group' },
      ]}
      onselect={openMore}
      status={{ tone: status.tone, label: status.label, text: `${reading.read.length} Meldungen gelesen, ${reading.saved.length} gemerkt.` }}
    />
  </Drawer>
{/if}

<ToastStack {toasts} />
