<script>
  // mirage/nav-dropdown-item - Eintrag im Nav-Dropdown (A4): Icon-Kachel, Titel mit optionalem
  // gedämpftem Vorsatz, Untertitel. Hover, Tippen und Tastaturfokus: Limetten-Grund mit Ring (dunkel Violett),
  // Icon schrumpft leicht, Untertitel läuft rechts aus, Pfeil gleitet herein.
  import Icon from '../icons/Icon.svelte';
  import NavArrow from './NavArrow.svelte';

  /**
   * @type {{ href?: string, title: string, prefix?: string, subtitle?: string, icon?: string, onclick?: (event: MouseEvent) => void }}
   */
  let { href = '#', title, prefix = '', subtitle = '', icon = 'circle', onclick } = $props();
</script>

<a
  data-el="mirage/nav-dropdown-item"
  {href}
  role="menuitem"
  tabindex="-1"
  class="group flex items-center gap-3 rounded-lg py-2 pr-3 pl-2 ring-1 ring-transparent transition outline-none hover:bg-snow-flurry-50/70 hover:ring-snow-flurry-100 focus-visible:bg-snow-flurry-50/70 focus-visible:ring-snow-flurry-100 active:bg-snow-flurry-50/70 active:ring-snow-flurry-100 dark:hover:bg-violet-400/40 dark:hover:ring-violet-400/70 dark:focus-visible:bg-violet-400/40 dark:focus-visible:ring-violet-400/70 dark:active:bg-violet-400/40 dark:active:ring-violet-400/70"
  {onclick}
>
  <div
    class="grid size-10 shrink-0 place-items-center rounded-lg bg-zinc-100 ring-1 ring-transparent transition ring-inset group-hover:bg-snow-flurry-200/30 group-hover:ring-snow-flurry-200/50 group-focus-visible:bg-snow-flurry-200/30 group-focus-visible:ring-snow-flurry-200/50 group-active:bg-snow-flurry-200/30 group-active:ring-snow-flurry-200/50 dark:bg-cloud/50 dark:group-hover:bg-violet-400/30 dark:group-hover:ring-violet-400/50 dark:group-focus-visible:bg-violet-400/30 dark:group-focus-visible:ring-violet-400/50 dark:group-active:bg-violet-400/30 dark:group-active:ring-violet-400/50"
  >
    <Icon name={icon} class="text-[1.15rem] transition will-change-transform group-hover:scale-95 group-focus-visible:scale-95 group-active:scale-95" />
  </div>
  <div class="relative grow truncate pr-5">
    <div class="font-medium">
      {#if prefix}<span class="opacity-60">{prefix}</span>{/if}{title}
    </div>
    {#if subtitle}
      <div class="mt-0.5 text-xs opacity-60 group-hover:mask-r-from-0% group-focus-visible:mask-r-from-0% group-active:mask-r-from-0%">{subtitle}</div>
    {/if}
    <NavArrow
      class="absolute top-1/2 right-1.5 size-3 -translate-y-1/2 opacity-0 transition will-change-transform group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:translate-x-1 group-focus-visible:opacity-100 group-active:translate-x-1 group-active:opacity-100"
    />
  </div>
</a>
