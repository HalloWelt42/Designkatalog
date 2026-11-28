<script>
  // Kopf der Spielansicht: Titelbild über die volle Breite mit Lichtlinien und Leuchtflecken, Genre und
  // Schlagworte, großer Titel, Bewertung, Spielerzahl, Spielen-Knopf (startet und beendet die Sitzung),
  // Merken und Link kopieren; rechts (am Telefon darunter) eine Glaskarte mit Fortschritt und Zahlen.
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { Badge, ButtonGlow, IconButton, Icon, LiveDot, Progress, GlowBlob, LightBeams } from '@designkatalog/mirage';
  import { cover } from '../lib/theme.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { session, togglePlay, favorite, toasts } from '../lib/store.svelte.js';
  import { achievementsFor, formatClock } from '../data.js';

  /** @type {{ game: ReturnType<typeof import('../data.js').gameById> }} */
  let { game } = $props();

  const running = $derived(session.isRunning(game.id));
  const liked = $derived(favorite.has(game.id));
  const list = $derived(achievementsFor(game.id));
  const doneCount = $derived(list.filter((a) => a.done).length);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(location.href);
      toasts.push({ tone: 'success', title: 'Link kopiert', text: game.title, duration: 2500 });
    } catch {
      toasts.push({ tone: 'warning', title: 'Kopieren nicht möglich', text: 'Der Browser erlaubt keinen Zugriff auf die Zwischenablage.' });
    }
  }
</script>

<header
  data-el="mirage/gaming-game-hero"
  class="relative isolate overflow-hidden rounded-2xl bg-gray-100 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10"
>
  <div class="absolute inset-0 -z-20" style:background={cover(game.id)} aria-hidden="true"><Bild bild={bildFuer(game.id)} eager /></div>
  <div
    class="absolute inset-0 -z-10 bg-gradient-to-t from-gray-100 via-gray-100/80 to-gray-100/0 dark:from-mirage dark:via-mirage/80 dark:to-mirage/0"
    aria-hidden="true"
  ></div>
  <GlowBlob tone="violet" size={100} blur={150} class="-bottom-40 left-1/4 -z-10 opacity-80" drift={{ x: 60, y: -10, duration: 8 }} />
  <GlowBlob tone="cyan" size={60} blur={100} class="-top-20 -right-10 -z-10 opacity-60" />
  <LightBeams corner="top-right" count={44} />
  <LightBeams corner="bottom-left" count={24} class="opacity-60" />

  <div class="px-5 pt-5 sm:px-8 sm:pt-7 lg:px-10">
    <a
      href={href('start', '', 'bibliothek')}
      class="group inline-flex min-h-11 items-center gap-2 rounded-full bg-white/60 px-4 text-sm text-gray-700 backdrop-blur-sm transition duration-200 hover:bg-white/80 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 dark:bg-black/40 dark:text-zinc-300 dark:hover:bg-black/60 dark:hover:text-white"
    >
      <Icon name="arrow-left" class="text-[0.75rem] transition duration-200 motion-safe:group-hover:-translate-x-0.5" />
      Bibliothek
    </a>
  </div>

  <div class="grid grid-cols-1 items-end gap-6 px-5 pt-28 pb-6 sm:px-8 sm:pt-36 sm:pb-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:px-10 lg:pt-44 lg:pb-10">
    <div class="min-w-0">
      <div class="flex flex-wrap items-center gap-2">
        <Badge variant="category" icon="gamepad">{game.genre}</Badge>
        {#each game.tags as tag (tag)}
          <Badge variant="neutral">{tag}</Badge>
        {/each}
      </div>
      <h1 class="mt-4 text-4xl font-bold tracking-tighter text-gray-900 sm:text-6xl lg:text-7xl dark:text-white">{game.title}</h1>
      <p class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-gray-600 dark:text-zinc-400">
        <span class="inline-flex items-center gap-1.5"><Icon name="star" class="text-[0.75rem] text-amber-500 dark:text-amber-400" />{game.rating.toLocaleString('de-DE')} von 5</span>
        <span class="inline-flex items-center gap-1.5"><Icon name="user-group" class="text-[0.75rem]" />{game.players === '1' ? 'Einzelspiel' : `${game.players} Spielende`}</span>
        <span class="inline-flex items-center gap-1.5"><Icon name="book-open" class="text-[0.75rem]" />{game.chapter}</span>
      </p>

      <div class="mt-6 flex flex-wrap items-center gap-3">
        <ButtonGlow size="lg" onclick={() => togglePlay(game.id)} aria-pressed={running} class="min-w-[min(11rem,100%)]! justify-center">
          <span class="inline-flex items-center gap-2.5 text-base text-gray-900 dark:text-white">
            {#if running}<LiveDot />{:else}<Icon name="play" class="text-[0.9rem]" />{/if}
            {running ? `Anhalten ${formatClock(session.elapsed)}` : 'Spielen'}
          </span>
        </ButtonGlow>
        <IconButton
          label={liked ? 'Nicht mehr merken' : 'Merken'}
          icon="heart"
          iconVariant={liked ? 'solid' : 'regular'}
          variant="soft"
          size="lg"
          shape="round"
          aria-pressed={liked}
          class={liked ? 'text-rose-500! dark:text-rose-400!' : ''}
          onclick={() => favorite.toggle(game.id)}
        />
        <IconButton label="Link kopieren" icon="link" variant="soft" size="lg" shape="round" onclick={copyLink} />
      </div>
    </div>

    <div class="rounded-2xl bg-white/60 p-5 ring-1 ring-white/60 backdrop-blur-2xl dark:bg-black/40 dark:ring-white/10">
      <Progress value={game.progress} tone={game.progress === 100 ? 'emerald' : 'violet'} label="Fortschritt" showValue />
      <dl class="mt-4 grid grid-cols-3 gap-2 text-center">
        <div class="rounded-xl bg-white/60 px-2 py-2.5 dark:bg-slate-950/30">
          <dt class="text-xs text-gray-500 dark:text-gray-400">Spielzeit</dt>
          <dd class="font-semibold text-gray-900 tabular-nums dark:text-white">{game.hours} h</dd>
        </div>
        <div class="rounded-xl bg-white/60 px-2 py-2.5 dark:bg-slate-950/30">
          <dt class="text-xs text-gray-500 dark:text-gray-400">Erfolge</dt>
          <dd class="font-semibold text-gray-900 tabular-nums dark:text-white">{doneCount}/{list.length}</dd>
        </div>
        <div class="rounded-xl bg-white/60 px-2 py-2.5 dark:bg-slate-950/30">
          <dt class="text-xs text-gray-500 dark:text-gray-400">Wertung</dt>
          <dd class="font-semibold text-gray-900 tabular-nums dark:text-white">{game.rating.toLocaleString('de-DE')}</dd>
        </div>
      </dl>
    </div>
  </div>
</header>
