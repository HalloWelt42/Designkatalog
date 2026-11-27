<script>
  // Spielkachel der Bibliothek: Titelbild als CSS-Verlauf, Genre als Glasmarke, Merken-Taste, Titel,
  // Spielzeit und Bewertung, schmaler Fortschrittsbalken. Die ganze Kachel führt zur Spielansicht.
  import { Badge, IconButton, Icon, Progress, LiveDot } from '@designkatalog/mirage';
  import { cover } from '../lib/theme.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { favorite, session } from '../lib/store.svelte.js';
  import { lastPlayedLabel } from '../data.js';

  /** @type {{ game: ReturnType<typeof import('../data.js').gameById> }} */
  let { game } = $props();

  const liked = $derived(favorite.has(game.id));
  const running = $derived(session.isRunning(game.id));
</script>

<article
  data-el="mirage/gaming-game-tile"
  class="group relative flex flex-col rounded-2xl bg-gray-100 p-2 ring-1 ring-transparent transition duration-300 hover:bg-gray-200/70 hover:ring-black/10 sm:p-2.5 dark:bg-mirage dark:hover:bg-haiti dark:hover:ring-cloud/70"
>
  <div class="relative aspect-[4/5] overflow-hidden rounded-xl">
    <div
      class="absolute inset-0 transition duration-500 will-change-transform motion-safe:group-hover:scale-105"
      style:background={cover(game.id)}
      aria-hidden="true"
    ></div>
    <div class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent" aria-hidden="true"></div>
    <div class="absolute top-2 left-2 flex flex-wrap gap-1.5">
      <Badge variant="glass">{game.genre}</Badge>
    </div>
    {#if running}
      <span class="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
        <LiveDot /> Läuft
      </span>
    {:else if game.progress === 100}
      <span class="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
        <Icon name="trophy" class="text-[0.7rem] text-amber-300" /> Durchgespielt
      </span>
    {/if}
  </div>

  <div class="flex grow flex-col px-1.5 pt-3 pb-1.5">
    <h3 class="line-clamp-2 text-sm font-semibold text-gray-900 sm:text-base dark:text-white">
      <a href={href('spiel', game.id)} class="rounded after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-violet-400/70">
        {game.title}
      </a>
    </h3>
    <p class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-gray-500 dark:text-gray-400">
      <span class="inline-flex items-center gap-1"><Icon name="star" class="text-[0.65rem] text-amber-500 dark:text-amber-400" />{game.rating.toLocaleString('de-DE')}</span>
      <span>{game.hours} h</span>
      <span class="hidden 2xs:inline">{lastPlayedLabel(game.daysAgo)}</span>
    </p>
    <div class="mt-auto pt-3">
      <Progress value={game.progress} tone={game.progress === 100 ? 'emerald' : 'violet'} size="sm" label="" />
    </div>
  </div>

  <IconButton
    label={liked ? `${game.title} nicht mehr merken` : `${game.title} merken`}
    icon="heart"
    iconVariant={liked ? 'solid' : 'regular'}
    variant="glass"
    size="md"
    shape="round"
    aria-pressed={liked}
    class={["absolute! top-3.5 right-3.5 z-10 size-11! sm:top-4 sm:right-4 sm:size-10!", liked && "text-rose-300!"]}
    onclick={() => favorite.toggle(game.id)}
  />
</article>
