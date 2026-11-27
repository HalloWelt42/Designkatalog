<script>
  // Suchleiste des Videos: eine Spur je Kapitel mit kleiner Lücke (Kapitelmarken), gespielter Teil violett,
  // beim Überfahren dicker mit Vorschau von Zeit und Kapitel. Ein unsichtbarer Regler darüber übernimmt
  // Klick, Ziehen, Tippen (44 px hoch) und Tastatur.
  import { formatClock } from '../data.js';

  /** @type {{ position: number, duration: number, chapters: Array<{ at: number, title: string }>, onseek: (secs: number) => void }} */
  let { position, duration, chapters, onseek } = $props();

  let hover = $state(/** @type {number | null} */ (null));

  const segments = $derived(
    chapters.map((chapter, i) => {
      const end = chapters[i + 1]?.at ?? duration;
      const fill = Math.max(0, Math.min(1, (position - chapter.at) / (end - chapter.at)));
      return { ...chapter, width: ((end - chapter.at) / duration) * 100, fill };
    }),
  );
  const hoverChapter = $derived(hover === null ? null : chapters.findLast((chapter) => chapter.at <= hover));
  const current = $derived(chapters.findLast((chapter) => chapter.at <= position));

  /** @param {PointerEvent} event */
  function track(event) {
    if (event.pointerType !== 'mouse') return;
    const box = /** @type {HTMLElement} */ (event.currentTarget).getBoundingClientRect();
    hover = Math.max(0, Math.min(duration, ((event.clientX - box.left) / box.width) * duration));
  }
</script>

<div data-el="mirage/video-seek-bar" class="group/seek relative h-11 sm:h-8" onpointermove={track} onpointerleave={() => (hover = null)} role="presentation">
  <div class="pointer-events-none absolute inset-x-0 top-1/2 flex h-1 -translate-y-1/2 gap-[3px] transition-[height] duration-200 group-hover/seek:h-1.5 group-has-[input:focus-visible]/seek:h-1.5">
    {#each segments as segment (segment.at)}
      <div class="relative h-full overflow-hidden rounded-full bg-white/25" style:width="{segment.width}%">
        <div class="absolute inset-y-0 left-0 bg-violet-400" style:width="{segment.fill * 100}%"></div>
      </div>
    {/each}
  </div>
  <div
    class="pointer-events-none absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow ring-4 ring-violet-400/30 transition-transform duration-200 group-hover/seek:scale-110"
    style:left="{(position / duration) * 100}%"
    aria-hidden="true"
  ></div>
  {#if hover !== null}
    <div class="pointer-events-none absolute bottom-full mb-2 -translate-x-1/2 rounded-lg bg-black/75 px-2.5 py-1.5 text-center text-xs whitespace-nowrap text-white ring-1 ring-white/10 backdrop-blur-sm" style:left="clamp(4rem, {(hover / duration) * 100}%, calc(100% - 4rem))">
      <span class="block font-medium">{hoverChapter?.title}</span>
      <span class="block tabular-nums opacity-70">{formatClock(hover)}</span>
    </div>
  {/if}
  <input
    type="range"
    min="0"
    max={duration}
    step="1"
    value={Math.round(position)}
    aria-label="Position im Video"
    aria-valuetext="{formatClock(position)} von {formatClock(duration)}, Kapitel {current?.title}"
    oninput={(event) => onseek(Number(event.currentTarget.value))}
    class="absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0"
  />
</div>
