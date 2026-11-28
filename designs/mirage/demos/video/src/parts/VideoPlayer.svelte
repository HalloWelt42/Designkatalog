<script>
  // Abspieler: Videofläche im Verhältnis 16:9 aus Verläufen (läuft beim Abspielen sichtbar weiter), eigene
  // Steuerleiste mit Suchleiste und Kapitelmarken, Zeit, Lautstärke, Untertitel- und Qualitätsmenü, Vollbild.
  // Vollbild füllt das Fenster (Platzhalterwirkung, Escape beendet). Die Fläche ist immer dunkel, daher die
  // Klasse "dark" am Wurzelelement: Bauteile darin zeigen ihre dunkle Gestalt.
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { HeroPlayButton, Icon, Range } from '@designkatalog/mirage';
  import { durationOf, formatClock, qualityOptions, subtitleAt, subtitleOptions } from '../data.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import { darkCover } from '../lib/theme.svelte.js';
  import { watch } from '../lib/watch.svelte.js';
  import PlayerMenu from './PlayerMenu.svelte';
  import SeekBar from './SeekBar.svelte';

  /**
   * @type {{ item: import('../data.js').Item, chapters: Array<{ at: number, title: string }>, playing?: boolean,
   *   next?: import('../data.js').Item | null }}
   */
  let { item, chapters, playing = $bindable(false), next = null } = $props();

  /** Sprungweite der Tasten Zurück und Vor in Sekunden */
  const SKIP = 10;

  let volume = $state(80);
  let muted = $state(false);
  let subtitles = $state('de');
  let quality = $state('auto');
  let full = $state(false);
  let notice = $state('');

  const duration = $derived(durationOf(item));
  const position = $derived(watch.positionOf(item.id));
  const ended = $derived(position >= duration);
  const chapter = $derived(chapters.findLast((entry) => entry.at <= position));
  const line = $derived(subtitleAt(position, subtitles));
  const qualityLabel = $derived(quality === 'auto' ? 'Automatisch (1080p)' : quality);
  const volumeIcon = $derived(muted || volume === 0 ? 'volume-xmark' : volume < 50 ? 'volume-low' : 'volume-high');

  // Zeit läuft im Sekundentakt, solange abgespielt wird; am Ende hält der Abspieler an
  $effect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      const now = watch.positionOf(item.id) + 1;
      watch.setPosition(item.id, now);
      if (now >= duration) playing = false;
    }, 1000);
    return () => clearInterval(timer);
  });

  // Kurze Einblendung nach einer Änderung (Qualität, Untertitel, Sprung)
  $effect(() => {
    if (!notice) return;
    const timer = setTimeout(() => (notice = ''), 1600);
    return () => clearTimeout(timer);
  });

  // Vollbild: Escape beendet, Seite darunter rollt nicht
  $effect(() => {
    if (!full) return;
    const onKey = (event) => event.key === 'Escape' && (full = false);
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  });

  function toggle() {
    if (ended) watch.setPosition(item.id, 0);
    playing = !playing;
    if (playing) watch.touch(item.id);
  }

  /** @param {number} secs */
  function seek(secs) {
    watch.setPosition(item.id, secs);
  }

  /** @param {number} delta */
  function skip(delta) {
    seek(position + delta);
    notice = delta > 0 ? `+${delta} s` : `${delta} s`;
  }

  /** @param {KeyboardEvent} event */
  function keydown(event) {
    const target = /** @type {HTMLElement} */ (event.target);
    if (target.closest('[role="menu"]')) return;
    const onRange = target instanceof HTMLInputElement;
    const key = event.key.toLowerCase();
    if (key === 'k' || (key === ' ' && !target.closest('button'))) toggle();
    else if (key === 'j' || (key === 'arrowleft' && !onRange)) skip(-SKIP);
    else if (key === 'l' || (key === 'arrowright' && !onRange)) skip(SKIP);
    else if (key === 'm') muted = !muted;
    else if (key === 'f') full = !full;
    else if (key === 'c') subtitles = subtitles === 'aus' ? 'de' : 'aus';
    else return;
    event.preventDefault();
  }

  // Unter 19rem Spielerbreite (große Schrift am Telefon) etwas kleinere Tasten, Stummtaste und Gesamtdauer
  // weichen, damit die Leiste einzeilig bleibt und nicht über das Bild wächst
  const control =
    'size-11 shrink-0 place-items-center rounded-full text-white transition duration-200 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-violet-300 sm:size-10 @max-[19rem]/player:size-10';
