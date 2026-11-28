<script>
  // Spielhalle: Rahmen der Demo. Kopfleiste (ab lg mit Pillen, Suche, laufender Sitzung und Avatar),
  // Ansicht nach Adresse (Start oder Spiel), untere Leiste unter lg, Meldungen oben rechts.
  import { tick } from 'svelte';
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/mirage/registry';
  import { Navbar, NavPill, NavSearch, Avatar, Icon, ToastStack } from '@designkatalog/mirage';
  import design from '../../../design.json';
  import own from '../elements.json';
  import Home from './views/Home.svelte';
  import Game from './views/Game.svelte';
  import TabBar from './parts/TabBar.svelte';
  import SessionPill from './parts/SessionPill.svelte';
  import { route, href, navigate, startRouter } from './lib/router.svelte.js';
  import { watchTheme } from './lib/theme.svelte.js';
  import { toasts, startClock } from './lib/store.svelte.js';
  import { player } from './data.js';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'gaming' }))];

  $effect(() => startRouter());
  $effect(() => watchTheme());
  $effect(() => startClock());

  let section = $state('start');
  let friendsOpen = $state(false);

  const tabs = [
    { key: 'start', label: 'Start', icon: 'house', href: href() },
    { key: 'freunde', label: 'Freunde', icon: 'user-group', href: href('start', '', 'freunde') },
    { key: 'bibliothek', label: 'Bibliothek', icon: 'table-cells-large', href: href('start', '', 'bibliothek') },
    { key: 'rangliste', label: 'Rangliste', icon: 'ranking-star', href: href('start', '', 'rangliste') },
  ];
  const activeTab = $derived(route.page === 'start' ? section : 'bibliothek');

  function selectTab(key) {
    section = key;
    if (key === 'freunde') friendsOpen = true;
  }

  // Suche in der Kopfleiste: zur Bibliothek und ins Suchfeld
  async function openSearch() {
    if (route.page !== 'start') navigate(href('start', '', 'bibliothek'));
    else document.getElementById('bibliothek')?.scrollIntoView({ block: 'start' });
    await tick();
    /** @type {HTMLInputElement | null} */ (document.querySelector('#bibliothek input[type=search]'))?.focus({ preventScroll: true });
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

{#snippet brand()}
  <a href={href()} class="flex items-center gap-2.5 rounded-lg font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70" aria-label="Spielhalle, zur Startansicht">
    <span class="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-violet-400 to-cyan-400 text-white shadow-lg shadow-violet-500/25" aria-hidden="true">
      <Icon name="gamepad" class="text-[0.85rem]" />
    </span>
    <span class="text-lg text-gray-900 dark:text-white">Spielhalle</span>
  </a>
{/snippet}

{#snippet navStart()}
  <span class="mx-2 hidden h-5 w-px bg-gray-300 lg:block dark:bg-white/15" aria-hidden="true"></span>
  <NavPill href={href()} active={route.page === 'start' && section === 'start'} desktopOnly>Start</NavPill>
  <NavPill href={href('start', '', 'bibliothek')} active={route.page === 'spiel' || (route.page === 'start' && section === 'bibliothek')} desktopOnly>Bibliothek</NavPill>
  <NavPill href={href('start', '', 'rangliste')} active={route.page === 'start' && section === 'rangliste'} desktopOnly>Rangliste</NavPill>
{/snippet}

{#snippet navEnd()}
  <SessionPill />
  <NavSearch label="Spiel suchen" onclick={openSearch} hotkey class="max-lg:hidden" />
  <span class="hidden items-center gap-2 lg:flex" title="Angemeldet als {player.person.name}">
    <Avatar name={player.person.name} size="sm" tone="indigo" class="ring-2 ring-violet-400/60" />
  </span>
  <button
    type="button"
    onclick={openSearch}
    class="grid size-11 place-items-center rounded-full text-gray-600 transition hover:bg-zinc-800/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 lg:hidden dark:text-zinc-300 dark:hover:bg-white/15"
    aria-label="Spiel suchen"
  >
    <Icon name="magnifying-glass" />
  </button>
{/snippet}

<Navbar label="Spielhalle" {brand} start={navStart} end={navEnd} />

<main>
  {#if route.page === 'spiel'}
    <Game />
  {:else}
    <Home bind:section bind:friendsOpen />
  {/if}
</main>

<TabBar items={tabs} active={activeTab} onselect={selectTab} />
<ToastStack {toasts} position="top-right" class="top-20!" />
