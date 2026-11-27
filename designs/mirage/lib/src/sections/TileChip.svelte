<script>
  // mirage/tile-chip - Chip in Kacheln der Startseite (Vorgabe B11). Mit href eine Pille mit Ring, die beim
  // Überfahren leicht wächst, heller wird und die Schrift abdunkelt (200 ms); ohne href ein ruhiger Chip mit
  // 12 px Rundung und Duoton-Symbol (Farben aus der umgebenden Kachel).
  import Icon from '../icons/Icon.svelte';
  import DuoIcon from '../icons/DuoIcon.svelte';

  /** @type {{ label: string, href?: string, icon?: string, duo?: string }} */
  let { label, href, icon = '', duo = '' } = $props();
</script>

{#if href}
  <a
    {href}
    data-el="mirage/tile-chip"
    class="inline-flex items-center gap-2 rounded-full bg-white/50 py-2 pr-4 pl-3.5 text-sm text-slate-500 ring-1 ring-slate-200 transition duration-200 will-change-transform hover:scale-105 hover:bg-white/70 hover:text-black hover:ring-slate-200 focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:outline-none 2xl:py-2.5 2xl:pr-5 2xl:pl-4 2xl:text-base dark:bg-cloud/30 dark:text-gray-400 dark:ring-slate-700/80 dark:hover:bg-cloud/50 dark:hover:text-white dark:hover:ring-slate-700"
  >
    {#if icon}<span class="grid size-5 place-items-center 2xl:size-6" aria-hidden="true"><Icon name={icon} class="text-base 2xl:text-lg" /></span>{/if}
    <span>{label}</span>
  </a>
{:else}
  <div
    data-el="mirage/tile-chip"
    class="inline-flex items-center gap-2 rounded-xl bg-white/50 py-2.5 pr-4.5 pl-3.5 text-sm text-slate-600 transition duration-200 will-change-transform xs:pr-5 xs:pl-4 xs:text-base dark:bg-cloud/30 dark:text-gray-400"
  >
    {#if duo}
      <DuoIcon name={duo} class="size-5 shrink-0 xs:size-5.5" />
    {:else if icon}
      <span class="grid size-5 place-items-center xs:size-5.5" aria-hidden="true"><Icon name={icon} class="text-base" /></span>
    {/if}
    <span>{label}</span>
  </div>
{/if}