</script>

<!-- svelte-ignore a11y_no_static_element_interactions (Tastenkürzel für die Bedienelemente darin) -->
<div
  data-el="mirage/video-player"
  class={['dark text-white', full ? 'fixed inset-0 z-60 flex items-center justify-center bg-black' : 'relative z-30']}
  onkeydown={keydown}
>
  <div class={['group/player @container/player relative isolate mx-auto aspect-video w-full bg-black', full ? 'max-h-dvh max-w-[calc(100dvh*16/9)]' : 'sm:rounded-2xl sm:shadow-xl sm:shadow-black/20']}>
    <!-- Bildfläche -->
    <div class={['absolute inset-0 -z-10 overflow-hidden', !full && 'sm:rounded-2xl']} aria-hidden="true">
      <div class={['absolute inset-0 transition duration-500', quality === '480p' && 'blur-[2px]', quality === '720p' && 'blur-[0.5px]']} style:background={darkCover(`${item.id}-${chapter?.at ?? 0}`)}><Bild bild={bildFuer(item.id)} eager /></div>
      <div class={['scene absolute -inset-1/4 opacity-50 mix-blend-soft-light', playing && 'is-playing']} style:background={darkCover(`${item.id}-szene`)}></div>
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(0_0_0/0.55))]"></div>
    </div>

    <!-- Klickfläche: Abspielen und Anhalten -->
    <button type="button" class={['group absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-violet-300', !full && 'sm:rounded-2xl']} aria-label={playing ? 'Anhalten' : 'Abspielen'} onclick={toggle}>
      {#if !playing && !ended}
        <HeroPlayButton size="lg" />
      {/if}
    </button>

    <!-- Kopf: Titel und Kapitel (unter 19rem Spielerbreite ausgeblendet, sonst überdeckt ihn der Untertitel;
         Titel und Kapitel stehen ohnehin unter dem Spieler) -->
    <div class={['pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b @max-[19rem]/player:hidden from-black/60 to-transparent px-4 pt-3 pb-10 transition duration-300 sm:px-5 sm:pt-4', !full && 'sm:rounded-t-2xl', playing ? 'opacity-0 group-hover/player:opacity-100 group-focus-within/player:opacity-100' : 'opacity-100']}>
      <p class="truncate text-sm font-semibold sm:text-base">{item.title}{#if item.episode}<span class="font-normal text-white/70"> · {item.episode}</span>{/if}</p>
      <p class="truncate text-xs text-white/70 sm:text-sm">{chapter?.title}</p>
    </div>

    {#if notice}
      <div class="pointer-events-none absolute top-3 right-3 rounded-lg bg-black/60 px-3 py-1.5 text-xs font-medium ring-1 ring-white/10 backdrop-blur-sm sm:top-4 sm:right-4" aria-live="polite">{notice}</div>
    {/if}

    {#if ended}
      <div class="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/50 px-4 text-center backdrop-blur-xs">
        <p class="text-sm text-white/80">Zu Ende gesehen</p>
        <div class="flex flex-wrap justify-center gap-2">
          <button type="button" onclick={toggle} class="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/15 px-4 text-sm font-medium ring-1 ring-white/20 backdrop-blur-sm hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-violet-300">
            <Icon name="rotate-left" />Nochmal
          </button>
          {#if next}
            <a href={hrefFor('abspielen', next.id)} class="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-black hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-violet-300">
              <Icon name="forward-step" />Als Nächstes: {next.title}
            </a>
          {/if}
        </div>
      </div>
    {/if}

    <!-- Untertitel -->
    {#if line && !ended}
      <p class="pointer-events-none absolute inset-x-4 bottom-[6.25rem] text-center sm:bottom-24" aria-live="off">
        <span class="rounded-md bg-black/65 box-decoration-clone px-2 py-0.5 text-sm leading-relaxed sm:text-lg lg:text-xl">{line}</span>
      </p>
    {/if}

    <!-- Steuerleiste -->
    <div class={['absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-2 pt-8 pb-1 transition duration-300 sm:px-4 sm:pb-2', !full && 'sm:rounded-b-2xl', playing ? 'opacity-0 group-hover/player:opacity-100 group-focus-within/player:opacity-100 pointer-coarse:opacity-100' : 'opacity-100']}>
      <div class="px-1 sm:px-0">
        <SeekBar {position} {duration} {chapters} onseek={seek} />
      </div>
      <div class="flex flex-wrap items-center gap-0.5 sm:gap-1">
        <button type="button" class={['grid', control]} aria-label={playing ? 'Anhalten' : 'Abspielen'} title={playing ? 'Anhalten (K)' : 'Abspielen (K)'} onclick={toggle}>
          <Icon name={playing ? 'pause' : 'play'} class="text-lg" />
        </button>
        <button type="button" class={[control, 'hidden sm:grid']} aria-label="{SKIP} Sekunden zurück" title="{SKIP} Sekunden zurück (J)" onclick={() => skip(-SKIP)}>
          <Icon name="rotate-left" />
        </button>
        <button type="button" class={[control, 'hidden sm:grid']} aria-label="{SKIP} Sekunden vor" title="{SKIP} Sekunden vor (L)" onclick={() => skip(SKIP)}>
          <Icon name="rotate-right" />
        </button>
        <div class="group/vol flex items-center @max-[19rem]/player:hidden">
          <button type="button" class={['grid', control]} aria-pressed={muted} aria-label={muted ? 'Ton an' : 'Stumm'} title={muted ? 'Ton an (M)' : 'Stumm (M)'} onclick={() => (muted = !muted)}>
            <Icon name={volumeIcon} fixed />
          </button>
          <div class="hidden w-24 pr-2 md:block">
            <Range bind:value={volume} showValue={false} aria-label="Lautstärke" oninput={() => (muted = false)} />
          </div>
        </div>
        <p class="ml-1 text-xs whitespace-nowrap text-white/90 tabular-nums sm:text-sm">
          {formatClock(position)}<span class="text-white/50 @max-[19rem]/player:hidden"> / {formatClock(duration)}</span>
        </p>
        <span class="grow"></span>
        <PlayerMenu
          label="Untertitel"
          icon="closed-captioning"
          options={subtitleOptions}
          value={subtitles}
          active={subtitles !== 'aus'}
          buttonClass="size-11 sm:size-10 @max-[19rem]/player:size-10"
          onchange={(value) => {
            subtitles = value;
            notice = `Untertitel: ${subtitleOptions.find((o) => o.value === value)?.label}`;
          }}
        />
        <PlayerMenu
          label="Qualität"
          icon="gear"
          options={qualityOptions}
          value={quality}
          buttonClass="size-11 sm:size-10 @max-[19rem]/player:size-10"
          onchange={(value) => {
            quality = value;
            notice = `Qualität: ${value === 'auto' ? 'Automatisch (1080p)' : value}`;
          }}
        />
        <button type="button" class={['grid', control]} aria-pressed={full} aria-label={full ? 'Vollbild beenden' : 'Vollbild'} title={full ? 'Vollbild beenden (F)' : 'Vollbild (F)'} onclick={() => (full = !full)}>
          <Icon name={full ? 'compress' : 'expand'} />
        </button>
      </div>
    </div>
  </div>
</div>
<p class="sr-only" aria-live="polite">{playing ? 'Wiedergabe läuft' : 'Angehalten'}, Qualität {qualityLabel}</p>

<style>
  .scene {
    transform: translate3d(0, 0, 0);
  }
  .is-playing {
    animation: scene-move 14s ease-in-out infinite alternate;
  }
  @keyframes scene-move {
    0% {
      transform: translate3d(-4%, 2%, 0) scale(1);
    }
    100% {
      transform: translate3d(5%, -3%, 0) scale(1.08);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .is-playing {
      animation: none;
    }
  }
</style>
