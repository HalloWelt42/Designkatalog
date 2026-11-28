<script>
  // Sozial (Treffpunkt) im Design Dateiregie: soziales Netzwerk als ruhiges Werkzeug auf warmem Papier.
  // Rechner: Kopfleiste mit Zustand, Suche und Werkzeugen; Seitenleiste mit Konto, Bereichen und Schlagwörtern;
  // Arbeitsfläche mit Statuszeile. Tablet: Seitenleiste als Band oben. Telefon: Kopf mit Mehr, eine Spalte, untere
  // Leiste. Ansichten über ?seite=start|profil|nachrichten|mitteilungen und &id=; Fenster über &fenster=.
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/dateiregie/registry';
  import {
    Navbar,
    NAVBAR_MARK,
    Sidebar,
    SidebarSection,
    NavItem,
    StatusLight,
    StatusBar,
    PhoneHeader,
    PhoneTabBar,
    PhoneMore,
    Drawer,
    Dialog,
    Panel,
    Switch,
    Segmented,
    SearchInput,
    ToastStack,
    Icon,
  } from '@designkatalog/dateiregie';
  import { social, personById } from '@designkatalog/demo-content';
  import { tick } from 'svelte';
  import design from '../../../design.json';
  import own from '../elements.json';

  import Feed from './views/Feed.svelte';
  import Profile from './views/Profile.svelte';
  import Messages from './views/Messages.svelte';
  import Notifications from './views/Notifications.svelte';
  import AccountCard from './parts/AccountCard.svelte';
  import MediaViewer from './parts/MediaViewer.svelte';

  import { route, href, navigate, startRouter } from './lib/router.svelte.js';
  import { viewport, watchViewport } from './lib/viewport.svelte.js';
  import { net, toasts, ME, me, feedPosts, unreadNotifications, unreadMessages, setTrend, cancelPublishing } from './lib/social.svelte.js';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'social' }))];

  $effect(() => startRouter());
  $effect(() => watchViewport());

  const PAGES = ['start', 'profil', 'nachrichten', 'mitteilungen'];
  const page = $derived(PAGES.includes(route.page) ? route.page : 'start');
  const phone = $derived(viewport.tier === 'telefon');
  const profileId = $derived(page === 'profil' && personById(route.id) ? route.id : ME);
  const threadId = $derived(page === 'nachrichten' && net.threads.some((t) => t.id === route.id) ? route.id : '');

  // Fenster lassen sich auch über die Adresse öffnen (&fenster=einstellungen|mehr|bild)
  const initialWindow = new URLSearchParams(location.search).get('fenster');
  let settingsOpen = $state(initialWindow === 'einstellungen');
  let moreOpen = $state(initialWindow === 'mehr');

  // Bildansicht
  let viewerOpen = $state(initialWindow === 'bild');
  let viewerImages = $state(initialWindow === 'bild' ? ['s4-1', 's4-2', 's4-3'] : /** @type {string[]} */ ([]));
  let viewerIndex = $state(initialWindow === 'bild' ? 1 : 0);
  function openMedia(images, index) {
    viewerImages = images;
    viewerIndex = index;
    viewerOpen = true;
  }

  const status = $derived({ tone: /** @type {'gut'} */ ('gut'), label: 'Verbunden', hint: 'Verlauf und Nachrichten sind aktuell. Klick prüft die Verbindung.' });
  function checkConnection() {
    toasts.push('Verbindung steht. Verlauf und Nachrichten sind aktuell.', 'gut');
  }

  const tools = [
    { id: 'schreiben', label: 'Schreiben', icon: 'pen', hint: 'Neuen Beitrag schreiben' },
    { id: 'einstellungen', label: 'Einstellungen', icon: 'sliders', hint: 'Verlauf, Kommentare und Meldungen' },
  ];

  /** @param {string} id */
  async function ontool(id) {
    if (id === 'einstellungen') settingsOpen = true;
    if (id === 'schreiben') {
      if (page !== 'start') await navigate(href('start'));
      await tick();
      const field = document.getElementById('neuer-beitrag');
      field?.scrollIntoView({ block: 'center' });
      field?.focus();
    }
  }

  const areas = $derived([
    { id: 'start', label: 'Verlauf', short: 'Start', icon: 'house', count: feedPosts().length, unread: 0 },
    { id: 'mitteilungen', label: 'Mitteilungen', short: 'Neues', icon: 'bell', count: unreadNotifications() || undefined, unread: unreadNotifications() },
    { id: 'nachrichten', label: 'Nachrichten', short: 'Chat', icon: 'envelope', count: unreadMessages() || undefined, unread: unreadMessages() },
    { id: 'profil', label: 'Profil', short: 'Profil', icon: 'user', count: undefined, unread: 0 },
  ]);

  const orderOptions = [
    { value: 'neu', label: 'Neueste zuerst', icon: 'clock' },
    { value: 'beliebt', label: 'Beliebt zuerst', icon: 'heart' },
  ];

  const statusWork = $derived(net.publishing === null ? null : { text: 'Beitrag wird veröffentlicht', value: net.publishing, cancellable: true });

  /** @param {string} tag */
  function chooseTrend(tag) {
    setTrend(tag);
    if (page !== 'start') navigate(href('start'));
  }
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
    <Feed {phone} search={viewport.tier !== 'rechner'} onopenmedia={openMedia} />
  {:else if page === 'profil'}
    {#key profileId}<Profile id={profileId} {phone} onopenmedia={openMedia} />{/key}
  {:else if page === 'nachrichten'}
    <Messages id={threadId} {phone} />
  {:else}
    <Notifications {phone} />
  {/if}
{/snippet}

{#snippet sidebar(/** @type {'column' | 'band'} */ layout, /** @type {string} */ cls)}
  <Sidebar {layout} label="Konto, Bereiche und Schlagwörter" class={cls}>
    {#if layout === 'column'}
      <SidebarSection label="Konto"><AccountCard withCover={!(page === 'profil' && profileId === ME)} /></SidebarSection>
    {/if}
    <SidebarSection label="Treffpunkt">
      <nav aria-label="Bereiche" class="grid gap-0.5">
        {#each areas as a (a.id)}
          <NavItem label={a.label} icon={a.icon} href={a.id === 'profil' ? href('profil', ME) : href(a.id)} current={page === a.id && (a.id !== 'profil' || profileId === ME)} count={a.count}>
            {#if a.unread}<StatusLight tone="info" label="{a.unread} ungelesen" />{/if}
          </NavItem>
        {/each}
      </nav>
    </SidebarSection>
    <SidebarSection label="Schlagwörter">
      <div role="group" aria-label="Verlauf nach Schlagwort filtern" class="grid gap-0.5">
        {#each social.trends as [tag, count] (tag)}
          <NavItem label={tag.slice(1)} icon="hashtag" {count} current={net.trend === tag ? 'true' : false} aria-pressed={net.trend === tag} onclick={() => chooseTrend(tag)} />
        {/each}
      </div>
    </SidebarSection>
  </Sidebar>
{/snippet}

{#snippet mark()}
  <span class={NAVBAR_MARK} aria-hidden="true"><Icon name="comments" /></span>
{/snippet}

{#if !phone}
  <div class="min-h-dvh bg-dr-hg">
    <div class="sticky top-0 z-10">
      <Navbar name={social.title} {mark} {status} onstatus={checkConnection} {tools} {ontool}>
        {#if viewport.tier === 'rechner'}<SearchInput
          bind:value={net.query}
          label="Beiträge durchsuchen"
          placeholder="Beiträge, Personen, #Schlagwort"
          count={net.query ? feedPosts().length : undefined}
          oninput={() => page !== 'start' && navigate(href('start'))}
          class="w-[min(20rem,30cqw)]"
        />{/if}
      </Navbar>
    </div>
    {#if viewport.tier === 'rechner'}
      <div class="grid grid-cols-[16.5rem_minmax(0,1fr)]">
        {@render sidebar('column', 'sticky top-(--dr-h3) h-[calc(100dvh-var(--dr-h3))]')}
        <main class="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-3 px-4 py-3">
          {@render view()}
          <StatusBar path="treffpunkt/@{me.handle}/{page === 'start' ? 'verlauf' : page}" version="Treffpunkt 0.1.0" work={statusWork} oncancel={cancelPublishing} />
        </main>
      </div>
    {:else}
      {@render sidebar('band', '')}
      <main class="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-3 p-3">
        {@render view()}
        <StatusBar path="treffpunkt/@{me.handle}/{page === 'start' ? 'verlauf' : page}" version="Treffpunkt 0.1.0" work={statusWork} oncancel={cancelPublishing} />
      </main>
    {/if}
  </div>
{:else}
  <div class="flex min-h-dvh flex-col bg-dr-hg">
    <PhoneHeader name={social.title} {mark} status={{ tone: status.tone, label: status.label }} onstatus={checkConnection} onmore={() => (moreOpen = true)} {moreOpen} />
    <main class="grid flex-1 grid-cols-[minmax(0,1fr)] content-start gap-3 p-3 pb-6">
      {@render view()}
    </main>
    <PhoneTabBar
      label="Bereiche"
      current={page}
      onselect={(id) => navigate(id === 'profil' ? href('profil', ME) : href(id))}
      items={areas.map((a) => ({ id: a.id, label: a.short, icon: a.icon, light: a.unread ? 'info' : undefined, lightLabel: `${a.unread} ungelesen` }))}
    />
  </div>
  <Drawer bind:open={moreOpen} title="Mehr" side="bottom">
    <PhoneMore
      items={[
        { id: 'schreiben', label: 'Neuer Beitrag', icon: 'pen' },
        { id: 'einstellungen', label: 'Einstellungen', icon: 'sliders' },
      ]}
      onselect={(id) => {
        moreOpen = false;
        ontool(id);
      }}
      status={{ tone: status.tone, label: status.label, text: 'Verlauf und Nachrichten sind aktuell.' }}
    />
  </Drawer>
{/if}

{#snippet settings()}
  <Panel title="Verlauf" icon="sliders">
    <div class="grid gap-3">
      <div class="grid gap-1">
        <span class="dr-etikett">Reihenfolge</span>
        <Segmented options={orderOptions} bind:value={net.order} label="Reihenfolge im Verlauf" full={phone} />
      </div>
      <Switch bind:checked={net.commentsOpen} help="Gilt für Beiträge, die neu erscheinen.">Kommentare gleich aufgeklappt</Switch>
      <Switch bind:checked={net.replyToasts} help="Kommt in einem Gespräch eine Antwort, erscheint unten eine Meldung.">Antworten als Meldung zeigen</Switch>
    </div>
  </Panel>
{/snippet}

<!-- Telefon: Fenster als Tafel von unten (Vorgabe 5.3), sonst mittig -->
{#if phone}
  <Drawer bind:open={settingsOpen} title="Einstellungen" side="bottom">{@render settings()}</Drawer>
{:else}
  <Dialog bind:open={settingsOpen} title="Einstellungen" size="narrow">{@render settings()}</Dialog>
{/if}

<MediaViewer images={viewerImages} bind:index={viewerIndex} bind:open={viewerOpen} />

<ToastStack {toasts} />
