<script>
  // Weiterspielen: großer Kopf der Startansicht mit Titelbild, Leuchtflecken und Lichtlinien,
  // Fortschritt, Leuchtring-Knopf (startet und beendet die Sitzung mit laufender Uhr) und rechts
  // einer Glaskarte mit dem nächsten Erfolg und Freunden im selben Spiel.
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { ButtonGlow, Button, Progress, Icon, LiveDot, GlowBlob, LightBeams, AvatarGroup } from '@designkatalog/mirage';
  import { cover } from '../lib/theme.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { session, togglePlay } from '../lib/store.svelte.js';
  import { achievementsFor, friendsPlaying, lastPlayedLabel, rarityLabel, toneFor, formatClock } from '../data.js';

  /** @type {{ game: ReturnType<typeof import('../data.js').gameById>, class?: string }} */
  let { game, class: className = '' } = $props();

  const running = $derived(session.isRunning(game.id));
  const list = $derived(achievementsFor(game.id));
  const doneCount = $derived(list.filter((a) => a.done).length);
  // nächstes Ziel: der häufigste noch gesperrte Erfolg
  const nextGoal = $derived(list.filter((a) => !a.done).sort((a, b) => b.rarity - a.rarity)[0]);
  const crew = $derived(friendsPlaying(game.id).map((f) => ({ name: f.person.name, tone: toneFor(f.id) })));
</script>

<section
  data-el="mirage/gaming-continue"
  aria-labelledby="weiterspielen-title"
  class={['relative isolate overflow-hidden rounded-2xl bg-gray-100 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10', className]}
>
  <div class="absolute inset-0 -z-20" style:background={cover(game.id)} aria-hidden="true"><Bild bild={bildFuer(game.id)} eager /></div>
  <div
    class="absolute inset-0 -z-10 bg-gradient-to-t from-gray-100 via-gray-100/85 to-gray-100/10 lg:bg-gradient-to-r lg:via-gray-100/70 lg:to-transparent dark:from-mirage dark:via-mirage/85 dark:to-mirage/10 dark:lg:via-mirage/70 dark:lg:to-transparent"
    aria-hidden="true"
  ></div>
  <GlowBlob tone="violet" size={70} blur={100} class="-bottom-24 -left-20 -z-10" drift={{ x: 40, y: -20, duration: 7 }} />
  <GlowBlob tone="cyan" size={60} blur={100} class="-top-24 right-10 -z-10 opacity-70" drift={{ x: -30, y: 25, duration: 9 }} />
  <LightBeams corner="top-right" count={36} class="opacity-70" />

  <div class="grid grid-cols-1 min-h-[22rem] items-end gap-6 p-6 sm:min-h-[24rem] sm:p-8 lg:min-h-[26rem] lg:grid-cols-[minmax(0,1fr)_17rem] lg:p-10 xl:grid-cols-[minmax(0,1fr)_19rem]">
    <div class="min-w-0">
      <p class="inline-flex items-center gap-2 text-sm font-medium tracking-wider text-violet-700 uppercase dark:text-violet-300">
        {#if running}<LiveDot /> Läuft seit {formatClock(session.elapsed)}{:else}<Icon name="clock-rotate-left" class="text-[0.8rem]" /> Weiterspielen{/if}
      </p>
      <h2 id="weiterspielen-title" class="mt-3 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl xl:text-6xl dark:text-white">{game.title}</h2>
      <p class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600 dark:text-zinc-400">
        <span>{game.chapter}</span>
        <span>Zuletzt {lastPlayedLabel(game.daysAgo)}</span>
        <span class="tabular-nums">{game.hours} h gespielt</span>
      </p>
      <p class="mt-3 line-clamp-2 max-w-xl text-pretty text-gray-600 dark:text-zinc-400">{game.text}</p>

      <div class="mt-5 max-w-md">
        <Progress value={game.progress} tone="violet" label="Fortschritt" showValue />
      </div>

      <div class="mt-6 flex flex-wrap items-center gap-3">
        <ButtonGlow size="lg" onclick={() => togglePlay(game.id)} aria-pressed={running}>
          <span class="inline-flex items-center gap-2.5 text-gray-900 dark:text-white">
            <Icon name={running ? 'stop' : 'play'} class="text-[0.9rem]" />
            {running ? 'Anhalten' : 'Weiterspielen'}
          </span>
        </ButtonGlow>
        <Button variant="secondary" shape="pill" href={href('spiel', game.id)} arrow>Details</Button>
      </div>
    </div>

    <aside
      class="hidden rounded-2xl bg-white/55 p-5 ring-1 ring-white/60 backdrop-blur-2xl sm:block dark:bg-black/40 dark:ring-white/10"
      aria-label="Nächstes Ziel"
    >
      <p class="text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">Nächstes Ziel</p>
      {#if nextGoal}
        <div class="mt-3 flex items-start gap-3">
          <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-700 ring-1 ring-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-400/20">
            <Icon name="lock" class="text-[0.95rem]" />
          </span>
          <div class="min-w-0">
            <p class="font-semibold text-gray-900 dark:text-white">{nextGoal.title}</p>
            <p class="text-sm text-gray-600 dark:text-zinc-400">{nextGoal.text}</p>
            <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">{rarityLabel(nextGoal.rarity).text} · {nextGoal.rarity.toLocaleString('de-DE')} % haben ihn</p>
          </div>
        </div>
      {/if}
      <div class="mt-4 flex items-center justify-between gap-3 border-t border-black/10 pt-4 dark:border-white/10">
        <div>
          <p class="text-xs text-gray-500 dark:text-gray-400">Erfolge</p>
          <p class="font-semibold text-gray-900 tabular-nums dark:text-white">{doneCount} von {list.length}</p>
        </div>
        {#if crew.length}
          <div class="text-right">
            <p class="mb-1 text-xs text-gray-500 dark:text-gray-400">Freunde hier</p>
            <AvatarGroup people={crew} size="xs" />
          </div>
        {/if}
      </div>
    </aside>
  </div>
</section>
