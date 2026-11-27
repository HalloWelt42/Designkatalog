<script>
  // mirage/card-gradient-border - Produktkarte mit 2 px Verlaufsrahmen und Leuchtflecken (C5).
  // Töne: blue (Fleck unten links), emerald (Fleck oben rechts, Lebend-Punkt statt Icon in der Marke), sky (zwei Flecken).
  // Hover: Ring färbt sich (300 ms, transition-shadow), Flecken kräftiger (500 ms), Pfeil 4 px nach rechts.
  import Icon from '../icons/Icon.svelte';
  import Badge from './Badge.svelte';
  import LiveDot from './LiveDot.svelte';
  import CardArrow from './CardArrow.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /**
   * @type {{
   *   tone?: 'blue' | 'emerald' | 'sky',
   *   href?: string,
   *   badge?: string,
   *   badgeIcon?: string,
   *   tags?: string[],
   *   title: string,
   *   subtitle?: string,
   *   text?: string,
   *   items?: string[],
   *   linkLabel?: string,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { tone = 'blue', href = '#', badge = '', badgeIcon = 'bolt', tags = [], title, subtitle = '', text = '', items = [], linkLabel = '', class: className = '', children } = $props();

  const frames = {
    blue: 'from-blue-500/20 via-cyan-500/10 to-indigo-500/20 hover:ring-blue-400/50 dark:ring-blue-500/30',
    emerald: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20 hover:ring-emerald-400/50 dark:ring-emerald-500/30',
    sky: 'from-sky-500/20 via-indigo-500/10 to-purple-500/20 hover:ring-sky-400/50 dark:ring-sky-500/30',
  };
  const subtitles = {
    blue: 'text-blue-600/80 dark:text-blue-200/80',
    emerald: 'text-emerald-600/80 dark:text-emerald-200/80',
    sky: 'text-sky-600/80 dark:text-sky-200/80',
  };
  const checks = {
    blue: 'text-blue-500 dark:text-blue-400',
    emerald: 'text-emerald-500 dark:text-emerald-400',
    sky: 'text-sky-500 dark:text-sky-400',
  };
  const links = {
    blue: 'text-blue-600 group-hover:text-blue-500 dark:text-blue-400 dark:group-hover:text-blue-300',
    emerald: 'text-emerald-600 group-hover:text-emerald-500 dark:text-emerald-400 dark:group-hover:text-emerald-300',
    sky: 'text-sky-600 group-hover:text-sky-500 dark:text-sky-400 dark:group-hover:text-sky-300',
  };
</script>

<a
  {href}
  data-el="mirage/card-gradient-border"
  class={['group relative block h-full overflow-hidden rounded-2xl bg-gradient-to-br p-0.5 ring-1 ring-zinc-200/50 transition-shadow duration-300', frames[tone], FOCUS_RING, className]}
>
  <div class="relative flex h-full flex-col overflow-hidden rounded-xl bg-gradient-to-br from-[#F9F9F9] via-white to-[#F9F9F9] p-5 md:p-6 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
    {#if tone === 'blue'}
      <div class="pointer-events-none absolute -bottom-10 -left-10 size-32 rounded-full bg-blue-500/20 blur-[40px] transition-colors duration-500 group-hover:bg-blue-500/30"></div>
    {:else if tone === 'emerald'}
      <div class="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-emerald-500/20 blur-[40px] transition-colors duration-500 group-hover:bg-emerald-500/30"></div>
    {:else}
      <div class="pointer-events-none absolute -top-10 -right-10 size-40 rounded-full bg-sky-500/20 blur-[50px] transition-colors duration-500 group-hover:bg-sky-500/30"></div>
      <div class="pointer-events-none absolute -bottom-10 -left-10 size-32 rounded-full bg-purple-500/15 blur-[40px] transition-colors duration-500 group-hover:bg-purple-500/25"></div>
    {/if}

    {#if tags.length}
      <div class="absolute top-5 right-5 flex items-center gap-2 text-xs text-gray-500 md:top-6 md:right-6 dark:text-slate-500">
        {#each tags as tag (tag)}<Badge variant="neutral">{tag}</Badge>{/each}
      </div>
    {/if}

    {#if badge}
      <span class={['mb-3 inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium', tone === 'blue' ? 'bg-blue-500/20 text-blue-600 dark:text-blue-300' : tone === 'emerald' ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300' : 'bg-sky-500/20 text-sky-600 dark:text-sky-300']}>
        {#if tone === 'emerald'}<LiveDot />{:else}<Icon name={badgeIcon} class="text-[0.75rem]" />{/if}
        {badge}
      </span>
    {/if}
    <h3 class="relative text-xl font-bold text-gray-800 md:text-2xl dark:text-white">{title}</h3>
    {#if subtitle}<p class={['relative mt-1 text-sm', subtitles[tone]]}>{subtitle}</p>{/if}
    {#if text}<p class="relative mt-3 flex-1 text-sm leading-relaxed text-gray-600 dark:text-slate-400">{text}</p>{/if}
    {#if items.length}
      <ul class="relative mt-3 space-y-1.5 text-xs text-gray-600 dark:text-slate-400">
        {#each items as item (item)}
          <li class="flex items-center gap-2"><Icon name="check" class={['text-[0.75rem]', checks[tone]]} />{item}</li>
        {/each}
      </ul>
    {/if}
    {@render children?.()}
    {#if linkLabel}
      <span class={['relative mt-4 inline-flex items-center gap-2 text-sm font-medium transition duration-200', links[tone]]}>
        {linkLabel}
        <span class="transition duration-200 will-change-transform motion-safe:group-hover:translate-x-1"><CardArrow class="size-3.5" /></span>
      </span>
    {/if}
  </div>
</a>
