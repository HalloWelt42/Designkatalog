<script>
  // Kapitelliste: Vorschaubild, Startzeit und Titel je Kapitel; das laufende Kapitel ist markiert und zeigt
  // seinen Fortschritt. Klick springt an den Anfang des Kapitels und spielt ab.
  import { formatClock } from '../data.js';
  import Thumb from './Thumb.svelte';

  /**
   * @type {{ itemId: string, chapters: Array<{ at: number, title: string }>, position: number, duration: number,
   *   onjump: (secs: number) => void, class?: string }}
   */
  let { itemId, chapters, position, duration, onjump, class: className = '' } = $props();

  const rows = $derived(
    chapters.map((chapter, i) => {
      const end = chapters[i + 1]?.at ?? duration;
      return { ...chapter, end, length: end - chapter.at, active: position >= chapter.at && position < end, fill: Math.max(0, Math.min(1, (position - chapter.at) / (end - chapter.at))) };
    }),
  );
</script>

<section data-el="mirage/video-chapter-list" aria-labelledby="kapitel" class={['rounded-2xl bg-gray-100 p-3 dark:bg-mirage', className]}>
  <div class="flex items-baseline justify-between px-2 pt-1 pb-3">
    <h2 id="kapitel" class="text-lg font-semibold text-gray-900 dark:text-white">Kapitel</h2>
    <span class="text-sm text-gray-500 dark:text-zinc-400">{chapters.length}</span>
  </div>
  <ol class="flex flex-col gap-1">
    {#each rows as row, i (row.at)}
      <!-- unter 15rem Breite (große Schrift am Telefon) steht das Bild über dem Text -->
      <li class="@container">
        <button
          type="button"
          onclick={() => onjump(row.at)}
          aria-current={row.active ? 'true' : undefined}
          class={[
            'flex w-full items-center gap-3 rounded-xl p-2 text-left ring-1 @max-[15rem]:flex-col @max-[15rem]:items-stretch transition duration-200 focus-visible:outline-2 focus-visible:outline-violet-400/70',
            row.active ? 'bg-white ring-black/5 dark:bg-cloud/60 dark:ring-violet-400/30' : 'ring-transparent hover:bg-gray-200/70 dark:hover:bg-haiti',
          ]}
        >
          <Thumb seed="{itemId}-{row.at}" badge={formatClock(row.length)} ratio={row.active ? row.fill : 0} class="w-28 shrink-0 rounded-lg @max-[15rem]:w-full" />
          <span class="min-w-0">
            <span class={['block text-xs tabular-nums', row.active ? 'font-semibold text-violet-700 dark:text-violet-300' : 'text-gray-500 dark:text-zinc-400']}>
              {i + 1} · {formatClock(row.at)}{#if row.active} · läuft{/if}
            </span>
            <span class="mt-0.5 line-clamp-2 text-sm font-medium text-gray-900 dark:text-white">{row.title}</span>
          </span>
        </button>
      </li>
    {/each}
  </ol>
</section>
