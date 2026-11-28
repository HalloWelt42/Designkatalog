<script>
  // Startansicht: Begrüßung, zuletzt gehört, neu erschienenes Album, Alben für dich, Wiedergabelisten.
  import { Bild } from '@designkatalog/demo-kit';
  import { titelbild } from '@designkatalog/demo-content';
  import { Avatar, Button, Eyebrow, GlowBlob, ToggleButton } from '@designkatalog/mirage';
  import { albumById, albumRefs, albums, featured, greeting, listener, recent } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import AlbumCard from '../parts/AlbumCard.svelte';
  import Cover from '../parts/Cover.svelte';
  import RecentTile from '../parts/RecentTile.svelte';
  import SectionHead from '../parts/SectionHead.svelte';

  const today = new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  const hello = `${greeting()}, ${listener.name.split(' ')[0]}`;

  const tiles = $derived(
    recent.map((entry) => {
      if (entry.kind === 'album') {
        const album = albumById(entry.id);
        return { key: entry.id, href: hrefFor('album', entry.id), title: album.title, kind: `Album · ${album.artist}`, refs: albumRefs(album) };
      }
      const list = library.playlist(entry.id);
      return { key: entry.id, href: hrefFor('liste', entry.id), title: list.title, kind: `Liste · ${list.tracks.length} Titel`, refs: list.tracks };
    }),
  );

  const feature = albumById(featured.album);
  const featureRefs = albumRefs(feature);
  const featureActive = $derived(player.holds(featureRefs));
</script>

<div data-el="mirage/music-home" class="flex flex-col gap-10 md:@min-[40rem]/app:gap-12">
  <header class="relative isolate flex items-start justify-between gap-4">
    <!-- Titelbild der Seite dezent hinter dem Gruß, nach unten ausgeblendet, damit der Text lesbar bleibt -->
    <div class="pointer-events-none absolute -inset-x-2 -top-4 -z-10 h-40 overflow-hidden rounded-2xl opacity-25 mask-b-from-10% dark:opacity-20" aria-hidden="true">
      <Bild bild={titelbild('mirage', 'music')} alt="" eager />
    </div>
    <div>
      <p class="text-sm text-gray-500 capitalize dark:text-zinc-400">{today}</p>
      <h1 class="mt-1 text-3xl font-bold text-gray-800 sm:text-4xl dark:text-white">{hello}</h1>
    </div>
    <Avatar name={listener.name} size="sm" tone="cyan" class="md:@min-[40rem]/app:hidden" />
  </header>

  <section aria-labelledby="zuletzt">
    <h2 id="zuletzt" class="sr-only">Zuletzt gehört</h2>
    <ul class="grid grid-cols-2 gap-2 sm:gap-3 @3xl:grid-cols-3">
      {#each tiles as tile (tile.key)}
        <li>
          <RecentTile
            href={tile.href}
            seed={tile.key}
            title={tile.title}
            kind={tile.kind}
            active={player.holds(tile.refs)}
            playing={player.holds(tile.refs) && player.playing}
            onplay={() => player.toggleList(tile.refs)}
          />
        </li>
      {/each}
    </ul>
  </section>

  <section data-el="mirage/music-feature" aria-labelledby="neu" class="relative isolate overflow-hidden rounded-2xl bg-gray-200/60 p-6 sm:p-8 dark:bg-mirage">
    <GlowBlob tone="violet" size={60} blur={100} class="-top-24 -right-16 -z-10" />
    <GlowBlob tone="cyan" size={40} blur={80} class="-bottom-20 left-1/3 -z-10" />
    <div class="flex flex-col gap-6 @lg:flex-row @lg:items-center @lg:gap-8">
      <a href={hrefFor('album', feature.id)} class="w-40 shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400/70 @3xl:w-48 @4xl:w-56" aria-label="Album {feature.title} öffnen">
        <Cover seed={feature.id} class="aspect-square w-full rounded-xl shadow-xl shadow-black/10 dark:shadow-none" />
      </a>
      <div class="min-w-0">
        <Eyebrow variant="caps">Neu erschienen</Eyebrow>
        <h2 id="neu" class="mt-2 text-2xl font-semibold tracking-tight text-gray-800 @xl:text-3xl dark:text-white">{feature.title}</h2>
        <p class="mt-1 text-sm text-gray-600 dark:text-zinc-400">{feature.artist} · {feature.genre} · {feature.year}</p>
        <p class="mt-4 max-w-xl text-base/relaxed text-pretty text-gray-600 dark:text-zinc-400">{featured.text}</p>
        <div class="mt-6 flex flex-wrap items-center gap-3">
          <Button variant="contrast" shape="pill" icon={featureActive && player.playing ? 'pause' : 'play'} onclick={() => player.toggleList(featureRefs)}>
            {featureActive && player.playing ? 'Anhalten' : featureActive ? 'Fortsetzen' : 'Abspielen'}
          </Button>
          <ToggleButton shape="pill" icon="plus" iconPressed="check" pressed={library.savedAlbums.has(feature.id)} onchange={() => library.toggleSaved(feature.id)} class="min-h-11">
            {library.savedAlbums.has(feature.id) ? 'In der Bibliothek' : 'Zur Bibliothek'}
          </ToggleButton>
        </div>
      </div>
    </div>
  </section>

  <section aria-labelledby="alben" class="flex flex-col gap-4">
    <SectionHead id="alben" title="Alben für dich" href={hrefFor('bibliothek')} />
    <ul class="grid grid-cols-2 gap-3 sm:gap-4 @lg:grid-cols-3 @3xl:grid-cols-4 @5xl:grid-cols-5">
      {#each albums as album (album.id)}
        {@const refs = albumRefs(album)}
        <li>
          <AlbumCard
            href={hrefFor('album', album.id)}
            seed={album.id}
            title={album.title}
            subtitle="{album.artist} · {album.year}"
            active={player.holds(refs)}
            playing={player.holds(refs) && player.playing}
            onplay={() => player.toggleList(refs)}
          />
        </li>
      {/each}
    </ul>
  </section>

  <section aria-labelledby="listen" class="flex flex-col gap-4">
    <SectionHead id="listen" title="Deine Wiedergabelisten" href={hrefFor('listen')} />
    <ul class="grid grid-cols-2 gap-3 sm:gap-4 @lg:grid-cols-3 @3xl:grid-cols-4 @5xl:grid-cols-5">
      {#each library.playlists as list (list.id)}
        <li>
          <AlbumCard
            href={hrefFor('liste', list.id)}
            seed={list.id}
            title={list.title}
            subtitle="{list.tracks.length} Titel"
            active={player.holds(list.tracks)}
            playing={player.holds(list.tracks) && player.playing}
            onplay={() => player.toggleList(list.tracks)}
          />
        </li>
      {/each}
    </ul>
  </section>
</div>
