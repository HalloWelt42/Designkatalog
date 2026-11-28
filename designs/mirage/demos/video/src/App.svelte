<script>
  // Video-Demo "Leinwand": Mediathek mit Kopf, Reihen und Filter, Abspielseite mit Kapiteln, Meine Liste, Suche.
  // Kopfleiste der Bibliothek (Glas beim Scrollen), am Telefon Menü-Glasblatt mit Links und Suche.
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/mirage/registry';
  import { Avatar, Icon, MobileMenu, NavPill, NavSearch, Navbar, ToastStack } from '@designkatalog/mirage';
  import { personById } from '@designkatalog/demo-content';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { brand as brandName } from './data.js';
  import { hrefFor, route, watchRoute } from './lib/router.svelte.js';
  import { watchTheme } from './lib/theme.svelte.js';
  import { toasts, watch } from './lib/watch.svelte.js';
  import SearchDialog from './parts/SearchDialog.svelte';
  import HomeView from './views/HomeView.svelte';
  import MyListView from './views/MyListView.svelte';
  import WatchView from './views/WatchView.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'video' }))];
  const viewer = personById('p3');

  let searchOpen = $state(false);
  let menuOpen = $state(false);

  $effect(() => watchRoute());
  $effect(() => watchTheme());

  const links = $derived([
    { href: hrefFor('start'), label: 'Start', icon: 'house', active: route.seite === 'start' },
    { href: hrefFor('liste'), label: 'Meine Liste', icon: 'bookmark', active: route.seite === 'liste', badge: watch.saved.size ? String(watch.saved.size) : '' },
  ]);

  function openSearch() {
    menuOpen = false;
    searchOpen = true;
  }
</script>

<DemoKit
  title="{design.name} · Video"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/video/"
  darkClass={design.darkClass}
  {elements}
/>

<Navbar sticky={route.seite !== 'abspielen'} bind:menuOpen label="Mediathek">
  {#snippet brand()}
    <a href={hrefFor('start')} class="flex items-center gap-2 rounded-lg text-lg font-semibold tracking-tight text-gray-900 focus-visible:outline-2 focus-visible:outline-violet-400/70 dark:text-white" aria-label="{brandName}, zur Startseite">
      <span class="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-violet-400 to-cyan-400 text-sm text-white" aria-hidden="true"><Icon name="clapperboard" /></span>
      <span>{brandName}</span>
    </a>
  {/snippet}
  {#snippet start()}
    <span class="ml-3 hidden items-center gap-1.5 lg:flex">
      <NavPill href={hrefFor('start')} active={route.seite === 'start'}>Start</NavPill>
      <NavPill href={hrefFor('liste')} active={route.seite === 'liste'}>Meine Liste{#if watch.saved.size}<span class="ml-1.5 text-xs opacity-60 tabular-nums">{watch.saved.size}</span>{/if}</NavPill>
    </span>
  {/snippet}
  {#snippet end()}
    <span class="hidden sm:block"><NavSearch hotkey onclick={openSearch} /></span>
    <button type="button" onclick={openSearch} aria-label="Suchen" class="grid size-11 place-items-center rounded-full bg-zinc-200/60 transition duration-200 hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-violet-400/70 sm:hidden dark:bg-slate-950/30 dark:ring-1 dark:ring-slate-700/50 dark:ring-inset dark:hover:bg-cloud/70">
      <Icon name="magnifying-glass" />
    </button>
    <span class="hidden md:block"><Avatar name={viewer.name} size="sm" tone="rose" /></span>
  {/snippet}
  {#snippet menu()}
    <MobileMenu {links} label="Seitenmenü">
      {#snippet tools()}
        <NavSearch onclick={openSearch} />
        <span class="flex items-center gap-2 text-sm text-gray-600 dark:text-zinc-400"><Avatar name={viewer.name} size="xs" tone="rose" />{viewer.name}</span>
      {/snippet}
    </MobileMenu>
  {/snippet}
</Navbar>

<main>
  {#if route.seite === 'abspielen'}
    <WatchView id={route.id} />
  {:else if route.seite === 'liste'}
    <MyListView />
  {:else}
    <HomeView />
  {/if}
</main>

<footer data-el="mirage/video-footer" class="border-t border-t-gray-200/80 dark:border-t-white/10">
  <div class="mx-auto flex w-full max-w-5xl flex-col gap-4 px-5 py-8 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between lg:px-3 xl:max-w-7xl 2xl:max-w-360 dark:text-zinc-400">
    <p><span class="font-semibold text-gray-800 dark:text-white">{brandName}</span> · Mediathek mit erfundenen Titeln</p>
    <nav aria-label="Fußleiste" class="flex gap-1">
      <a href={hrefFor('start')} class="inline-flex min-h-11 items-center rounded-lg px-3 hover:text-gray-800 focus-visible:outline-2 focus-visible:outline-violet-400/70 dark:hover:text-white">Start</a>
      <a href={hrefFor('liste')} class="inline-flex min-h-11 items-center rounded-lg px-3 hover:text-gray-800 focus-visible:outline-2 focus-visible:outline-violet-400/70 dark:hover:text-white">Meine Liste</a>
      <button type="button" onclick={openSearch} class="inline-flex min-h-11 items-center rounded-lg px-3 hover:text-gray-800 focus-visible:outline-2 focus-visible:outline-violet-400/70 dark:hover:text-white">Suchen</button>
    </nav>
  </div>
</footer>

<SearchDialog bind:open={searchOpen} />
<ToastStack {toasts} position="bottom-right" />
