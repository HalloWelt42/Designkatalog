<script>
  // Spielhalle: Rahmen der Demo. Ab 48rem die Schale (Kopfleiste mit laufender Sitzung, Leiste, Hauptbereich mit Pfad,
  // Inspektor mit Spielerin und Freunden, Fußleiste), darunter die Telefonform mit Kopf, Inhalt und unterer Leiste.
  // Die Ansicht folgt der Adresse (?seite=...&id=...).
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/strukturblick/registry';
  import {
    Shell, Navbar, Sidebar, SidebarSection, SidebarItem, StatusBar, Breadcrumb, PhoneHeader, PhoneTabBar,
    Avatar, Card, Badge, Meter, DescriptionList, Toast, StatusDot,
  } from '@designkatalog/strukturblick';
  import design from '../../../design.json';
  import own from '../elements.json';
  import Start from './views/Start.svelte';
  import Game from './views/Game.svelte';
  import Ranks from './views/Ranks.svelte';
  import Trophies from './views/Trophies.svelte';
  import FriendsView from './views/FriendsView.svelte';
  import More from './views/More.svelte';
  import Library from './parts/Library.svelte';
  import Friends from './parts/Friends.svelte';
  import SessionPill from './parts/SessionPill.svelte';
  import { route, href, navigate, startRouter } from './lib/router.svelte.js';
  import { layout, watchLayout } from './lib/layout.svelte.js';
  import { session, saved, toast, closeToast, startClock } from './lib/store.svelte.js';
  import { games, gameById, achievements, friends, player } from './data.js';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'gaming' }))];

  $effect(() => startRouter());
  $effect(() => watchLayout());
  $effect(() => startClock());

  let inspectorOpen = $state(false);

  // Ansichten: Titel, Bereich der unteren Leiste und Pfad
  const VIEWS = {
    start: { title: 'Übersicht', tab: 'start' },
    bibliothek: { title: 'Bibliothek', tab: 'bibliothek' },
    spiel: { title: 'Spiel', tab: 'bibliothek' },
    ranglisten: { title: 'Ranglisten', tab: 'mehr' },
    erfolge: { title: 'Erfolge', tab: 'erfolge' },
    freunde: { title: 'Freunde', tab: 'mehr' },
    mehr: { title: 'Mehr', tab: 'mehr' },
  };
  const page = $derived(route.page in VIEWS ? route.page : 'start');
  const game = $derived(page === 'spiel' ? gameById(route.id) : null);
  const title = $derived(game ? game.title : VIEWS[page].title);
  const crumbs = $derived([
    { label: 'Spielhalle', href: href() },
    ...(page === 'spiel' ? [{ label: 'Bibliothek', href: href('bibliothek') }] : []),
    ...(page !== 'start' ? [{ label: title }] : []),
  ]);

  // Die Telefonansicht "Mehr" gibt es am Rechner nicht: dort führt sie zur Übersicht
  $effect(() => {
    if (layout.wide && page === 'mehr') navigate(href());
  });

  const online = friends.filter((f) => f.status === 'online').length;
  const done = achievements.filter((a) => a.done).length;
  const recent = games.slice(0, 4);

  const tabs = [
    { value: 'start', label: 'Start', icon: 'house', href: href() },
    { value: 'bibliothek', label: 'Bibliothek', icon: 'table-cells-large', href: href('bibliothek') },
    { value: 'erfolge', label: 'Erfolge', icon: 'trophy', href: href('erfolge') },
    { value: 'mehr', label: 'Mehr', icon: 'ellipsis', href: href('mehr') },
  ];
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
    <Library initial={route.id || 'alle'} />
  {:else if page === 'spiel'}
    <Game id={route.id} />
  {:else if page === 'ranglisten'}
    <Ranks />
  {:else if page === 'erfolge'}
    <Trophies />
  {:else if page === 'freunde'}
    <FriendsView />
  {:else if page === 'mehr'}
    <More />
  {:else}
    <Start />
  {/if}
{/snippet}

