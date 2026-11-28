<script>
  // Wellenform als Suchleiste: kantige Balken aus waveform() in einer eingelassenen Mulde, der gespielte Teil in der
  // Akzentfläche, dazu eine Linie am Abspielkopf. Ein unsichtbarer Regler darüber übernimmt Klick, Ziehen, Tippen und
  // Tastatur (Pfeile fünf Sekunden); der Fokusring liegt an der Mulde.
  import { formatTime, waveform } from '@designkatalog/demo-content';

  /**
   * @type {{ seed: string, position: number, duration: number, bars?: number, label?: string,
   *   onseek?: (secs: number) => void, class?: string }}
   */
  let { seed, position, duration, bars = 64, label = 'Stelle im Titel', onseek, class: className = '' } = $props();

  const heights = $derived(waveform(seed, bars));
  const share = $derived(duration ? Math.min(1, position / duration) : 0);
</script>

<div
  data-el="strukturblick/music-waveform"
  class={[
    'relative flex min-w-0 items-center gap-px bg-sb-mulde px-1 py-1 sb-mulde',
    'has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-sb-akzent-flaeche',
    className,
  ]}
>
  {#each heights as height, i (i)}
    <span
      class={['block min-w-0 flex-1', (i + 0.5) / bars <= share ? 'bg-sb-akzent-flaeche' : 'bg-sb-rand-2']}
      style:height="{height * 100}%"
      aria-hidden="true"
    ></span>
  {/each}
  <span class="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-sb-akzent" style:left="calc(0.25rem + (100% - 0.5rem) * {share})" aria-hidden="true"></span>
  <input
    type="range"
    min="0"
    max={Math.round(duration)}
    step="5"
    value={Math.round(position)}
    aria-label={label}
    aria-valuetext="{formatTime(position)} von {formatTime(duration)}"
    oninput={(event) => onseek?.(Number(event.currentTarget.value))}
    class="absolute inset-0 m-0 h-full w-full cursor-pointer appearance-none opacity-0"
  />
</div>
