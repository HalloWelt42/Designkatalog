<script>
  // dateiregie/music-waveform - Wellenform als Suchleiste: flache, eckige Balken (Ecke 1 px), gespielter Teil im Akzent,
  // der Rest in --dr-rand-stark. Klick und Ziehen springen im Titel, Pfeile um 5 s, Bild auf und ab um 30 s, Pos1 und
  // Ende an Anfang und Schluss. Fokus als Fläche (weicher Akzent), kein Ring. Höhe md 40 px, sm 28 px.
  import { waveform } from '@designkatalog/demo-content';
  import { formatTime } from '@designkatalog/demo-content';
  import { player } from '../lib/player.svelte.js';

  /** @type {{ size?: 'md' | 'sm', bars?: number, class?: string }} */
  let { size = 'md', bars = 64, class: className = '' } = $props();

  const heights = $derived(waveform(player.key, bars));
  let dragging = $state(false);

  /** @param {PointerEvent} event */
  function seekTo(event) {
    const box = /** @type {HTMLElement} */ (event.currentTarget).getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    player.seek(ratio * player.duration);
  }

  /** @param {PointerEvent} event */
  function down(event) {
    dragging = true;
    /** @type {HTMLElement} */ (event.currentTarget).setPointerCapture(event.pointerId);
    seekTo(event);
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    const steps = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5, PageUp: 30, PageDown: -30 };
    if (event.key in steps) player.seek(player.position + steps[/** @type {keyof typeof steps} */ (event.key)]);
    else if (event.key === 'Home') player.seek(0);
    else if (event.key === 'End') player.seek(player.duration - 1);
    else return;
    event.preventDefault();
  }
</script>

<div
  data-el="dateiregie/music-waveform"
  role="slider"
  tabindex="0"
  aria-label="Stelle im Titel"
  aria-valuemin="0"
  aria-valuemax={Math.round(player.duration)}
  aria-valuenow={Math.round(player.position)}
  aria-valuetext="{formatTime(player.position)} von {formatTime(player.duration)}"
  onpointerdown={down}
  onpointermove={(e) => dragging && seekTo(e)}
  onpointerup={() => (dragging = false)}
  onpointercancel={() => (dragging = false)}
  {onkeydown}
  class={[
    'dr-fokus flex min-w-0 cursor-pointer touch-none items-center gap-px rounded-dr-r2 px-1 select-none',
    size === 'md' ? 'h-10' : 'h-dr-h1',
    className,
  ]}
>
  {#each heights as h, i (i)}
    <span
      aria-hidden="true"
      class={['min-w-0 flex-1 rounded-[1px]', (i + 0.5) / heights.length <= player.progress ? 'bg-dr-akzent' : 'bg-dr-rand-stark']}
      style:height="{Math.round(h * 100)}%"
    ></span>
  {/each}
</div>