{#if layout.wide}
  <Shell class="h-dvh" bind:inspectorOpen inspectorLabel="Spielerin und Freunde">
    {#snippet header()}
      <Navbar brand="Spielhalle" brandIcon="gamepad" brandHref={href()} label="Kopfleiste der Spielhalle">
        {#snippet actions()}
          <SessionPill />
          <span class="flex items-center gap-2" title="Angemeldet als {player.name}">
            <Avatar label={player.person?.name ?? player.name} />
          </span>
        {/snippet}
      </Navbar>
    {/snippet}

    {#snippet sidebar()}
      <Sidebar label="Bereiche der Spielhalle">
        <SidebarSection title="Spielhalle">
          <SidebarItem label="Übersicht" icon="house" href={href()} active={page === 'start'} />
          <SidebarItem label="Bibliothek" icon="table-cells-large" href={href('bibliothek')} active={page === 'bibliothek' && route.id !== 'gemerkt'} count={games.length} countLabel="Spiele" />
          <SidebarItem label="Ranglisten" icon="ranking-star" href={href('ranglisten')} active={page === 'ranglisten'} />
          <SidebarItem label="Erfolge" icon="trophy" href={href('erfolge')} active={page === 'erfolge'} count="{done}/{achievements.length}" countLabel="erreicht" />
          <SidebarItem label="Freunde" icon="user-group" href={href('freunde')} active={page === 'freunde'} count={online} countLabel="online" dot="good" dotLabel="online" />
        </SidebarSection>
        <SidebarSection title="Zuletzt gespielt" class="mt-3">
          {#each recent as g (g.id)}
            <SidebarItem label={g.title} icon={session.gameId === g.id ? 'play' : 'gamepad'} href={href('spiel', g.id)} active={page === 'spiel' && route.id === g.id} count="{g.hours} h" countLabel="Spielzeit" />
          {/each}
        </SidebarSection>
        <SidebarSection title="Sammlung" class="mt-3">
          <SidebarItem label="Gemerkt" icon="bookmark" href={href('bibliothek', 'gemerkt')} active={page === 'bibliothek' && route.id === 'gemerkt'} count={saved.ids.length} countLabel="Spiele" />
        </SidebarSection>
      </Sidebar>
    {/snippet}

    {#snippet main(inspectorToggle)}
      <div class="flex min-h-(--sb-knopf-hoehe) min-w-0 items-center gap-2 px-3 py-2 sb-linie-unten">
        <Breadcrumb items={crumbs} class="min-w-0 flex-1" />
        {@render inspectorToggle()}
      </div>
      <div id="inhalt" class="min-h-0 flex-1 overflow-y-auto p-4">
        {@render view()}
      </div>
    {/snippet}

    {#snippet inspector()}
      <div class="flex flex-col gap-3 pt-3">
        <Card title="Spielerin" icon="user">
          {#snippet aside()}<Badge tone="accent" font="mono">Stufe {player.level}</Badge>{/snippet}
          <div class="flex items-center gap-3">
            <Avatar label={player.person?.name ?? player.name} size="lg" />
            <span class="flex min-w-0 flex-col">
              <span class="truncate font-semibold">{player.person?.name}</span>
              <span class="truncate font-sb-mono text-sb-klein text-sb-text-3">{player.name}</span>
            </span>
          </div>
          <div class="mt-3 mb-1 flex items-center text-sb-marke text-sb-text-3">
            <span>Erfahrung</span><span class="ml-auto font-sb-mono text-sb-text-2">{player.xp} %</span>
          </div>
          <Meter value={player.xp} size="md" label="Erfahrung bis Stufe {player.level + 1}" />
          <DescriptionList
            class="mt-3"
            items={[
              { term: 'Spielzeit', value: `${player.hours.toLocaleString('de-DE')} h`, mono: true },
              { term: 'Spiele', value: games.length, mono: true },
              { term: 'Erfolge', value: `${done} von ${achievements.length}`, mono: true },
            ]}
          />
        </Card>
        <Card title="Freunde online" icon="user-group">
          {#snippet aside()}<span class="flex items-center gap-1.5 font-sb-mono text-sb-klein"><StatusDot tone="good" />{online}</span>{/snippet}
          <Friends />
        </Card>
      </div>
    {/snippet}

    {#snippet footer()}
      <StatusBar label="Zustand der Spielhalle" services={[{ tone: 'good', label: 'Verbunden' }]} version="Stufe {player.level}">
        <span class="flex shrink-0 items-center gap-2"><StatusDot tone="good" /> {online} Freunde online</span>
        {#if session.gameId}
          <span class="flex shrink-0 items-center gap-2"><StatusDot tone="warn" /> Sitzung läuft</span>
        {/if}
      </StatusBar>
    {/snippet}
  </Shell>
{:else}
  <div class="flex min-h-dvh min-w-0 flex-col bg-sb-panel">
    <PhoneHeader
      {title}
      class="sticky top-0"
      backHref={page === 'spiel' ? href('bibliothek') : ['ranglisten', 'freunde'].includes(page) ? href('mehr') : undefined}
      backLabel={page === 'spiel' ? 'Zur Bibliothek' : 'Zu Mehr'}
    >
      {#snippet action()}
        {#if page === 'start'}
          <Avatar label={player.person?.name ?? player.name} />
        {/if}
      {/snippet}
    </PhoneHeader>
    <main class="min-w-0 flex-1 p-3">
      {@render view()}
    </main>
    <div class="sticky bottom-0 z-2">
      <SessionPill variant="strip" />
      <PhoneTabBar items={tabs} value={VIEWS[page].tab} label="Bereiche der Spielhalle" />
    </div>
  </div>
{/if}

{#if toast.text}
  {#key toast.text}
    <Toast tone={toast.tone} duration={5000} onclose={closeToast} action={toast.undo ? 'Rückgängig' : undefined} onaction={() => (toast.undo?.(), closeToast())}>
      {toast.text}
    </Toast>
  {/key}
{/if}
