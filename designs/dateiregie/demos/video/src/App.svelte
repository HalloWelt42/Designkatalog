<script>
  // Mediathek "Leinwand" im Werkzeugstil der Dateiregie: Kopfleiste mit Leuchte der Wiedergabe, Seitenleiste mit
  // Mediathek, Arten und beim Ansehen den Kapiteln als Schrittfolge, Arbeitsfläche mit Tafeln, Aktionsleiste, Karten
  // und Statuszeile, in der die laufende Wiedergabe steht. Tablet: Band oben. Telefon: eigener Kopf und untere Leiste.
  // Ansichten über ?seite= (start mit ?art=, ansehen, weiterschauen, merkliste).
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/dateiregie/registry';
  import { Navbar, Sidebar, PhoneHeader, PhoneTabBar, PhoneMore, StatusBar, Drawer, ToastStack, ErrorPage, Button, Icon, NAVBAR_MARK } from '@designkatalog/dateiregie';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { route, href, navigate, startRouter } from './lib/router.svelte.js';
  import { watchScreen, mode } from './lib/screen.svelte.js';
  import { player, list, runPlayer, positionOf, toasts } from './lib/state.svelte.js';
  import { siteTitle, titleById, durationOf, clock } from './library.js';
  import VideoNav from './parts/VideoNav.svelte';
  import Start from './views/Start.svelte';
  import Watch from './views/Watch.svelte';
  import Collection from './views/Collection.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'video' }))];

  $effect(() => startRouter());
  $effect(() => watchScreen());
  $effect(() => runPlayer());

  const layout = $derived(mode());
  const phone = $derived(layout === 'phone');

  const watching = $derived(route.page === 'ansehen' ? titleById(route.id) : null);
  const view = $derived.by(() => {
    if (route.page === 'start') return 'start';
    if (route.page === 'ansehen') return watching ? 'ansehen' : 'fehlt';
    if (route.page === 'weiterschauen' || route.page === 'merkliste') return route.page;
    return 'fehlt';
  });

  let moreOpen = $state(false);
  const current = $derived(titleById(player.id));

  const status = $derived(
    player.playing
      ? { tone: /** @type {const} */ ('gut'), label: 'Wiedergabe läuft', hint: `${current?.title}: zum Abspieler` }
      : { tone: /** @type {const} */ ('aus'), label: 'Angehalten', hint: `${current?.title}: zum Abspieler` },
  );
  const openPlayer = () => navigate(href({ seite: 'ansehen', id: player.id }));

  const tools = $derived([
    { id: 'start', label: 'Mediathek', icon: 'film', pressed: view === 'start' },
    { id: 'weiterschauen', label: 'Weiterschauen', icon: 'clock-rotate-left', pressed: view === 'weiterschauen' },
    { id: 'merkliste', label: 'Merkliste', icon: 'bookmark', iconVariant: /** @type {const} */ ('regular'), pressed: view === 'merkliste' },
  ]);
  /** @param {string} id */
  const go = (id) => navigate(id === 'start' ? href() : id === 'ansehen' ? href({ seite: 'ansehen', id: player.id }) : href({ seite: id }));

  const tabs = $derived([
    { id: 'start', label: 'Mediathek', icon: 'film' },
    { id: 'weiterschauen', label: 'Weiter', icon: 'clock-rotate-left' },
    { id: 'merkliste', label: 'Merkliste', icon: 'bookmark', iconVariant: /** @type {const} */ ('regular') },
    { id: 'ansehen', label: 'Abspieler', icon: player.playing ? 'pause' : 'play', light: player.playing ? /** @type {const} */ ('gut') : undefined, lightLabel: 'Wiedergabe läuft' },
  ]);

  /** @param {string} id */
  function openMore(id) {
    moreOpen = false;
    if (id === 'wiedergabe') {
      player.playing = !player.playing;
      toasts.push(player.playing ? `${current?.title} läuft.` : 'Wiedergabe angehalten.');
    } else if (id === 'untertitel') {
      player.subtitles = !player.subtitles;
      toasts.push(player.subtitles ? 'Untertitel an.' : 'Untertitel aus.');
    } else go(id);
  }

  const work = $derived(
    player.playing && current
      ? {
          text: `Spielt: ${current.title}, ${clock(positionOf(player.id))} von ${clock(durationOf(current))}`,
          value: Math.round((positionOf(player.id) / durationOf(current)) * 100),
          tone: /** @type {const} */ ('info'),
          cancellable: true,
        }
      : null,
  );
  const path = $derived(view === 'ansehen' && watching ? `leinwand/${watching.kind.toLowerCase()}/${watching.id}` : route.query.art ? `leinwand/${route.query.art.toLowerCase()}` : `leinwand/${view === 'start' ? 'mediathek' : view}`);

  $effect(() => {
    document.title = view === 'ansehen' && watching ? `${watching.title} · ${siteTitle}` : `${siteTitle} · Dateiregie`;
  });
  $effect(() => {
    if (!phone) moreOpen = false;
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

{#snippet mark()}
  <span class={NAVBAR_MARK} aria-hidden="true"><Icon name="film" /></span>
{/snippet}

{#snippet main()}
  {#if view === 'start'}
    <Start {layout} />
  {:else if view === 'ansehen' && watching}
    {#key watching.id}<Watch title={watching} {layout} />{/key}
  {:else if view === 'weiterschauen' || view === 'merkliste'}
    <Collection kind={view} {layout} />
  {:else}
    <ErrorPage title="Titel nicht gefunden" code="404">
      Diesen Titel gibt es in der Mediathek nicht oder nicht mehr.
      {#snippet actions()}<Button variant="primary" icon="film" size={phone ? 'lg' : 'md'} href={href()}>Zur Mediathek</Button>{/snippet}
    </ErrorPage>
  {/if}
{/snippet}

<div data-el="dateiregie/video-frame" class="flex min-h-dvh flex-col bg-dr-hg text-dr-text hyphens-auto">
  {#if phone}
    <PhoneHeader name={siteTitle} {status} onstatus={openPlayer} onmore={() => (moreOpen = true)} {moreOpen} {mark} />
    <main id="inhalt" class="min-w-0 flex-1 px-3 pt-3 pb-6">{@render main()}</main>
    <PhoneTabBar items={tabs} current={view === 'fehlt' ? undefined : view} onselect={go} label="Bereiche der Mediathek" />
  {:else}
    <div class="sticky top-0 z-20">
      <Navbar name={siteTitle} {tools} ontool={go} {status} onstatus={openPlayer} {mark} />
    </div>
    <div class={['grid flex-1', layout === 'desktop' && 'grid-cols-[16.5rem_minmax(0,1fr)]']}>
      {#if layout === 'desktop'}
        <div class="min-w-0 bg-dr-bereich">
          <Sidebar label="Mediathek" class="sticky top-(--dr-h3) h-[calc(100dvh-var(--dr-h3))]">
            <VideoNav watching={view === 'ansehen'} />
          </Sidebar>
        </div>
      {/if}
      <div class="flex min-w-0 flex-col">
        {#if layout === 'tablet'}
          <Sidebar layout="band" label="Mediathek">
            <VideoNav sections={['mediathek', 'arten']} />
          </Sidebar>
        {/if}
        <main id="inhalt" class="min-w-0 flex-1 px-4 pt-3 pb-3">{@render main()}</main>
        <div class="sticky bottom-0 z-10 bg-dr-hg px-4 pb-3">
          <StatusBar {path} version="{list.saved.length} gemerkt" {work} cancelLabel="Anhalten" oncancel={() => (player.playing = false)} />
        </div>
      </div>
    </div>
  {/if}
</div>

{#if phone}
  <Drawer bind:open={moreOpen} title="Mehr" side="bottom">
    <PhoneMore
      items={[
        { id: 'wiedergabe', label: player.playing ? 'Wiedergabe anhalten' : 'Wiedergabe fortsetzen', icon: player.playing ? 'pause' : 'play' },
        { id: 'untertitel', label: player.subtitles ? 'Untertitel aus' : 'Untertitel an', icon: 'closed-captioning' },
        { id: 'weiterschauen', label: 'Weiterschauen', icon: 'clock-rotate-left' },
      ]}
      onselect={openMore}
      status={{ tone: status.tone, label: status.label, text: `${current?.title}, bei ${clock(positionOf(player.id))}.` }}
    />
  </Drawer>
{/if}

<ToastStack {toasts} />
