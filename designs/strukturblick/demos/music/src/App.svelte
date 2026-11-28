<script>
  // Musik-Demo "Klangraum" im Werkzeug-Stil von Strukturblick. Gerüst nach layout.mode (lib/layout.svelte.js):
  //   Telefon: Kopf mit Zurück, einspaltig, Mini-Abspieler über den unteren Reitern, großer Abspieler als Blatt.
  //   Tablet:  Kopfleiste mit Suche, Seitenleiste, Abspielleiste unten, Warteschlange als Schublade.
  //   Rechner: dazu rechts die Spalte "Läuft gerade" mit Warteschlange (über die Abspielleiste ein- und ausblendbar).
  // Der Abspieler spielt echten Ton (lib/output.svelte.js); ohne Ton läuft die Zeit über einen Zeitgeber weiter.
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/strukturblick/registry';
  import {
    Button,
    Dialog,
    Drawer,
    Field,
    IconButton,
    Input,
    Navbar,
    PhoneHeader,
    PhoneSheet,
    PhoneTabBar,
    SearchInput,
    Sidebar,
    SidebarItem,
    SidebarSection,
    StatusDot,
    Toast,
  } from '@designkatalog/strukturblick';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { appName } from './data.js';
  import { layout, watchLayout } from './lib/layout.svelte.js';
  import { library } from './lib/library.svelte.js';
  import { dismiss, notice, notify } from './lib/notice.svelte.js';
  import { ausgabe, verbindeTon } from './lib/output.svelte.js';
  import { player } from './lib/player.svelte.js';
  import { hrefFor, navigate, route, watchRoute } from './lib/router.svelte.js';
  import { sectionOf, sections } from './lib/sections.js';
  import FullPlayer from './parts/FullPlayer.svelte';
  import MiniPlayer from './parts/MiniPlayer.svelte';
  import NowPlaying from './parts/NowPlaying.svelte';
  import PlayerBar from './parts/PlayerBar.svelte';
  import QueuePanel from './parts/QueuePanel.svelte';
  import AlbumView from './views/AlbumView.svelte';
  import HomeView from './views/HomeView.svelte';
  import LibraryView from './views/LibraryView.svelte';
  import PlaylistView from './views/PlaylistView.svelte';
  import PlaylistsView from './views/PlaylistsView.svelte';
  import SearchView from './views/SearchView.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'music' }))];

  /** Takt der Wiedergabe ohne Ton, in Sekunden */
  const TICK = 0.25;

  let queueColumn = $state(true);
  let queueDrawer = $state(false);
  let fullPlayer = $state(false);
  let createOpen = $state(false);
  let newTitle = $state('');
  let newError = $state('');

  const section = $derived(sectionOf(route.seite));
  const phoneTitle = $derived.by(() => {
    if (route.seite === 'album') return 'Album';
    if (route.seite === 'liste') return library.playlist(route.id ?? '')?.title ?? 'Liste';
    return route.seite === 'start' ? appName : (sections.find((s) => s.id === section)?.label ?? appName);
  });
  const backHref = $derived(route.seite === 'album' ? hrefFor('bibliothek') : route.seite === 'liste' ? hrefFor('listen') : undefined);

  $effect(() => watchRoute());
  $effect(() => watchLayout());

  // Wechselt die Anordnung, schließen die Überlagerungen der anderen Anordnung
  $effect(() => {
    if (layout.mode !== 'phone') fullPlayer = false;
    if (layout.mode === 'phone') queueDrawer = false;
  });

  // Ton: die Tonausgabe gibt die Zeit vor; ohne Ton läuft sie über einen Takt, nur solange abgespielt wird
  verbindeTon(player);
  $effect(() => {
    if (ausgabe.stoerung) notify(ausgabe.stoerung, { tone: 'error' });
  });
  $effect(() => {
    if (!player.playing || ausgabe.aktiv) return;
    const timer = setInterval(() => player.tick(TICK), TICK * 1000);
    return () => clearInterval(timer);
  });

  // Leertaste schaltet Abspielen und Anhalten, solange kein Eingabefeld, Knopf oder Dialog den Fokus hat
  $effect(() => {
    /** @param {KeyboardEvent} event */
    const onKey = (event) => {
      if (event.key !== ' ' || event.defaultPrevented) return;
      const target = /** @type {HTMLElement} */ (event.target);
      if (target.closest('input, textarea, button, a, select, [role="dialog"], [role="slider"]')) return;
      event.preventDefault();
      player.toggle();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  function toggleQueue() {
    if (layout.mode === 'desktop') queueColumn = !queueColumn;
    else queueDrawer = !queueDrawer;
  }

  function openCreate() {
    newTitle = '';
    newError = '';
    createOpen = true;
  }

  /** @param {Event} [event] */
  function create(event) {
    event?.preventDefault();
    const title = newTitle.trim();
    if (!title) {
      newError = 'Gib der Liste einen Namen.';
      return;
    }
    const id = library.createPlaylist(title);
    createOpen = false;
    notify(`Liste "${title}" angelegt`);
    navigate('liste', id);
  }

  /** Suche in der Kopfleiste: wer tippt, landet in der Suchansicht */
  function searchFromHeader() {
    if (route.seite !== 'suche') navigate('suche');
  }
</script>

<DemoKit
  title="{design.name} · Musik"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/music/"
  darkClass={design.darkClass}
  {elements}
/>

{#snippet views()}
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
{/snippet}

<div class="min-h-dvh [--musik-leiste:6rem]">
  {#if layout.mode === 'phone'}
    <PhoneHeader title={phoneTitle} {backHref} backLabel={route.seite === 'album' ? 'Zur Bibliothek' : 'Zu den Listen'} class="sticky top-0 z-10">
      {#snippet action()}
        <IconButton icon="list-ol" label="Läuft gerade und Warteschlange" variant="quiet" size="lg" onclick={() => (fullPlayer = true)} />
      {/snippet}
    </PhoneHeader>
    <main class="min-w-0 px-3 pt-4 pb-[calc(9.5rem+env(safe-area-inset-bottom))]">
      {@render views()}
    </main>
    <div class="fixed inset-x-0 bottom-0 z-20">
      <MiniPlayer onopen={() => (fullPlayer = true)} />
      <PhoneTabBar
        label="Bereiche"
        value={section}
        items={sections.map((s) => ({ value: s.id, label: s.short ?? s.label, icon: s.icon, href: hrefFor(s.id) }))}
      />
    </div>
    {#if fullPlayer}
      <div class="fixed inset-0 z-30">
        <PhoneSheet bind:open={fullPlayer} title="Läuft gerade" initial="[data-start]">
          <FullPlayer onnavigate={() => (fullPlayer = false)} />
          {#snippet actions()}
            <Button size="lg" icon="chevron-down" onclick={() => (fullPlayer = false)}>Schließen</Button>
          {/snippet}
        </PhoneSheet>
      </div>
    {/if}
  {:else}
    <Navbar brand={appName} brandIcon="record-vinyl" brandHref={hrefFor('start')} label="Kopfleiste" class="sticky top-0 z-10">
      {#snippet actions()}
        <SearchInput
          bind:value={library.query}
          label="Alben, Titel und Listen durchsuchen"
          placeholder="Titel, Album oder Künstler"
          oninput={searchFromHeader}
          class="w-[min(20rem,32vw)]"
        />
      {/snippet}
    </Navbar>
    <div
      class={[
        'grid',
        layout.mode === 'desktop' && queueColumn
          ? 'grid-cols-[var(--sb-leiste-breite)_minmax(0,1fr)_var(--sb-inspektor-breite)]'
          : 'grid-cols-[var(--sb-leiste-breite)_minmax(0,1fr)]',
      ]}
    >
      <Sidebar label="Bereiche und Listen" class="sticky top-(--sb-kopf-hoehe) h-[calc(100dvh-var(--sb-kopf-hoehe)-var(--musik-leiste))]">
        <SidebarSection title="Hören">
          {#each sections as s (s.id)}
            <SidebarItem label={s.label} icon={s.icon} href={hrefFor(s.id)} active={section === s.id} />
          {/each}
        </SidebarSection>
        <SidebarSection title="Wiedergabelisten">
          {#snippet action()}<IconButton icon="plus" label="Neue Liste" variant="quiet" size="xs" onclick={openCreate} />{/snippet}
          {#each library.playlists as list (list.id)}
            <SidebarItem
              label={list.title}
              icon={list.own ? 'list-check' : 'list-ul'}
              href={hrefFor('liste', list.id)}
              active={route.seite === 'liste' && route.id === list.id}
              count={list.tracks.length}
              countLabel="Titel"
            />
          {/each}
        </SidebarSection>
        {#snippet footerSnippet()}
          <StatusDot tone={ausgabe.stoerung ? 'warn' : player.playing ? 'good' : 'idle'} />
          <span class="min-w-0 truncate">{ausgabe.stoerung ? 'Ohne Ton' : player.playing ? 'Ton läuft' : 'Ton bereit'}</span>
          <span class="ml-auto font-sb-mono">v{design.version}</span>
        {/snippet}
      </Sidebar>

      <main class="min-w-0 px-5 pt-5 pb-[calc(var(--musik-leiste)+2rem)]">
        {@render views()}
      </main>

      {#if layout.mode === 'desktop' && queueColumn}
        <aside
          aria-label="Läuft gerade und Warteschlange"
          class="sticky top-(--sb-kopf-hoehe) flex h-[calc(100dvh-var(--sb-kopf-hoehe)-var(--musik-leiste))] min-w-0 flex-col gap-4 overflow-y-auto bg-sb-leiste p-3 shadow-[inset_1px_0_0_var(--sb-rand-1)]"
        >
          <NowPlaying />
          <QueuePanel />
        </aside>
      {/if}
    </div>

    <PlayerBar queueOpen={layout.mode === 'desktop' ? queueColumn : queueDrawer} onqueue={toggleQueue} class="fixed inset-x-0 bottom-0 z-10" />

    <Drawer bind:open={queueDrawer} title="Abspieler" icon="list-ol">
      <div class="flex flex-col gap-4 pt-3">
        <NowPlaying />
        <QueuePanel />
      </div>
    </Drawer>
  {/if}
</div>

{#if notice.current}
  {#key notice.current.id}
    <div
      class={[
        'fixed left-1/2 z-40 w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2',
        layout.mode === 'phone' ? 'bottom-[calc(8.75rem+env(safe-area-inset-bottom))]' : 'bottom-[calc(var(--musik-leiste)+1rem)]',
      ]}
    >
      <Toast
        placement="inline"
        tone={notice.current.tone}
        action={notice.current.undo ? 'Rückgängig' : undefined}
        onaction={() => (notice.current?.undo?.(), dismiss())}
        onclose={dismiss}
        duration={notice.current.tone === 'error' ? 9000 : 4500}
      >
        {notice.current.text}
      </Toast>
    </div>
  {/key}
{/if}

<Dialog bind:open={createOpen} title="Neue Liste" subtitle="Titel legst du danach über ihr Menü hinein." icon="list-ul" initial="#neue-liste-name">
  <form onsubmit={create}>
    <Field id="neue-liste-name" label="Name der Liste" error={newError}>
      {#snippet children(field)}
        <Input
          id={field.id}
          describedby={field.describedby}
          invalid={field.invalid}
          bind:value={newTitle}
          placeholder="Zum Beispiel: Abendrunde"
          autocomplete="off"
          size={layout.mode === 'phone' ? 'lg' : 'md'}
        />
      {/snippet}
    </Field>
  </form>
  {#snippet actions()}
    <Button onclick={() => (createOpen = false)}>Abbrechen</Button>
    <Button variant="primary" icon="plus" onclick={create}>Anlegen</Button>
  {/snippet}
</Dialog>
