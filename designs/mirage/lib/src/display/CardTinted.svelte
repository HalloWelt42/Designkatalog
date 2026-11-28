<script>
  // mirage/card-tinted - Kachel mit zartem Farbverlauf (C4, Startseite): gelb, limette, indigo oder oliv (einfarbig mit
  // Überzeile und Deko-Kreis). Verlauf von unten rechts nach oben links, dunkel einheitlich mirage.
  // Schmal zentriert, ab 400 px linksbündig.
  import Icon from '../icons/Icon.svelte';

  /**
   * @type {{
   *   tone?: 'yellow' | 'lime' | 'indigo' | 'olive',
   *   icon?: string,
   *   eyebrow?: string,
   *   title: string,
   *   subtitle?: string,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { tone = 'yellow', icon = '', eyebrow = '', title, subtitle = '', class: className = '', children } = $props();

  const surfaces = {
    yellow: 'bg-gradient-to-tl from-[#FEF3C6] to-[#FFFBEB] dark:from-mirage dark:to-mirage',
    lime: 'bg-gradient-to-tl from-[#ECFCCA] to-[#F7FEE7] dark:from-mirage dark:to-mirage',
    indigo: 'bg-gradient-to-tl from-[#DBDCFB] to-[#F9FAFB] dark:from-mirage dark:to-mirage',
    olive: 'bg-[#F0F2E7] dark:bg-mirage',
  };
  const icons = {
    yellow: 'text-yellow-400 dark:text-amber-300',
    lime: 'text-lime-400 dark:text-lime-300',
    indigo: 'text-indigo-400 dark:text-indigo-300',
    olive: 'text-[#9FA382] dark:text-zinc-400',
  };
</script>

<div
  data-el="mirage/card-tinted"
  class={['h-full', 'relative z-0 flex flex-col items-center gap-3 overflow-hidden rounded-2xl p-7 text-center 2xs:items-start 2xs:text-left 2xl:gap-4 2xl:p-8', surfaces[tone], className]}
>
  {#if tone === 'olive'}
    <div class="pointer-events-none absolute -top-20 -right-20 -z-10 size-60 rounded-full bg-gradient-to-r from-[#C1D2AF]/25 to-[#E8F9EE]/0 dark:hidden"></div>
  {/if}
  {#if icon}
    <div class={['grid size-12 place-items-center 2xl:size-14', icons[tone]]}>
      <Icon name={icon} class="text-[2.5rem] 2xl:text-[3rem]" />
    </div>
  {/if}
  {#if eyebrow}
    <p class="text-sm font-medium tracking-wide text-[#9FA382] uppercase dark:text-zinc-500">{eyebrow}</p>
  {/if}
  <div>
    <h3 class="text-xl font-semibold text-gray-800 2xl:text-2xl dark:text-white">{title}</h3>
    {#if subtitle}<h4 class="text-gray-600 2xl:text-lg dark:text-zinc-400">{subtitle}</h4>{/if}
  </div>
  {@render children?.()}
</div>
