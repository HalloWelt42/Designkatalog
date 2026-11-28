<script>
  // Sozial (Treffpunkt) im Design Strukturblick: soziales Netzwerk als Werkzeug-Oberfläche.
  // Tablet und Rechner: Schale mit Kopf (Suche, Schreiben), Leiste (Bereiche, Trends), Hauptbereich, Inspektor
  // (Konto, Trends, Vorschläge; am Tablet als Tafel) und Fußleiste. Telefon: Kopf, eine Spalte, Reiter unten,
  // Schreiben im Blatt von unten. Ansichten über ?seite=start|profil|nachrichten|mitteilungen und &id=.
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/strukturblick/registry';
  import {
    Shell,
    Navbar,
    Sidebar,
    SidebarSection,
    SidebarItem,
    StatusBar,
    PhoneHeader,
    PhoneTabBar,
    PhoneSheet,
    SearchInput,
    Button,
    IconButton,
    Dialog,
    Toast,
    Segmented,
    Icon,
  } from '@designkatalog/strukturblick';
  import { social, personById } from '@designkatalog/demo-content';
  import design from '../../../design.json';
  import own from '../elements.json';

  import Feed from './views/Feed.svelte';
  import Profile from './views/Profile.svelte';
  import Messages from './views/Messages.svelte';
  import Notifications from './views/Notifications.svelte';
  import Inspector from './views/Inspector.svelte';
  import Composer from './parts/Composer.svelte';
  import MediaViewer from './parts/MediaViewer.svelte';

  import { route, href, navigate, startRouter } from './lib/router.svelte.js';
  import { viewport, watchViewport } from './lib/viewport.svelte.js';
  import { net, ME, unreadMessages, unreadNotifications, feedPosts, setTrend } from './lib/social.svelte.js';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'social' }))];

  $effect(() => startRouter());
  $effect(() => watchViewport());

  const PAGES = ['start', 'profil', 'nachrichten', 'mitteilungen'];
  const page = $derived(PAGES.includes(route.page) ? route.page : 'start');
  const profileId = $derived(page === 'profil' ? (personById(route.id) ? route.id : ME) : ME);
  const threadId = $derived(page === 'nachrichten' && net.threads.some((t) => t.id === route.id) ? route.id : '');

  const titles = { start: 'Verlauf', profil: 'Profil', nachrichten: 'Nachrichten', mitteilungen: 'Mitteilungen' };
  const title = $derived(
    page === 'profil' && profileId !== ME
      ? personById(profileId).name
      : page === 'nachrichten' && threadId
        ? personById(net.threads.find((t) => t.id === threadId).with).name
        : titles[page],
  );

  // Bildansicht
  let viewerOpen = $state(false);
  let viewerImages = $state(/** @type {string[]} */ ([]));
  let viewerIndex = $state(0);
  function openMedia(images, index) {
    viewerImages = images;
    viewerIndex = index;
    viewerOpen = true;
  }

  // Telefon: Suche aufklappen, Schreiben im Blatt
  let phoneSearch = $state(false);
  let inspectorOpen = $state(false);

  const feedOptions = [
    { value: 'alle', label: 'Alle', icon: 'globe' },
    { value: 'folge', label: 'Folge ich', icon: 'user-check' },
  ];

  const tabs = $derived([
    { value: 'start', label: 'Verlauf', icon: 'house', href: href('start') },
    { value: 'mitteilungen', label: 'Mitteilungen', icon: 'bell', href: href('mitteilungen') },
    { value: 'nachrichten', label: 'Nachrichten', icon: 'envelope', href: href('nachrichten') },
    { value: 'profil', label: 'Profil', icon: 'user', href: href('profil', ME) },
  ]);

  /** Suche im Kopf zeigt immer den Verlauf */
  function onsearch() {
    if (page !== 'start') navigate(href('start'));
  }

  const conversationOpen = $derived(page === 'nachrichten' && !!threadId);

  // Nachrichten nebeneinander, sobald das Feld mindestens 36rem breit ist (Containerbreite, nicht Fenster)
  let messagesWidth = $state(0);
  const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const split = $derived(messagesWidth === 0 || messagesWidth >= 36 * rem());
