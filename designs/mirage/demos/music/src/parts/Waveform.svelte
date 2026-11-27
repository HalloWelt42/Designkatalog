<script>
  // Wellenform als Suchleiste: Balken aus waveform(), gespielter Teil im Hauptakzent, die Balken am Abspielkopf
  // schwingen beim Abspielen leicht mit. Ein unsichtbarer Regler darüber übernimmt Klick, Ziehen, Tippen und Tastatur.
  import { formatTime, waveform } from '@designkatalog/demo-content';

  /**
   * @type {{
   *   seed: string, position: number, duration: number, playing?: boolean, bars?: number,
   *   label?: string, onseek?: (secs: number) => void, class?: string
   * }}
   */
  let { seed, position, duration, playing = false, bars = 64, label = 'Position im Titel', onseek, class: className = '' } = $props();

  const heights = $derived(waveform(seed, bars));
  const head = $derived(duration ? (position / duration) * bars : 0);
</script>

<div
  data-el="mirage/music-waveform"
  class={['group relative flex items-center gap-[2px] rounded-md has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-violet-400/70', className]}
>
  {#each heights as height, i (i)}
    <span
      class={[
        'wave-bar block min-w-0 flex-1 rounded-full transition-colors duration-200',
        i < head ? 'bg-violet-500 dark:bg-violet-400' : 'bg-zinc-800/15 group-hover:bg-zinc-800/25 dark:bg-white/15 dark:group-hover:bg-white/25',
        playing && Math.abs(i - head) < 3 && 'is-live',
      ]}
      style:height="{height * 100}%"
      style:animation-delay="{(i % 3) * 120}ms"
      aria-hidden="true"
    ></span>
  {/each}
  <input
    type="range"
    min="0"
    max={duration}
    step="1"
    value={Math.round(position)}
    aria-label={label}
    aria-valuetext="{formatTime(position)} von {formatTime(duration)}"
    oninput={(event) => onseek?.(Number(event.currentTarget.value))}
    class="absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0"
  />
</div>

<style>
  .wave-bar {
    transform-origin: center;
  }
  .is-live {
    animation: wave-live 0.6s ease-in-out infinite alternate;
  }
  @keyframes wave-live {
    to {
      transform: scaleY(0.55);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .is-live {
      animation: none;
    }
  }
</style>
