<script>
  // Seitenteil mirage/social-audio-tile - Tonstück als Kachel: runde Abspieltaste, Titel, laufende Zeit und Wellenform.
  // Die Wellenform ist zugleich Schieberegler (Klick springt, Pfeiltasten fünf Sekunden). Spielt nur im Speicher.
  import { IconButton } from '@designkatalog/mirage';
  import { waveform, formatTime } from '@designkatalog/demo-content';
  import { FOCUS } from '../lib/classes.js';

  /** @type {{ seed: string, title: string, secs: number, artist: string, class?: string }} */
  let { seed, title, secs, artist, class: className = '' } = $props();

  const TICK = 250;
  let playing = $state(false);
  let elapsed = $state(0);
  const bars = $derived(waveform(seed, 56));
  const progress = $derived(elapsed / secs);

  $effect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      elapsed = Math.min(secs, elapsed + TICK / 1000);
      if (elapsed >= secs) {
        playing = false;
        elapsed = 0;
      }
    }, TICK);
    return () => clearInterval(timer);
  });

  function seek(event) {
    const box = event.currentTarget.getBoundingClientRect();
    elapsed = Math.max(0, Math.min(secs, ((event.clientX - box.left) / box.width) * secs));
  }

  function keydown(event) {
    const step = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[event.key];
    if (event.key === 'Home') elapsed = 0;
    else if (event.key === 'End') elapsed = secs - 1;
    else if (step) elapsed = Math.max(0, Math.min(secs - 1, elapsed + step));
    else if (event.key === ' ' || event.key === 'Enter') playing = !playing;
    else return;
    event.preventDefault();
  }
</script>

<div
  data-el="mirage/social-audio-tile"
  class={[
    'flex items-center gap-4 rounded-xl bg-gradient-to-br from-violet-100 to-cyan-50 p-4 ring-1 ring-black/5 dark:from-cloud/70 dark:to-slate-950/40 dark:ring-white/10',
    className,
  ]}
>
  <IconButton
    label={playing ? `${title} anhalten` : `${title} abspielen`}
    icon={playing ? 'pause' : 'play'}
    variant="solid"
    size="lg"
    shape="round"
    class="shadow-lg shadow-violet-500/20 dark:shadow-none"
    onclick={() => (playing = !playing)}
  />
  <div class="min-w-0 flex-1">
    <div class="flex items-baseline justify-between gap-3">
      <p class="truncate text-sm font-semibold text-gray-900 dark:text-white">{title} <span class="font-normal text-gray-500 dark:text-zinc-400">· {artist}</span></p>
      <p class="shrink-0 text-xs text-gray-600 tabular-nums dark:text-zinc-400">{formatTime(elapsed)} / {formatTime(secs)}</p>
    </div>
    <!-- svelte-ignore a11y_click_events_have_key_events (Tastatur über keydown des Schiebereglers) -->
    <div
      role="slider"
      tabindex="0"
      aria-label="Position in {title}"
      aria-valuemin="0"
      aria-valuemax={secs}
      aria-valuenow={Math.round(elapsed)}
      aria-valuetext="{formatTime(elapsed)} von {formatTime(secs)}"
      class={['mt-2 flex h-10 cursor-pointer items-center gap-[2px] rounded-md', FOCUS]}
      onclick={seek}
      onkeydown={keydown}
    >
      {#each bars as bar, i (i)}
        <span
          class={['min-w-0 flex-1 rounded-full transition-colors duration-200', i / bars.length < progress ? 'bg-violet-500 dark:bg-violet-400' : 'bg-gray-400/50 dark:bg-white/20']}
          style:height="{Math.round(bar * 100)}%"
        ></span>
      {/each}
    </div>
  </div>
</div>
