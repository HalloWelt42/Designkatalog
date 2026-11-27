<script>
  // mirage/feature-marquee - Laufband mit Duoton-Icons und Bezeichnung (Vorgabe 3.3).
  // Senkrecht (vertical): 240 px hoch (ab 2xl 300 px), oben und unten über die letzten 25 % ausgeblendet,
  // 24 s je Umlauf nach oben. Waagrecht (horizontal): volle Breite, links und rechts über die letzten 30 %
  // ausgeblendet, 18 s je Umlauf nach links. Die Liste steht zweimal hintereinander und die Spur wandert um
  // genau eine Liste; der Abstand steckt als Innenabstand in jeder Liste, damit die Naht nicht springt.
  // Beim Überfahren hält das Band an, bei reduzierter Bewegung steht es still.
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
  <div
    class={vertical ? 'flex flex-col gap-3 pb-3' : 'flex items-center gap-3 pr-3 whitespace-nowrap'}
    aria-hidden={hidden || undefined}
  >
    {#each items as item (item.label)}
      <div class="flex items-center gap-2 text-sm 2xl:text-base">
        <DuoIcon name={item.icon} class="size-5 shrink-0 2xl:size-6" />
        <div class="text-gray-700 dark:text-slate-300">{item.label}</div>
      </div>
    {/each}
  </div>
{/snippet}

<div
  data-el={vertical ? 'mirage/feature-marquee-vertical' : 'mirage/feature-marquee-horizontal'}
  class={['group overflow-hidden', vertical ? 'h-60 mask-y-from-75% 2xl:h-75' : 'w-full mask-x-from-70%', className]}
>
  <div
    class={[
      'icon-duo will-change-transform group-hover:[animation-play-state:paused]',
      vertical ? 'animate-vmarquee flex flex-col' : 'animate-hmarquee flex w-max items-center',
    ]}
    style:--marquee-duration="{seconds}s"
  >
    {@render list(false)}
    {@render list(true)}
  </div>
</div>
