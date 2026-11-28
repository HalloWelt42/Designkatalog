<script>
  // Kopf des Leitstands: Missionsname, Phase mit Schrittfolge (ab md), laufende Missionszeit (T+, jede Sekunde),
  // Countdown zum nächsten Ereignis mit Halten und Fortsetzen, die beiden folgenden Ereignisse und aktive Alarme
  // (am Telefon das Wichtigste zuerst). Hintergrund aus Zeichenblatt-Raster, Lichtlinien und Leuchtfleck.
  import { Bild } from '@designkatalog/demo-kit';
  import { titelbild } from '@designkatalog/demo-content';
  import { Badge, Button, Icon, LiveDot, Stepper, BlueprintGrid, LightBeams, GlowBlob } from '@designkatalog/mirage';
  import { mission } from '@designkatalog/demo-content';
  import { missionState, toggleHold } from '../lib/mission.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { phases, currentPhase, formatMet, formatClock, formatValue, statusText } from '../data.js';
  import { PILL } from '../lib/status.js';

  const next = $derived(missionState.next);
  const remaining = $derived(next ? next.at - missionState.met : 0);
  const later = $derived(missionState.upcoming.slice(1, 3));
  const alarms = $derived(missionState.alarms);
</script>

<section
  data-el="mirage/mission-header"
  aria-labelledby="mission-title"
  class="relative isolate overflow-hidden rounded-2xl bg-gray-100 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10"
>
  <!-- Titelbild der Mission dezent im Hintergrund, zur Textseite hin ausgeblendet, damit alles lesbar bleibt -->
  <div class="pointer-events-none absolute inset-0 -z-20 opacity-25 mask-l-from-30% dark:opacity-35" aria-hidden="true">
    <Bild bild={titelbild('mirage', 'mission')} alt="" eager />
  </div>
  <BlueprintGrid guides={false} class="-z-10" />
  <LightBeams corner="top-right" count={40} />
  <GlowBlob tone="cyan" size={70} blur={100} class="-top-32 left-1/3 -z-10 opacity-60" />

  <div class="grid grid-cols-1 gap-5 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-8 xl:p-7">
    <div class="min-w-0">
      <div class="flex flex-wrap items-center gap-2">
        <Badge variant="live">Live</Badge>
        <span class="text-sm text-gray-500 dark:text-gray-400">Phase {currentPhase + 1} von {phases.length}</span>
      </div>
      <h1 id="mission-title" class="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">{mission.name}</h1>
      <p class="mt-1 text-gray-600 dark:text-zinc-400">{mission.phase}</p>
      <Stepper steps={phases} current={currentPhase} label="Missionsphasen" class="mt-5 hidden md:block lg:hidden xl:block" />
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:w-[34rem] xl:w-[38rem]">
      <div class="rounded-xl bg-white/60 p-4 ring-1 ring-black/5 dark:bg-slate-950/40 dark:ring-white/10">
        <p class="text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">Missionszeit</p>
        <p class="mt-1 font-mono text-2xl font-bold text-gray-900 tabular-nums sm:text-3xl dark:text-white" aria-live="off">{formatMet(missionState.met)}</p>
        <p class="mt-1 flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400"><LiveDot /> Tage:Stunden:Minuten:Sekunden</p>
      </div>
      <div
        class={[
          'rounded-xl p-4 ring-1',
          missionState.holding
            ? 'bg-amber-50 ring-amber-300/70 dark:bg-amber-900/20 dark:ring-amber-400/30'
            : 'bg-white/60 ring-black/5 dark:bg-slate-950/40 dark:ring-white/10',
        ]}
      >
        <div class="flex flex-wrap items-start justify-between gap-2">
          <p class="grow basis-0 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">{missionState.holding ? 'Gehalten' : 'Nächstes Ereignis'}</p>
          {#if next}
            <Button variant="soft" size="sm" shape="pill" icon={missionState.holding ? 'play' : 'pause'} onclick={toggleHold} class="-mt-1.5 -mr-1.5 min-h-11 sm:min-h-9">
              {missionState.holding ? 'Fortsetzen' : 'Halten'}
            </Button>
          {/if}
        </div>
        {#if next}
          <p class={['font-mono text-2xl font-bold tabular-nums sm:text-3xl', missionState.holding ? 'text-amber-700 dark:text-amber-300' : 'text-cyan-700 dark:text-cyan-300']}>T-{formatClock(remaining)}</p>
          <p class="mt-1 truncate text-xs text-gray-600 dark:text-zinc-400">{next.title}</p>
        {:else}
          <p class="mt-1 text-sm text-gray-600 dark:text-zinc-400">Kein Ereignis geplant</p>
        {/if}
      </div>
      {#if later.length}
        <ul class="flex flex-col gap-1 text-xs text-gray-500 sm:col-span-2 sm:flex-row sm:gap-5 dark:text-gray-400" aria-label="Danach">
          {#each later as event (event.id)}
            <li class="flex items-center gap-2"><Icon name="clock" class="text-[0.7rem] opacity-60" />{event.title}<span class="font-mono tabular-nums">T-{formatClock(event.at - missionState.met)}</span></li>
          {/each}
        </ul>
      {/if}
    </div>
  </div>

  {#if alarms.length}
    <div class="border-t border-black/5 bg-amber-50/70 px-5 py-3 sm:px-6 dark:border-white/10 dark:bg-amber-500/5" role="status">
      <ul class="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
        {#each alarms as alarm (alarm.id)}
          <!-- bei großer Schrift auf schmalem Schirm rücken Zustand und Pfeil in eine zweite Zeile -->
          <li>
            <a href={href('telemetrie', alarm.id)} class="group inline-flex min-h-11 max-w-full items-center gap-x-2.5 gap-y-1 rounded-lg text-sm schrift-gross:flex-wrap sm:min-h-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70">
              <Icon name="triangle-exclamation" class={alarm.status === 'crit' ? 'text-red-500' : 'text-amber-500'} />
              <span class="font-medium text-gray-900 dark:text-white">{alarm.label}</span>
              <span class="font-mono text-gray-700 tabular-nums dark:text-zinc-300">{formatValue(alarm, alarm.current)} {alarm.unit}</span>
              <span class={['rounded-full px-2 py-0.5 text-xs font-medium', PILL[alarm.status]]}>{statusText[alarm.status]}</span>
              <Icon name="arrow-right" class="text-[0.7rem] text-gray-400 transition motion-safe:group-hover:translate-x-0.5" />
            </a>
          </li>
        {/each}
      </ul>
    </div>
  {/if}
</section>
