<script>
  // Spiele-Demo "Spielhalle" im Werkzeug-Stil von Dateiregie. Gerüst nach layout.mode (lib/layout.svelte.js):
  //   Telefon: Telefonkopf mit Leuchte der Sitzung und Mehr, einspaltig, Sitzungsband über der unteren Leiste.
  //   Tablet:  Kopfleiste mit Zustand der Sitzung, Seitenleiste mit Einträgen und der Schrittfolge der Sitzung
  //            (Spiel wählen, Spielen, Auswerten), Spielerin und Freunde als Fenster.
  //   Rechner: dazu rechts die Spalte mit Spielerin und Freunden (über die Kopfleiste ein- und ausblendbar).
  // Die Ansicht folgt der Adresse (?seite=...&id=...).
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/dateiregie/registry';
  import {
    Dialog,
    Drawer,
    Icon,
    Navbar,
    NAVBAR_MARK,
    NavItem,
    Panel,
    PhoneHeader,
    PhoneMore,
    PhoneTabBar,
    Sidebar,
    SidebarSection,
    StatusLight,
    Stepper,
    ToastStack,
  } from '@designkatalog/dateiregie';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { achievements, appName, formatClock, friends, gameById, games } from './data.js';
  import { layout, watchLayout } from './lib/layout.svelte.js';
  import { hrefFor, navigate, route, watchRoute } from './lib/router.svelte.js';
  import { choice, last, saved, session, startClock, toasts } from './lib/store.svelte.js';
  import Friends from './parts/Friends.svelte';
  import PlayerCard from './parts/PlayerCard.svelte';
  import SessionStrip from './parts/SessionStrip.svelte';
  import FriendsView from './views/FriendsView.svelte';
  import Game from './views/Game.svelte';
  import Library from './views/Library.svelte';
  import Ranks from './views/Ranks.svelte';
  import Session from './views/Session.svelte';
  import Start from './views/Start.svelte';
  import Trophies from './views/Trophies.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'gaming' }))];

  /** Ansichten: Titel und Bereich der unteren Leiste */
  const VIEWS = {
    start: { title: 'Übersicht', tab: 'start' },
    bibliothek: { title: 'Bibliothek', tab: 'bibliothek' },
    spiel: { title: 'Spiel', tab: 'bibliothek' },
    erfolge: { title: 'Erfolge', tab: 'erfolge' },
    ranglisten: { title: 'Ranglisten', tab: 'ranglisten' },
    freunde: { title: 'Freunde', tab: '' },
    sitzung: { title: 'Auswertung', tab: '' },
  };
  const TABS = [
    { id: 'start', label: 'Start', icon: 'house' },
    { id: 'bibliothek', label: 'Spiele', icon: 'table-cells-large' },
    { id: 'erfolge', label: 'Erfolge', icon: 'trophy' },
    { id: 'ranglisten', label: 'Ränge', icon: 'ranking-star' },
  ];

  let column = $state(true);
  let panelWindow = $state(false);
  let more = $state(false);
  let bottomHeight = $state(0);

  const page = $derived(route.seite in VIEWS ? /** @type {keyof typeof VIEWS} */ (route.seite) : 'start');
  const phone = $derived(layout.mode === 'phone');
  const running = $derived(gameById(session.gameId));
  const chosen = $derived(gameById(choice.gameId));
  const online = friends.filter((f) => f.status === 'online').length;
  const done = achievements.filter((a) => a.done).length;

  const status = $derived(
    running
      ? { tone: /** @type {const} */ ('gut'), label: `Sitzung ${formatClock(session.seconds)}`, hint: `${running.title} läuft` }
      : { tone: /** @type {const} */ ('aus'), label: 'Keine Sitzung', hint: 'Kein Spiel läuft' },
  );

  // Schrittfolge der Sitzung: wählen, spielen, auswerten; nur erreichte Schritte sind wählbar
  const steps = $derived([
    { id: 'waehlen', label: 'Spiel wählen', state: chosen ? chosen.title : 'aus der Bibliothek', light: /** @type {const} */ (chosen ? 'gut' : 'aus') },
    {
      id: 'spielen',
      label: 'Spielen',
      state: running ? `läuft seit ${formatClock(session.seconds)}` : 'noch nicht gestartet',
      light: /** @type {const} */ (running ? 'gut' : 'aus'),
      disabled: !running && !chosen,
    },
    { id: 'auswerten', label: 'Auswerten', state: last.value ? 'Ergebnis bereit' : 'nach der Sitzung', light: /** @type {const} */ (last.value ? 'info' : 'aus'), disabled: !last.value },
  ]);
  const step = $derived(page === 'bibliothek' ? 'waehlen' : page === 'spiel' ? 'spielen' : page === 'sitzung' ? 'auswerten' : '');

  $effect(() => watchRoute());
  $effect(() => watchLayout());
  $effect(() => startClock());

  $effect(() => {
    if (layout.mode !== 'phone') more = false;
    if (layout.mode !== 'tablet') panelWindow = false;
  });

  /** @param {string} id */
  function chooseStep(id) {
    if (id === 'waehlen') navigate('bibliothek');
    else if (id === 'spielen') navigate('spiel', session.gameId || choice.gameId);
    else navigate('sitzung');
  }

  /** @param {string} id */
  function tool(id) {
    if (id === 'panel') {
      if (layout.mode === 'desktop') column = !column;
      else panelWindow = !panelWindow;
    } else navigate(id);
  }

  function onstatus() {
    if (running) navigate('spiel', running.id);
    else navigate('bibliothek');
  }

  /** @param {string} id */
  function fromMore(id) {
    more = false;
    navigate(id);
  }
