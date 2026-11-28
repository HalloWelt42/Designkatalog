<script>
  // Musik-Demo "Klangraum" im Werkzeug-Stil von Dateiregie. Gerüst nach layout.mode (lib/layout.svelte.js):
  //   Telefon: Telefonkopf mit Leuchte und Mehr, einspaltig, Mini-Abspieler über der unteren Leiste, Abspieler als Tafel von unten.
  //   Tablet:  Kopfleiste, Seitenleiste mit Einträgen und der Schrittfolge "Als Nächstes", Abspielleiste unten,
  //            Läuft gerade und Warteschlange als Fenster.
  //   Rechner: dazu rechts die Spalte mit Läuft gerade und Warteschlange (über die Leiste ein- und ausblendbar).
  // Der Abspieler spielt echten Ton (lib/output.svelte.js); ohne Ton läuft die Zeit über einen Zeitgeber weiter.
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/dateiregie/registry';
  import {
    Button,
    Dialog,
    Drawer,
    Field,
    Icon,
    Input,
    Navbar,
    NAVBAR_MARK,
    NavItem,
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
  import { albums, appName, trackOf } from './data.js';
  import { layout, watchLayout } from './lib/layout.svelte.js';
  import { library, toasts } from './lib/library.svelte.js';
  import { ausgabe, verbindeTon } from './lib/output.svelte.js';
  import { player } from './lib/player.svelte.js';
  import { hrefFor, navigate, route, watchRoute } from './lib/router.svelte.js';
  import MiniPlayer from './parts/MiniPlayer.svelte';
  import NowPlaying from './parts/NowPlaying.svelte';
  import PlayerBar from './parts/PlayerBar.svelte';
  import Queue from './parts/Queue.svelte';
  import Album from './views/Album.svelte';
  import Home from './views/Home.svelte';
  import Library from './views/Library.svelte';
  import Liked from './views/Liked.svelte';
  import Playlist from './views/Playlist.svelte';
  import Playlists from './views/Playlists.svelte';
  import Search from './views/Search.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'music' }))];

  /** Takt der Wiedergabe ohne Ton, in Sekunden */
  const TICK = 0.25;

  /** Hauptbereiche: Seitenleiste (Tablet, Rechner) und untere Leiste (Telefon) */
  const SECTIONS = [
    { id: 'start', label: 'Start', icon: 'house' },
    { id: 'suche', label: 'Suche', icon: 'magnifying-glass' },
    { id: 'bibliothek', label: 'Bibliothek', icon: 'layer-group' },
    { id: 'listen', label: 'Listen', icon: 'list-ul' },
  ];

  let column = $state(true);
  let panelWindow = $state(false);
  let sheet = $state(false);
  let more = $state(false);
  let createOpen = $state(false);
  let newTitle = $state('');
  let newError = $state('');
  let bottomHeight = $state(0);

  /** Bereich der Ansicht: Album gehört zur Bibliothek, einzelne Liste zu den Listen */
  const section = $derived(
    route.seite === 'album' ? 'bibliothek' : route.seite === 'liste' ? 'listen' : SECTIONS.some((s) => s.id === route.seite) || route.seite === 'gemerkt' ? route.seite : 'start',
  );
  const phone = $derived(layout.mode === 'phone');
  const status = $derived(
    ausgabe.stoerung
      ? { tone: /** @type {const} */ ('warn'), label: 'Ohne Ton' }
      : player.playing
        ? { tone: /** @type {const} */ ('gut'), label: 'Ton läuft' }
        : { tone: /** @type {const} */ ('aus'), label: 'Ton bereit' },
  );
  const upcoming = $derived([
    { id: 'jetzt', label: player.track.title, state: player.playing ? 'läuft gerade' : 'angehalten', light: player.playing ? 'gut' : 'aus' },
    ...player.queue.slice(0, 2).map((entry, i) => ({ id: entry.uid, label: trackOf(entry).title, state: i === 0 ? 'als Nächstes' : 'danach', light: /** @type {const} */ ('aus') })),
  ]);

  $effect(() => watchRoute());
  $effect(() => watchLayout());

  // Wechselt die Anordnung, schließen die Überlagerungen der anderen Anordnung
  $effect(() => {
    if (layout.mode !== 'phone') sheet = more = false;
    if (layout.mode !== 'tablet') panelWindow = false;
  });

  // Ton: die Tonausgabe gibt die Zeit vor; ohne Ton läuft sie über einen Takt, nur solange abgespielt wird
  verbindeTon(player);
  $effect(() => {
    if (ausgabe.stoerung) toasts.push(ausgabe.stoerung, 'warn');
  });
  $effect(() => {
    if (!player.playing || ausgabe.aktiv) return;
    const timer = setInterval(() => player.tick(TICK), TICK * 1000);
    return () => clearInterval(timer);
  });

  // Leertaste schaltet Abspielen und Anhalten, solange kein Bedienelement oder Fenster den Fokus hat
  $effect(() => {
    /** @param {KeyboardEvent} event */
    const onKey = (event) => {
      if (event.key !== ' ' || event.defaultPrevented) return;
      const target = /** @type {HTMLElement} */ (event.target);
      if (target.closest('input, textarea, select, button, a, [role="dialog"], [role="slider"], [role="menu"]')) return;
      event.preventDefault();
      player.toggle();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  function togglePanel() {
    if (layout.mode === 'desktop') column = !column;
    else if (layout.mode === 'tablet') panelWindow = !panelWindow;
    else sheet = !sheet;
  }

  function openCreate() {
    more = false;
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
    if (library.playlists.some((list) => list.title.toLocaleLowerCase('de-DE') === title.toLocaleLowerCase('de-DE'))) {
      newError = `Eine Liste "${title}" gibt es schon.`;
      return;
    }
    const id = library.createPlaylist(title);
    createOpen = false;
    toasts.push(`Liste "${title}" angelegt`, 'gut');
    navigate('liste', id);
  }

  /** @param {string} id */
  function tool(id) {
    if (id === 'panel') togglePanel();
    else if (id === 'neu') openCreate();
    else navigate(id);
  }

  /** @param {string} id */
  function fromMore(id) {
    more = false;
    if (id === 'neu') openCreate();
    else navigate(id);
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
    <Album id={route.id} />
  {:else if route.seite === 'liste'}
    <Playlist id={route.id} />
  {:else if route.seite === 'listen'}
    <Playlists oncreate={openCreate} />
  {:else if route.seite === 'bibliothek'}
    <Library id={route.id} />
  {:else if route.seite === 'gemerkt'}
    <Liked />
  {:else if route.seite === 'suche'}
    <Search />
  {:else}
    <Home />
  {/if}
{/snippet}

{#snippet mark()}
  <span class={NAVBAR_MARK} aria-hidden="true"><Icon name="record-vinyl" /></span>
{/snippet}

{#snippet sidebarContent()}
  <SidebarSection label="Hören">
    {#each SECTIONS as s (s.id)}
      <NavItem label={s.id === 'listen' ? 'Wiedergabelisten' : s.label} icon={s.icon} href={hrefFor(s.id)} current={s.id === 'listen' ? route.seite === 'listen' : section === s.id} count={s.id === 'bibliothek' ? albums.length : undefined} />
    {/each}
    <NavItem label="Gemerkt" icon="heart" href={hrefFor('gemerkt')} current={section === 'gemerkt'} count={library.liked.size} />
  </SidebarSection>
  <SidebarSection label="Wiedergabelisten">
    {#each library.playlists as list (list.id)}
      <NavItem label={list.title} icon={list.own ? 'list-check' : 'list-ul'} href={hrefFor('liste', list.id)} current={route.seite === 'liste' && route.id === list.id} count={list.tracks.length} />
    {/each}
    <NavItem label="Neue Liste" icon="plus" onclick={openCreate} />
  </SidebarSection>
  <SidebarSection label="Als Nächstes">
    {#key player.key}
      <Stepper steps={upcoming} current="jetzt" label="Als Nächstes" onselect={(id) => id !== 'jetzt' && player.jumpTo(id)} />
    {/key}
  </SidebarSection>
  <p class="flex items-center gap-2 px-2 text-dr-marke text-dr-text-2">
    <StatusLight tone={status.tone}>{status.label}</StatusLight>
    <span class="dr-zahl ml-auto text-dr-text-3">v{design.version}</span>
  </p>
{/snippet}

{#if phone}
  <div class="min-h-dvh min-w-0 bg-dr-hg" style:--unten="{bottomHeight}px">
    <PhoneHeader name={appName} {status} onstatus={() => player.toggle()} onmore={() => (more = true)} moreOpen={more}>
      {#snippet mark()}
        <span class="grid size-8 flex-none place-items-center rounded-dr-r2 bg-dr-akzent text-dr-auf-akzent" aria-hidden="true"><Icon name="record-vinyl" /></span>
      {/snippet}
    </PhoneHeader>
    <main class="min-w-0 px-3 pt-3 pb-[calc(var(--unten)+1rem)]">
      {@render views()}
    </main>
    <div bind:clientHeight={bottomHeight} class="fixed inset-x-0 bottom-0 z-20">
      <MiniPlayer onopen={() => (sheet = true)} open={sheet} />
      <PhoneTabBar
        label="Bereiche"
        current={section}
        items={SECTIONS.map((s) => ({ id: s.id, label: s.id === 'bibliothek' ? 'Alben' : s.label, icon: s.icon }))}
        onselect={(id) => navigate(id)}
      />
    </div>
    <Drawer bind:open={sheet} side="bottom" title="Läuft gerade" initial="[data-start]">
      <NowPlaying framed={false} size="lg" onnavigate={() => (sheet = false)} />
      <Queue size="lg" />
    </Drawer>
    <Drawer bind:open={more} side="bottom" title="Mehr">
      <PhoneMore
        items={[
          { id: 'gemerkt', label: `Gemerkt (${library.liked.size})`, icon: 'heart' },
          { id: 'listen', label: 'Wiedergabelisten', icon: 'list-ul' },
          { id: 'neu', label: 'Neue Liste', icon: 'plus' },
        ]}
        onselect={fromMore}
        status={{ tone: status.tone, label: status.label, text: ausgabe.stoerung || `Aufnahme: ${ausgabe.quelle}.` }}
      />
    </Drawer>
  </div>
{:else}
  <div class="min-h-dvh min-w-0 bg-dr-hg" style:--unten="{bottomHeight}px">
    <Navbar
      name={appName}
      {mark}
      {status}
      onstatus={() => player.toggle()}
      tools={[
        { id: 'suche', label: 'Suche', icon: 'magnifying-glass', pressed: route.seite === 'suche' },
        { id: 'neu', label: 'Neue Liste', icon: 'plus' },
        { id: 'panel', label: 'Läuft gerade', icon: 'list-ol', pressed: layout.mode === 'desktop' ? column : panelWindow },
      ]}
      ontool={tool}
      class="sticky top-0 z-10"
    />
    <div
      class={[
        'grid min-w-0',
        layout.mode === 'desktop' && column ? 'grid-cols-[16.5rem_minmax(0,1fr)_21rem]' : 'grid-cols-[16.5rem_minmax(0,1fr)]',
      ]}
    >
      <Sidebar label="Bereiche und Listen" class="sticky top-11 h-[calc(100dvh-2.75rem-var(--unten))]">
        {@render sidebarContent()}
      </Sidebar>
      <main class="min-w-0 px-4 pt-4 pb-[calc(var(--unten)+1.5rem)]">
        {@render views()}
      </main>
      {#if layout.mode === 'desktop' && column}
        <aside aria-label="Läuft gerade und Warteschlange" class="sticky top-11 grid h-[calc(100dvh-2.75rem-var(--unten))] min-w-0 content-start gap-3 overflow-y-auto border-l border-dr-rand bg-dr-bereich p-3">
          <NowPlaying />
          <Queue />
        </aside>
      {/if}
    </div>
    <div bind:clientHeight={bottomHeight} class="fixed inset-x-0 bottom-0 z-10">
      <PlayerBar panelOpen={layout.mode === 'desktop' ? column : panelWindow} onpanel={togglePanel} />
    </div>
    <Dialog bind:open={panelWindow} title="Läuft gerade" size="wide">
      <div class="@container min-w-0">
        <div class="grid items-start gap-3 @min-[36rem]:grid-cols-2">
          <NowPlaying />
          <Queue />
        </div>
      </div>
    </Dialog>
  </div>
{/if}

<ToastStack {toasts} offset="calc({bottomHeight}px + 0.75rem)" />

<Dialog bind:open={createOpen} title="Neue Liste" size="small" initial="[data-neue-liste]">
  <form onsubmit={create} class="grid gap-3">
    <Field label="Name der Liste" error={newError} help="Titel legst du danach über ihr Menü hinein.">
      {#snippet children(field)}
        <Input
          id={field.id}
          data-neue-liste
          describedby={field.describedby}
          invalid={field.invalid}
          bind:value={newTitle}
          placeholder="Zum Beispiel: Abendrunde"
          autocomplete="off"
          size={phone ? 'lg' : 'md'}
        />
      {/snippet}
    </Field>
  </form>
  {#snippet actions()}
    <Button size={phone ? 'lg' : 'md'} onclick={() => (createOpen = false)}>Abbrechen</Button>
    <Button size={phone ? 'lg' : 'md'} variant="primary" icon="plus" onclick={create}>Anlegen</Button>
  {/snippet}
</Dialog>
