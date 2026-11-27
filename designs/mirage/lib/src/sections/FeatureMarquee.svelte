<script>
  // mirage/feature-marquee - Laufband mit Duoton-Icons und Bezeichnung.
  // Senkrecht (vertical): Ränder oben und unten ab 75 % ausgeblendet, 24 s je Umlauf.
  // Waagrecht (horizontal): Ränder links und rechts ab 70 % ausgeblendet, 18 s je Umlauf.
  // Die Liste steht zweimal hintereinander, die Spur wandert um die Hälfte; beim Überfahren hält sie an.
  import DuoIcon from '../icons/DuoIcon.svelte';

  /**
   * @type {{
   *   items: Array<{ icon: string, label: string }>,
   *   orientation?: 'vertical' | 'horizontal',
   *   duration?: number,
   *   class?: string
   * }}
   */
  let { items, orientation = 'vertical', duration, class: className = '' } = $props();

  const vertical = $derived(orientation === 'vertical');
  const seconds = $derived(duration ?? (vertical ? 24 : 18));
</script>

{#snippet list(hidden)}
  <div class={vertical ? 'flex flex-col gap-3' : 'flex items-center gap-3 whitespace-nowrap'} aria-hidden={hidden || undefined}>
    {#each items as item (item.label)}
      <div class="flex items-center gap-2 text-sm 2xl:text-base">
        <DuoIcon name={item.icon} class="size-5 2xl:size-6" />
        <div class="text-gray-700 dark:text-slate-300">{item.label}</div>
      </div>
    {/each}
  </div>
{/snippet}

<div
  data-el={vertical ? 'mirage/feature-marquee-vertical' : 'mirage/feature-marquee-horizontal'}
  class={[
    'group overflow-hidden',
    vertical ? 'h-60 mask-y-from-75% 2xl:h-75' : 'w-full mask-x-from-70%',
    className,
  ]}
>
  <div
    class={[
      'icon-duo will-change-transform group-hover:[animation-play-state:paused]',
      vertical ? 'animate-vmarquee flex flex-col gap-3' : 'animate-hmarquee flex items-center gap-3',
    ]}
    style:--marquee-duration="{seconds}s"
  >
    {@render list(false)}
    {@render list(true)}
  </div>
</div>
