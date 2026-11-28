<script>
  // Musik-Demo "Klangraum" im Design Kiste: die Musik im Haus wie ein Lagerbuch. Hülle nach der Vorgabe 5.7 über
  // AppShell, Fassung aus lib/form.svelte.js:
  //   Telefon (Handy-Hülle): Kopf mit Markenzeichen oder Zurück, Titelblock im Rollfeld, Abspielleiste über der unteren
  //            Leiste, deren erhabener Knopf Abspielen und Anhalten ist; Läuft gerade als Vollblatt.
  //   Tablet:  eingeklappte Seitenleiste, Sammlung als Schublade von links, Seitenkopf, Abspielleiste unten im Inhalt.
  //   Rechner: Seitenleiste, Mittelspalte mit der Sammlung (Alben als Karten), Inhalt mit Seitenkopf und Abspielleiste.
  // Der Abspieler spielt echten Ton (lib/output.svelte.js); ohne Ton läuft die Uhr über einen Takt weiter.
  import { DemoKit, isDark, setTheme } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/kiste/registry';
  import {
    AppShell,
    Breadcrumb,
    Button,
    Chip,
    CodeStamp,
    Dialog,
    Drawer,
    ErrorPage,
    Field,
    Heading,
    IconButton,
    Input,
    PageHeader,
    PhoneHeader,
    Prose,
    Sidebar,
    TabBar,
    Toast,
    ToggleButton,
  } from '@designkatalog/kiste';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { albumById, albumRefs, allRefs, appName, artistById, chipTone, formatLong, listener, refFromKey, totalSecs, trackOf } from './data.js';
  import { shell, watchForm } from './lib/form.svelte.js';
  import { library, notes } from './lib/library.svelte.js';
  import { ausgabe, verbindeTon } from './lib/output.svelte.js';
  import { player } from './lib/player.svelte.js';
  import { hrefFor, navigate, route, watchRoute } from './lib/router.svelte.js';
  import Collection from './parts/Collection.svelte';
  import NowPlaying from './parts/NowPlaying.svelte';
  import PlayerBar from './parts/PlayerBar.svelte';
  import TrackSelection from './parts/TrackSelection.svelte';
  import Queue from './parts/Queue.svelte';
  import Album from './views/Album.svelte';
  import Artist from './views/Artist.svelte';
  import Home from './views/Home.svelte';
  import Liked from './views/Liked.svelte';
  import Overview from './views/Overview.svelte';
  import Playlist from './views/Playlist.svelte';
  import Playlists from './views/Playlists.svelte';
  import Search from './views/Search.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'music' }))];

  /** Takt der Wiedergabe ohne Ton, in Sekunden */
  const TICK = 0.25;

  let playingOpen = $state(false);
  let helpOpen = $state(false);
  let createOpen = $state(false);
  let collectionOpen = $state(false);
  let newTitle = $state('');
  let newError = $state('');

  $effect(() => watchRoute());
  $effect(() => watchForm());

  // Ton: die Tonausgabe gibt die Zeit vor; ohne Ton läuft sie über einen Takt, nur solange abgespielt wird
  verbindeTon(player);
  let told = '';
  $effect(() => {
    if (ausgabe.stoerung && ausgabe.stoerung !== told) {
      told = ausgabe.stoerung;
      notes.push(ausgabe.stoerung, { tone: 'fehler' });
    }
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
      if (target.closest('input, textarea, select, button, a, [role="dialog"], [role="slider"], [role="menu"], [role="tree"]')) return;
      event.preventDefault();
      player.toggle();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Überlagerungen der anderen Fassung schließen beim Wechsel
  $effect(() => {
    if (shell.form !== 'tablet') collectionOpen = false;
  });
  // Wechselt die Ansicht, schließt die Schublade der Sammlung (Tablet)
  $effect(() => {
    void route.seite;
    void route.id;
    collectionOpen = false;
  });

  const phone = $derived(shell.form === 'handy');

  /** Bereich der unteren Leiste und der Seitenleiste */
  const section = $derived(
    route.seite === 'album' || route.seite === 'kuenstler' ? 'sammlung' : route.seite === 'liste' ? 'listen' : route.seite,
  );

  const album = $derived(route.seite === 'album' ? albumById(route.id) : undefined);
  const artist = $derived(route.seite === 'kuenstler' ? artistById(route.id) : undefined);
  const list = $derived(route.seite === 'liste' ? library.playlist(route.id) : undefined);
  const likedRefs = $derived([...library.liked].map(refFromKey));
  const missing = $derived(
    (route.seite === 'album' && !album) || (route.seite === 'kuenstler' && !artist) || (route.seite === 'liste' && !list) ||
      !['start', 'sammlung', 'album', 'kuenstler', 'listen', 'liste', 'gemerkt', 'suche'].includes(route.seite),
  );

  /** Titel, Pfad und Unterzeile je Ansicht */
  const page = $derived.by(() => {
    const root = { id: 'start', label: appName, href: hrefFor('start') };
    const shelf = { id: 'sammlung', label: 'Sammlung', href: hrefFor('sammlung') };
    const lists = { id: 'listen', label: 'Wiedergabelisten', href: hrefFor('listen') };
    if (missing) return { title: 'Nicht gefunden', crumbs: [root, { id: 'x', label: 'Nicht gefunden' }] };
    switch (route.seite) {
      case 'sammlung':
        return { title: 'Sammlung', crumbs: [root, shelf] };
      case 'album':
        return { title: album.title, crumbs: [root, shelf, { id: album.id, label: album.title }], back: shelf };
      case 'kuenstler':
        return { title: artist.name, crumbs: [root, shelf, { id: artist.id, label: artist.name }], back: shelf };
      case 'listen':
        return { title: 'Wiedergabelisten', crumbs: [root, lists] };
      case 'liste':
        return { title: list.title, crumbs: [root, lists, { id: list.id, label: list.title }], back: lists };
      case 'gemerkt':
        return { title: 'Gemerkt', crumbs: [root, { id: 'gemerkt', label: 'Gemerkt' }] };
      case 'suche':
        return { title: 'Suche', crumbs: [root, { id: 'suche', label: 'Suche' }] };
      default:
        return { title: 'Musik im Haus', crumbs: [root] };
    }
  });

  const navItems = $derived([
    { id: 'start', label: 'Start', icon: 'house', href: hrefFor('start') },
    { id: 'sammlung', label: 'Sammlung', icon: 'record-vinyl', count: allRefs.length, countLabel: 'Titel', href: hrefFor('sammlung') },
    { id: 'listen', label: 'Listen', icon: 'list-ul', count: library.playlists.length, countLabel: 'Listen', href: hrefFor('listen') },
    { id: 'gemerkt', label: 'Gemerkt', icon: 'heart', count: library.liked.size, countLabel: 'Titel', href: hrefFor('gemerkt') },
    { id: 'suche', label: 'Suche', icon: 'magnifying-glass', href: hrefFor('suche') },
  ]);
  const tabItems = [
    { id: 'start', label: 'Start', icon: 'house', href: '?' },
    { id: 'sammlung', label: 'Sammlung', icon: 'record-vinyl', href: '?seite=sammlung' },
    { id: 'listen', label: 'Listen', icon: 'list-ul', href: '?seite=listen' },
    { id: 'suche', label: 'Suche', icon: 'magnifying-glass', href: '?seite=suche' },
  ];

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
    if (library.playlists.some((l) => l.title.toLocaleLowerCase('de-DE') === title.toLocaleLowerCase('de-DE'))) {
      newError = `Eine Liste "${title}" gibt es schon.`;
      return;
    }
    const id = library.createPlaylist(title);
    createOpen = false;
    notes.push(`Liste "${title}" angelegt`);
    navigate('liste', id);
  }

  function shuffleAlbum() {
    if (!album) return;
    player.shuffle = true;
    player.playList(albumRefs(album), 0, album.id);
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

{#snippet playLabel(/** @type {boolean} */ on)}{on && player.playing ? 'Anhalten' : 'Abspielen'}{/snippet}

<!-- Handlungen je Ansicht: im Seitenkopf (Rechner, Tablet) und im Titelblock (Telefon) -->
{#snippet actions()}
  {#if missing}
    <!-- keine -->
  {:else if route.seite === 'album'}
    {@const refs = albumRefs(album)}
    {@const on = player.holds(album.id, refs)}
    <Button variant="primary" icon={on && player.playing ? 'pause' : 'play'} onclick={() => player.toggleList(album.id, refs)}>{@render playLabel(on)}</Button>
    <Button icon="shuffle" onclick={shuffleAlbum}>Zufällig</Button>
    <ToggleButton icon="heart" pressed={library.savedAlbums.has(album.id)} onchange={() => library.toggleSaved(album)}>Lieblingsalbum</ToggleButton>
  {:else if route.seite === 'kuenstler'}
    {@const refs = artist.albums.flatMap(albumRefs)}
    {@const on = player.holds(`kuenstler-${artist.id}`, refs)}
    <Button variant="primary" icon={on && player.playing ? 'pause' : 'play'} onclick={() => player.toggleList(`kuenstler-${artist.id}`, refs)}>{@render playLabel(on)}</Button>
  {:else if route.seite === 'listen'}
    <Button variant="primary" icon="plus" onclick={openCreate}>Neue Liste</Button>
  {:else if route.seite === 'liste'}
    {@const on = player.holds(list.id, list.tracks)}
    <Button
      variant="primary"
      icon={on && player.playing ? 'pause' : 'play'}
      disabled={!list.tracks.length}
      reason={list.tracks.length ? undefined : 'Die Liste hat noch keine Titel'}
      onclick={() => player.toggleList(list.id, list.tracks)}>{@render playLabel(on)}</Button
    >
  {:else if route.seite === 'gemerkt'}
    {@const on = player.holds('gemerkt', likedRefs)}
    <Button
      variant="primary"
      icon={on && player.playing ? 'pause' : 'play'}
      disabled={!likedRefs.length}
      reason={likedRefs.length ? undefined : 'Noch nichts gemerkt'}
      onclick={() => player.toggleList('gemerkt', likedRefs)}>{@render playLabel(on)}</Button
    >
  {:else if route.seite === 'sammlung'}
    <Button
      icon="shuffle"
      onclick={() => {
        player.shuffle = true;
        player.playList(allRefs, 0, 'sammlung');
      }}>Alles zufällig</Button
    >
  {:else if route.seite === 'start'}
    <Button variant="primary" icon={player.playing ? 'pause' : 'play'} onclick={() => player.toggle()}>{player.playing ? 'Anhalten' : 'Weiterhören'}</Button>
  {/if}
{/snippet}

{#snippet sub()}
  {#if missing}
    <span>Diese Ansicht gibt es nicht.</span>
  {:else if route.seite === 'album'}
    <CodeStamp code={album.code} />
    <Chip label={album.genre} tone={chipTone(album.tone)} icon={album.icon} />
    <span><b>{album.artist}</b> · {album.year}</span>
    <span><b>{album.tracks.length}</b> Titel, <b>{formatLong(totalSecs(album.tracks))}</b></span>
  {:else if route.seite === 'kuenstler'}
    <Chip label={artist.city} icon="location-dot" />
    <span><b>{artist.albums.length}</b> Album, <b>{artist.albums.reduce((n, a) => n + a.tracks.length, 0)}</b> Titel</span>
  {:else if route.seite === 'liste'}
    {#if list.own}<Chip label="Eigene Liste" tone="messing" icon="list-check" />{/if}
    <span>{list.text}</span>
    <span><b>{list.tracks.length}</b> Titel, <b>{formatLong(totalSecs(list.tracks.map(trackOf)))}</b></span>
  {:else if route.seite === 'listen'}
    <span><b>{library.playlists.length}</b> Listen, <b>{library.playlists.reduce((n, l) => n + l.tracks.length, 0)}</b> Titel</span>
  {:else if route.seite === 'gemerkt'}
    <span><b>{library.liked.size}</b> Titel gemerkt</span>
  {:else if route.seite === 'sammlung'}
    <span><b>6</b> Alben, <b>{allRefs.length}</b> Titel, <b>{formatLong(totalSecs(allRefs.map(trackOf)))}</b></span>
  {:else if route.seite === 'start'}
    <span>Zuletzt lief <b>{player.track.title}</b> von <b>{player.track.album.artist}</b>.</span>
  {:else}
    <span>Alben, Titel und Künstler der Sammlung</span>
  {/if}
{/snippet}

{#snippet help()}
  <IconButton variant="bare" icon="circle-info" label="Hilfe zu dieser Ansicht" help onclick={() => (helpOpen = true)} />
{/snippet}

{#snippet views()}
  {#if missing}
    <ErrorPage kind="fehlt" code="404" title="Nicht gefunden" text="Diese Ansicht gibt es in der Sammlung nicht. Vielleicht wurde die Liste gelöscht.">
      {#snippet action()}<Button href={hrefFor('start')} icon="house">Zum Start</Button>{/snippet}
    </ErrorPage>
  {:else if route.seite === 'sammlung'}
    {#if phone}<Collection wide />{:else}<Overview />{/if}
  {:else if route.seite === 'album'}
    <Album {album} />
  {:else if route.seite === 'kuenstler'}
    <Artist {artist} />
  {:else if route.seite === 'listen'}
    <Playlists />
  {:else if route.seite === 'liste'}
    <Playlist {list} />
  {:else if route.seite === 'gemerkt'}
    <Liked />
  {:else if route.seite === 'suche'}
    <Search />
  {:else}
    <Home withSide={!phone} />
  {/if}
{/snippet}

{#snippet noteList()}
  {#each notes.list as note (note.id)}
    <Toast
      text={note.text}
      tone={note.tone}
      icon={note.tone === 'fehler' ? 'volume-xmark' : 'check'}
      onundo={note.undo
        ? () => {
            note.undo?.();
            notes.drop(note.id);
          }
        : undefined}
      ondismiss={() => notes.drop(note.id)}
      onexpire={() => notes.drop(note.id)}
      duration={note.tone === 'fehler' ? 0 : note.undo ? 8000 : 4500}
    />
  {/each}
{/snippet}

<AppShell form={shell.form} label={page.title} treeLabel="Sammlung" treeIcon="compact-disc" bind:treeOpen={collectionOpen} noMiddle={phone}>
  {#snippet sidebar(ctx)}
    <Sidebar
      form={ctx.form === 'tablet' ? 'tablet' : 'rechner'}
      brand={appName}
      brandHref={hrefFor('start')}
      label="Bereiche"
      items={navItems}
      value={section}
      user={listener}
      version="v{design.version}"
      status={ausgabe.stoerung ? 'last' : 'verbunden'}
      statusLabel={ausgabe.stoerung ? 'Wiedergabe ohne Ton' : 'Ton bereit'}
      ontheme={() => setTheme(isDark() ? 'light' : 'dark')}
    />
  {/snippet}
  {#snippet middleHead()}
    <Heading level={2} look={3}>Sammlung</Heading>
    <span class="font-ki-code text-ki-winzig tracking-[0.12em] text-ki-tinte-leise uppercase">{allRefs.length} Titel</span>
    <span></span>
  {/snippet}
  {#snippet middle()}
    <Collection onpick={() => (collectionOpen = false)} />
  {/snippet}
  {#snippet header(ctx)}
    {#if ctx.form === 'handy'}
      <PhoneHeader title={page.title} scrolled={ctx.scrolled} brand={page.back ? undefined : appName} back={page.back ? { label: page.back.label, href: page.back.href } : undefined}>
        {#snippet actions()}{@render help()}{/snippet}
      </PhoneHeader>
    {:else}
      <PageHeader title={page.title} {actions} {sub}>
        {#snippet crumbs()}<Breadcrumb items={page.crumbs} />{/snippet}
        {#snippet fixed()}{@render help()}{/snippet}
      </PageHeader>
    {/if}
  {/snippet}

  {#if phone}
    <div data-el="kiste/music-title-block" class="grid min-w-0 gap-3">
      <Heading level={1} class="ki-umbruch">{page.title}</Heading>
      <div class="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 text-ki-tinte-leise [&_b]:font-semibold [&_b]:text-ki-tinte-weich">{@render sub()}</div>
      <div class="flex flex-wrap gap-2 empty:hidden">{@render actions()}</div>
    </div>
  {/if}
  {@render views()}

  <!-- haftender Fuß der Hülle auf allen Geräten: Auswahlleiste beim Wählen in Eintragszeilen, darunter die Abspielleiste -->
  {#snippet footer(ctx)}
    <TrackSelection place="fuss" />
    <PlayerBar compact={ctx.form === 'handy'} onopen={() => (playingOpen = true)} />
  {/snippet}
  {#snippet toasts()}{@render noteList()}{/snippet}
  {#snippet tabbar(ctx)}
    {#if ctx.form === 'handy'}
      <TabBar
        items={tabItems}
        value={section}
        label="Hauptbereiche"
        scan={{ label: player.playing ? 'Anhalten' : 'Abspielen', icon: player.playing ? 'pause' : 'play', onclick: () => player.toggle() }}
      />
    {/if}
  {/snippet}
</AppShell>


<Drawer bind:open={playingOpen} title="Läuft gerade" backdrop>
  <div class="grid gap-4">
    <NowPlaying framed={false} onnavigate={() => (playingOpen = false)} />
    <Queue compact={!phone} framed={false} />
  </div>
</Drawer>

<Dialog bind:open={helpOpen} title="Hilfe: {appName}" size="schmal">
  <Prose>
    <p>Die Sammlung ordnet Musik wie ein Lagerbuch: jedes Album trägt einen Code, jeder Titel hat seinen Platz.</p>
    <ul>
      <li>Ein Titel in der Liste spielt ab dieser Stelle; die übrigen Titel stehen als Nächstes an.</li>
      <li>Die Leertaste hält an und spielt weiter, solange kein Feld den Fokus hat.</li>
      <li>Das Herz merkt einen Titel; jede Meldung bietet Rückgängig.</li>
    </ul>
    <p>Der Ton kommt aus einer eigenen Aufnahme; jeder Beispieltitel spielt eine andere Stelle darin.</p>
  </Prose>
  {#snippet footer()}<Button variant="primary" onclick={() => (helpOpen = false)}>Verstanden</Button>{/snippet}
</Dialog>

<Dialog bind:open={createOpen} title="Neue Liste" size="schmal" initial="[data-neue-liste]">
  <form onsubmit={create} class="grid gap-3">
    <Field label="Name der Liste" error={newError} hint="Titel legst du danach aus der Sammlung hinein.">
      <Input data-neue-liste bind:value={newTitle} placeholder="Zum Beispiel: Abendrunde" autocomplete="off" />
    </Field>
  </form>
  {#snippet footer()}
    <Button variant="quiet" onclick={() => (createOpen = false)}>Abbrechen</Button>
    <Button variant="primary" icon="plus" onclick={create}>Anlegen</Button>
  {/snippet}
</Dialog>
