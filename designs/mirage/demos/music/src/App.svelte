<script>
  // Musik-Demo "Klangraum": Seitenleiste, Hauptbereich mit Ansichten, Warteschlange und Abspielleiste.
  // Telefon: einspaltig mit unterer Navigation und Mini-Abspielleiste, Tippen öffnet den großen Abspieler (Blatt).
  // Tablet: Seitenleiste und Hauptbereich, Warteschlange als Schublade. Rechner: drei Spalten.
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/mirage/registry';
  import { Button, Dialog, Drawer, Field, Icon, Input, ToastStack } from '@designkatalog/mirage';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { library, toasts } from './lib/library.svelte.js';
  import { player } from './lib/player.svelte.js';
  import { hrefFor, navigate, route, watchRoute } from './lib/router.svelte.js';
  import { watchTheme } from './lib/theme.svelte.js';
  import BottomNav from './parts/BottomNav.svelte';
  import FullPlayer from './parts/FullPlayer.svelte';
  import MiniPlayer from './parts/MiniPlayer.svelte';
  import PlayerBar from './parts/PlayerBar.svelte';
  import QueuePanel from './parts/QueuePanel.svelte';
  import Sidebar from './parts/Sidebar.svelte';
  import AlbumView from './views/AlbumView.svelte';
  import HomeView from './views/HomeView.svelte';
  import LibraryView from './views/LibraryView.svelte';
  import PlaylistView from './views/PlaylistView.svelte';
  import PlaylistsView from './views/PlaylistsView.svelte';
  import SearchView from './views/SearchView.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'music' }))];

  /** Takt der Wiedergabe in Sekunden */
  const TICK = 0.25;

  let queueColumn = $state(true);
  let queueDrawer = $state(false);
  let fullPlayer = $state(false);
  let createOpen = $state(false);
  let newTitle = $state('');
  let newError = $state('');

  $effect(() => watchRoute());
  $effect(() => watchTheme());

  // Wiedergabe: die Zeit läuft nur, solange abgespielt wird; Aufräumen beim Anhalten
  $effect(() => {
    if (!player.playing) return;
    const timer = setInterval(() => player.tick(TICK), TICK * 1000);
    return () => clearInterval(timer);
  });

  // Leertaste schaltet Abspielen und Anhalten, solange kein Eingabefeld oder Knopf den Fokus hat
  $effect(() => {
    /** @param {KeyboardEvent} event */
    const onKey = (event) => {
      if (event.key !== ' ' || event.defaultPrevented) return;
      const target = /** @type {HTMLElement} */ (event.target);
      if (target.closest('input, textarea, button, a, select, [role="dialog"]')) return;
      event.preventDefault();
      player.toggle();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  function toggleQueue() {
    if (matchMedia('(min-width: 80rem)').matches) queueColumn = !queueColumn;
    else queueDrawer = !queueDrawer;
  }

  function openCreate() {
    newTitle = '';
    newError = '';
    createOpen = true;
  }

  function create(event) {
    event?.preventDefault();
    const title = newTitle.trim();
    if (!title) {
      newError = 'Bitte gib der Liste einen Namen.';
      return;
    }
    const id = library.createPlaylist(title);
    createOpen = false;
    toasts.push({ tone: 'success', title: 'Liste angelegt', text: title });
    navigate('liste', id);
  }
</script>

<DemoKit
  title="{design.name} · Musik"
  version="v{design.version}-{design.id}"
  catalogHref="../../../"
  viewerHref="../../../ansicht/?design={design.slug}&demo=music"
  darkClass={design.darkClass}
  {elements}
/>

<div
  class={[
    'mx-auto min-h-dvh max-w-[120rem] md:grid md:grid-cols-[15rem_minmax(0,1fr)] md:gap-3 md:p-3 md:pb-0 lg:grid-cols-[16rem_minmax(0,1fr)]',
    queueColumn ? 'xl:grid-cols-[17rem_minmax(0,1fr)_20rem]' : 'xl:grid-cols-[17rem_minmax(0,1fr)]',
  ]}
>
  <Sidebar oncreate={openCreate} class="sticky top-3 hidden h-[calc(100dvh-7.5rem)] md:flex" />

  <main class="@container min-w-0 px-4 pt-6 pb-44 sm:px-6 md:px-3 md:pt-5 md:pb-32 xl:px-6">
    {#if route.seite === 'album' || route.seite === 'liste'}
      {@const parent = route.seite === 'album' ? 'bibliothek' : 'listen'}
      <a
        href={hrefFor(parent)}
        class="-mt-2 mb-4 inline-flex min-h-11 items-center gap-2 rounded-full pr-3 text-sm font-medium text-gray-600 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-violet-400/70 md:hidden dark:text-zinc-400 dark:hover:text-white"
      >
        <Icon name="chevron-left" />{route.seite === 'album' ? 'Bibliothek' : 'Wiedergabelisten'}
      </a>
    {/if}
    {#if route.seite === 'album'}
      <AlbumView id={route.id} />
    {:else if route.seite === 'liste'}
      <PlaylistView id={route.id} />
    {:else if route.seite === 'listen'}
      <PlaylistsView oncreate={openCreate} />
    {:else if route.seite === 'bibliothek'}
      <LibraryView id={route.id} />
    {:else if route.seite === 'suche'}
      <SearchView />
    {:else}
      <HomeView />
    {/if}
  </main>

  {#if queueColumn}
    <div class="sticky top-3 hidden h-[calc(100dvh-7.5rem)] xl:flex">
      <QueuePanel class="w-full" />
    </div>
  {/if}
</div>

<PlayerBar queueOpen={queueColumn || queueDrawer} onqueue={toggleQueue} class="fixed inset-x-0 bottom-0 hidden md:grid" />

<div class="fixed inset-x-0 bottom-0 z-40 md:hidden">
  <MiniPlayer onopen={() => (fullPlayer = true)} class="mx-2 mb-2" />
  <BottomNav />
</div>

<Drawer bind:open={queueDrawer} title="Warteschlange" description="{player.queue.length} Titel als Nächstes">
  <QueuePanel framed={false} />
</Drawer>

<Drawer bind:open={fullPlayer} side="bottom" title="Läuft gerade" description={player.track.album.title}>
  <FullPlayer onnavigate={() => (fullPlayer = false)} />
</Drawer>

<Dialog bind:open={createOpen} title="Neue Liste" description="Gib der Liste einen Namen. Titel legst du danach über ihr Menü hinein." icon="list-ul" glow="violet">
  <form onsubmit={create} class="text-left">
    <Field label="Name der Liste" error={newError}>
      {#snippet children(field)}
        <Input id={field.id} describedby={field.describedby} invalid={field.invalid} bind:value={newTitle} placeholder="Zum Beispiel: Abendrunde" autocomplete="off" />
      {/snippet}
    </Field>
  </form>
  {#snippet actions()}
    <Button variant="secondary" onclick={() => (createOpen = false)}>Abbrechen</Button>
    <Button variant="contrast" icon="plus" onclick={create}>Anlegen</Button>
  {/snippet}
</Dialog>

<ToastStack {toasts} position="top-right" />