</script>

<DemoKit
  title="{design.name} · Sozial"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/social/"
  darkClass={design.darkClass}
  {elements}
/>

{#snippet view()}
  {#if page === 'start'}
    <Feed onopenmedia={openMedia} />
  {:else if page === 'profil'}
    {#key profileId}<Profile id={profileId} onopenmedia={openMedia} />{/key}
  {:else if page === 'mitteilungen'}
    <Notifications />
  {/if}
{/snippet}

{#if viewport.wide}
  <Shell class="h-dvh" bind:inspectorOpen inspectorLabel="Konto und Trends">
    {#snippet header()}
      <Navbar brand={social.title} brandIcon="comments" brandHref={href('start')}>
        {#snippet actions()}
          <SearchInput bind:value={net.query} label="Beiträge durchsuchen" placeholder="Beiträge, Personen, #Schlagwort" class="w-[min(22rem,40cqw)]" oninput={onsearch} />
          <Button variant="primary" icon="pen" onclick={() => (net.composeOpen = true)}>Beitrag</Button>
        {/snippet}
      </Navbar>
    {/snippet}

    {#snippet sidebar()}
      <Sidebar label="Bereiche und Trends" footer="Angemeldet als @{personById(ME).handle}" footerIcon="circle-user">
        <SidebarSection title="Treffpunkt">
          <SidebarItem label="Verlauf" icon="house" href={href('start')} active={page === 'start'} count={net.posts.length} countLabel="Beiträge" />
          <SidebarItem label="Mitteilungen" icon="bell" href={href('mitteilungen')} active={page === 'mitteilungen'} count={unreadNotifications() || undefined} countLabel="ungelesen" dot={unreadNotifications() ? 'good' : undefined} dotLabel="neue Mitteilungen" />
          <SidebarItem label="Nachrichten" icon="envelope" href={href('nachrichten')} active={page === 'nachrichten'} count={unreadMessages() || undefined} countLabel="ungelesen" />
          <SidebarItem label="Profil" icon="user" href={href('profil', ME)} active={page === 'profil' && profileId === ME} />
        </SidebarSection>
        <SidebarSection title="Trends" class="@max-[8rem]/leiste:hidden">
          {#each social.trends as [tag, count] (tag)}
            <SidebarItem
              label={tag}
              icon="hashtag"
              active={net.trend === tag}
              count={count}
              countLabel="Beiträge"
              onclick={() => {
                setTrend(tag);
                if (page !== 'start') navigate(href('start'));
              }}
            />
          {/each}
        </SidebarSection>
      </Sidebar>
    {/snippet}

    {#snippet main(inspectorToggle)}
      <div class="flex min-h-(--sb-kopf-hoehe) flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2 sb-linie-unten">
        {#if conversationOpen}
          {#if !split}<IconButton icon="chevron-left" label="Alle Gespräche" variant="quiet" href={href('nachrichten')} />{/if}
        {/if}
        <h1 class="m-0 min-w-0 flex-1 truncate text-sb-titel font-semibold">{title}</h1>
        {#if page === 'start'}
          <Segmented options={feedOptions} bind:value={net.feed} label="Verlauf zeigen" />
        {/if}
        {@render inspectorToggle()}
      </div>
      {#if page === 'nachrichten'}
        <div bind:clientWidth={messagesWidth} class={['flex min-h-0 flex-1 flex-col', !split && 'bg-sb-seite p-3']}>
          <Messages id={threadId} {split} />
        </div>
      {:else}
        <div data-rollfeld class="min-h-0 flex-1 overflow-y-auto bg-sb-seite p-3 @min-[40rem]/schale:p-4">
          <div class="mx-auto w-full max-w-[44rem]">{@render view()}</div>
        </div>
      {/if}
    {/snippet}

    {#snippet inspector()}
      <Inspector />
    {/snippet}

    {#snippet footer()}
      <StatusBar storage={{ tone: 'good', label: 'Verbunden' }} services={[{ tone: 'good', label: 'Mitteilungen live' }]} version="Treffpunkt 0.1.0">
        <span class="flex shrink-0 items-center gap-2"><Icon name="layer-group" class="text-sb-text-3" /> {feedPosts().length} Beiträge im Verlauf</span>
        <span class="flex shrink-0 items-center gap-2"><Icon name="envelope" class="text-sb-text-3" /> {unreadMessages()} ungelesen</span>
      </StatusBar>
    {/snippet}
  </Shell>

  <Dialog bind:open={net.composeOpen} title="Neuer Beitrag" subtitle="Erscheint oben in deinem Verlauf" icon="pen">
    <Composer onsent={() => (net.composeOpen = false)} />
  </Dialog>
{:else}
  <div class={['flex flex-col bg-sb-seite', conversationOpen ? 'h-dvh' : 'min-h-dvh']}>
    <div class="sticky top-0 z-10">
      <PhoneHeader
        {title}
        onback={conversationOpen ? () => navigate(href('nachrichten')) : page === 'profil' && profileId !== ME ? () => (history.length > 1 ? history.back() : navigate(href('start'))) : undefined}
        backLabel={conversationOpen ? 'Alle Gespräche' : 'Zurück'}
      >
        {#snippet action()}
          {#if page === 'start'}
            <IconButton icon="magnifying-glass" label="Suche" variant="quiet" size="lg" pressed={phoneSearch} onclick={() => (phoneSearch = !phoneSearch)} />
            <IconButton icon="pen" label="Neuer Beitrag" variant="primary" size="lg" onclick={() => (net.composeOpen = true)} />
          {/if}
        {/snippet}
      </PhoneHeader>
      {#if page === 'start' && phoneSearch}
        <div class="bg-sb-leiste p-2 sb-linie-unten">
          <SearchInput bind:value={net.query} size="lg" label="Beiträge durchsuchen" placeholder="Beiträge, Personen, #Schlagwort" />
        </div>
      {/if}
      {#if page === 'start'}
        <div class="bg-sb-leiste px-2 pb-2">
          <Segmented options={feedOptions} bind:value={net.feed} label="Verlauf zeigen" size="lg" full />
        </div>
      {/if}
    </div>

    {#if page === 'nachrichten'}
      <main class={['flex flex-col', conversationOpen ? 'min-h-0 flex-1 bg-sb-panel' : 'flex-1 p-3']}>
        <Messages id={threadId} split={false} />
      </main>
    {:else}
      <main class="flex-1 p-3 pb-6"><div class="mx-auto w-full max-w-[44rem]">{@render view()}</div></main>
    {/if}

    <div class="sticky bottom-0 z-10">
      <PhoneTabBar items={tabs} value={page} label="Bereiche" />
    </div>

    {#if net.composeOpen}
      <div class="fixed inset-0 z-30">
        <PhoneSheet open={net.composeOpen} title="Neuer Beitrag" onclose={() => (net.composeOpen = false)}>
          <Composer compact onsent={() => (net.composeOpen = false)} />
          {#snippet actions()}
            <Button size="lg" onclick={() => (net.composeOpen = false)}>Abbrechen</Button>
          {/snippet}
        </PhoneSheet>
      </div>
    {/if}
  </div>
{/if}

<MediaViewer images={viewerImages} bind:index={viewerIndex} bind:open={viewerOpen} />

{#if net.toast}
  {#key net.toast.id}
    <Toast
      tone="success"
      duration={4000}
      action={net.toast.undo ? 'Rückgängig' : undefined}
      onaction={() => {
        net.toast?.undo?.();
        net.toast = null;
      }}
      onclose={() => (net.toast = null)}
    >
      {net.toast.text}
    </Toast>
  {/key}
{/if}
