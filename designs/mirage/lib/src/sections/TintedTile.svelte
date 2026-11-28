<script>
  // mirage/tinted-tile - Kachel mit Farbverlauf der Startseite (Vorgabe C4), Verlauf von unten rechts nach
  // oben links, dunkel einheitlich mirage. yellow und lime: Symbol 48 / 56 px, Titel und Untertitel.
  // indigo: breite Kachel mit größerem Titel und Chips. olive: einfarbig mit Überzeile, Text, Chips mit
  // Duoton-Farben und einem Deko-Kreis oben rechts (nur hell).
  // Beim Hereinrollen: gelb fällt 10 px herein, Limette steigt 10 px auf, Indigo und Oliv kommen von rechts
  // (0.7 s, power2.out); reveal={false} schaltet das ab.
  import Icon from '../icons/Icon.svelte';
  import { reveal as revealAction } from '../effects/reveal.js';

  /**
   * @type {{
   *   tone?: 'yellow' | 'lime' | 'indigo' | 'olive',
   *   icon?: string,
   *   kicker?: string,
   *   title: string,
   *   subtitle?: string,
   *   text?: string,
   *   reveal?: import('../effects/reveal.js').RevealOptions | false,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { tone = 'yellow', icon = '', kicker = '', title, subtitle = '', text = '', reveal = {}, class: className = '', children } = $props();

  const surfaces = {
    yellow: 'flex flex-col items-center gap-3 rounded-2xl bg-gradient-to-tl from-[#FEF3C6] to-[#FFFBEB] p-7 2xs:items-start 2xl:gap-4 2xl:p-8 dark:from-mirage dark:to-mirage',
    lime: 'flex flex-col items-center gap-3 rounded-2xl bg-gradient-to-tl from-[#ECFCCA] to-[#F7FEE7] p-7 2xs:items-start 2xl:gap-4 2xl:p-8 dark:from-mirage dark:to-mirage',
    indigo: 'flex flex-col gap-4 rounded-2xl bg-gradient-to-tl from-[#DBDCFB] to-[#F9FAFB] p-7 2xl:p-8 dark:from-mirage dark:to-mirage',
    olive: 'relative z-0 flex flex-col justify-center gap-4 overflow-hidden rounded-2xl bg-[#F0F2E7] p-7 2xl:p-8 dark:bg-mirage',
  };
  const icons = {
    yellow: 'text-5xl text-yellow-400 2xl:text-6xl dark:text-amber-300',
    lime: 'text-5xl text-lime-400 2xl:text-6xl dark:text-lime-300',
    indigo: 'text-5xl text-indigo-400 2xl:text-6xl dark:text-indigo-300',
    olive: 'text-5xl text-[#9FA382] 2xl:text-6xl dark:text-zinc-400',
  };
  const starts = { yellow: { y: -10 }, lime: { y: 10 }, indigo: { x: 10 }, olive: { x: 10 } };
  const wide = $derived(tone === 'indigo' || tone === 'olive');
  const motion = $derived(reveal === false ? { enabled: false } : { ...starts[tone], duration: 0.7, ease: 'power2.out', ...reveal });
</script>

<div data-el="mirage/tinted-tile" class={['h-full', surfaces[tone], className]} use:revealAction={motion}>
  {#if icon}<Icon name={icon} class={icons[tone]} />{/if}
  <div class={['flex max-w-full flex-col items-center text-center text-pretty *:max-w-full 2xs:items-start 2xs:text-left', tone === 'indigo' ? 'gap-1.5' : 'gap-1']}>
    {#if kicker}<p class="text-lg text-[#9FA382] lg:text-xl dark:text-zinc-400">{kicker}</p>{/if}
    <h3 class={wide ? 'text-2xl font-bold text-gray-800 dark:text-white' : 'text-xl font-semibold text-gray-800 2xl:text-2xl dark:text-white'}>
      {title}
    </h3>
    {#if subtitle}<p class="text-gray-600 2xl:text-lg dark:text-zinc-400">{subtitle}</p>{/if}
  </div>
  {#if text}
    <p class="text-center text-pretty text-gray-600 2xs:text-left dark:text-zinc-400">{text}</p>
  {/if}
  {#if children}
    {#if tone === 'olive'}
      <div
        class="flex flex-wrap items-start justify-center gap-x-2.5 gap-y-3 [--icon-bg:#F9FBF0] [--icon-stroke:#717838] 2xs:justify-start 2xl:gap-x-3 dark:[--icon-bg:--alpha(var(--color-cyan-500)/30%)] dark:[--icon-stroke:--alpha(var(--color-cyan-400)/80%)]"
      >
        {@render children()}
      </div>
    {:else}
      <div class="flex flex-wrap items-start justify-center gap-x-2.5 gap-y-3.5 2xs:justify-start lg:pt-2 2xl:gap-x-3">
        {@render children()}
      </div>
    {/if}
  {/if}
  {#if tone === 'olive'}
    <div
      class="pointer-events-none absolute -top-20 -right-20 -z-10 size-60 rounded-full bg-gradient-to-r from-[#C1D2AF]/25 to-[#E8F9EE]/0 dark:hidden"
      aria-hidden="true"
    ></div>
  {/if}
</div>