</script>

<DemoKit
  title="{design.name} · Spiele"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/gaming/"
  darkClass={design.darkClass}
  {elements}
/>

{#snippet view()}
  {#if page === 'bibliothek'}
    <Library id={route.id} />
  {:else if page === 'spiel'}
    <Game id={route.id} />
  {:else if page === 'ranglisten'}
    <Ranks />
  {:else if page === 'erfolge'}
    <Trophies />
  {:else if page === 'freunde'}
    <FriendsView />
  {:else if page === 'sitzung'}
    <Session />
  {:else}
    <Start />
  {/if}
{/snippet}

{#snippet mark()}
  <span class={NAVBAR_MARK} aria-hidden="true"><Icon name="gamepad" /></span>
{/snippet}

{#snippet side()}
  <PlayerCard />
  <Panel title="Freunde" icon="user-group">
    {#snippet head()}<StatusLight tone="gut"><span class="dr-zahl text-dr-marke">{online} online</span></StatusLight>{/snippet}
    <Friends onlyOnline />
  </Panel>
{/snippet}

{#if phone}
  <div class="min-h-dvh min-w-0 bg-dr-hg" style:--unten="{bottomHeight}px">
    <PhoneHeader name={appName} {status} {onstatus} onmore={() => (more = true)} moreOpen={more}>
      {#snippet mark()}
        <span class="grid size-8 flex-none place-items-center rounded-dr-r2 bg-dr-akzent text-dr-auf-akzent" aria-hidden="true"><Icon name="gamepad" /></span>
      {/snippet}
    </PhoneHeader>
    <main class="min-w-0 px-3 pt-3 pb-[calc(var(--unten)+1rem)]">
      {@render view()}
    </main>
    <div bind:clientHeight={bottomHeight} class="fixed inset-x-0 bottom-0 z-20">
      <SessionStrip />
      <PhoneTabBar label="Bereiche der Spielhalle" current={VIEWS[page].tab} items={TABS} onselect={(id) => navigate(id)} />
    </div>
    <Drawer bind:open={more} side="bottom" title="Mehr">
      <PhoneMore
        items={[
          { id: 'freunde', label: `Freunde (${online} online)`, icon: 'user-group' },
          { id: 'sitzung', label: 'Auswertung', icon: 'flag-checkered', disabled: !last.value, reason: 'Erst nach einer beendeten Sitzung.' },
          { id: 'bibliothek', label: `Gemerkt (${saved.ids.length})`, icon: 'bookmark' },
        ]}
        onselect={(id) => (id === 'bibliothek' ? ((more = false), navigate('bibliothek', 'gemerkt')) : fromMore(id))}
        status={{ tone: status.tone, label: status.label, text: running ? `${running.title} läuft.` : 'Starte ein Spiel aus der Bibliothek.' }}
      />
    </Drawer>
  </div>
{:else}
  <div class="min-h-dvh min-w-0 bg-dr-hg">
    <Navbar
      name={appName}
      {mark}
      status={{ ...status }}
      {onstatus}
      tools={[
        { id: 'freunde', label: 'Freunde', icon: 'user-group', pressed: page === 'freunde' },
        { id: 'sitzung', label: 'Auswertung', icon: 'flag-checkered', pressed: page === 'sitzung', disabled: !last.value, reason: 'Erst nach einer beendeten Sitzung.' },
        { id: 'panel', label: 'Spielerin', icon: 'user', pressed: layout.mode === 'desktop' ? column : panelWindow },
      ]}
      ontool={tool}
      class="sticky top-0 z-10"
    />
    <div class={['grid min-w-0', layout.mode === 'desktop' && column ? 'grid-cols-[16.5rem_minmax(0,1fr)_20rem]' : 'grid-cols-[16.5rem_minmax(0,1fr)]']}>
      <Sidebar label="Bereiche der Spielhalle" class="sticky top-11 h-[calc(100dvh-2.75rem)]">
        <SidebarSection label="Spielhalle">
          <NavItem label="Übersicht" icon="house" href={hrefFor()} current={page === 'start'} />
          <NavItem label="Bibliothek" icon="table-cells-large" href={hrefFor('bibliothek')} current={page === 'bibliothek' && route.id !== 'gemerkt'} count={games.length} />
          <NavItem label="Erfolge" icon="trophy" href={hrefFor('erfolge')} current={page === 'erfolge'} count="{done}/{achievements.length}" />
          <NavItem label="Ranglisten" icon="ranking-star" href={hrefFor('ranglisten')} current={page === 'ranglisten'} />
          <NavItem label="Freunde" icon="user-group" href={hrefFor('freunde')} current={page === 'freunde'} count={online} />
          <NavItem label="Gemerkt" icon="bookmark" href={hrefFor('bibliothek', 'gemerkt')} current={page === 'bibliothek' && route.id === 'gemerkt'} count={saved.ids.length} />
        </SidebarSection>
        <SidebarSection label="Sitzung">
          {#key step}
            <Stepper {steps} current={step} label="Ablauf der Sitzung" onselect={chooseStep} />
          {/key}
        </SidebarSection>
        <SidebarSection label="Zuletzt gespielt">
          {#each games.slice(0, 4) as g (g.id)}
            <NavItem label={g.title} icon={session.gameId === g.id ? 'play' : 'gamepad'} href={hrefFor('spiel', g.id)} current={page === 'spiel' && route.id === g.id} count="{g.hours} h" />
          {/each}
        </SidebarSection>
      </Sidebar>
      <main class="min-w-0 px-4 pt-4 pb-6">
        {@render view()}
      </main>
      {#if layout.mode === 'desktop' && column}
        <aside aria-label="Spielerin und Freunde" class="sticky top-11 grid h-[calc(100dvh-2.75rem)] min-w-0 content-start gap-3 overflow-y-auto border-l border-dr-rand bg-dr-bereich p-3">
          {@render side()}
        </aside>
      {/if}
    </div>
    <Dialog bind:open={panelWindow} title="Spielerin und Freunde" size="narrow">
      {@render side()}
    </Dialog>
  </div>
{/if}

<ToastStack {toasts} offset="calc({phone ? bottomHeight : 0}px + 0.75rem)" />
