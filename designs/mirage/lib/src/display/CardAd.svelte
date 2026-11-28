<script>
  // mirage/card-ad - Werbekarte der Seitenleiste neutral (C25): gray-100 (dunkel mirage), beim Überfahren heller mit Ring
  // black 60 % (dunkel haiti, Ring cloud); unten angeschnittene Gerätezeichnung hebt sich 4 px; drei Funkelsterne
  // (ping, spin, pulse) und drei schräge Lichtstreifen hinter dem Inhalt.
  // mirage/card-ad-gradient - Farbfassung: Verlauf (sky, purple, amber, emerald), Glas-Kachel, Titel, Text, Knopf-Attrappe.
  import Icon from '../icons/Icon.svelte';
  import SparkleStar from './SparkleStar.svelte';
  import DeviceSketch from './DeviceSketch.svelte';
  import { FOCUS_RING_OFFSET } from '../helpers/classes.js';

  /**
   * @type {{
   *   variant?: 'neutral' | 'gradient',
   *   tone?: 'sky' | 'purple' | 'amber' | 'emerald',
   *   href?: string,
   *   icon?: string,
   *   title: string,
   *   action?: string,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { variant = 'neutral', tone = 'sky', href = '#', icon = 'rocket', title, action = '', class: className = '', children } = $props();

  const gradients = {
    sky: 'from-sky-500 via-indigo-500 to-purple-600 hover:from-sky-400 hover:via-indigo-400 hover:to-purple-500 hover:ring-1 hover:ring-sky-300',
    purple: 'from-purple-600 to-indigo-700 hover:from-purple-500 hover:to-indigo-600 hover:ring-1 hover:ring-purple-300',
    amber: 'from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 hover:ring-1 hover:ring-amber-200',
    emerald: 'from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 hover:ring-1 hover:ring-emerald-300',
  };
  const texts = { sky: 'text-sky-50', purple: 'text-purple-100', amber: 'text-amber-50', emerald: 'text-emerald-50' };
</script>

{#if variant === 'neutral'}
  <!-- Spalte so breit wie die Skizze (12rem), auch wenn sie dafür in den rechten Innenabstand ragt (wie in der Vorlage),
       aber nie breiter als die Karte: bei großer Schrift schrumpft die Skizze statt abgeschnitten zu werden -->
  <a
    {href}
    data-el="mirage/card-ad"
    class={['h-full',
      'group relative z-0 grid grid-cols-[min(max(100%,12rem),calc(100%+1rem))] place-items-center overflow-hidden rounded-2xl bg-gray-100 px-4 pt-10 text-center text-pretty transition duration-200 hover:bg-gray-200/70 hover:ring-1 hover:ring-black/60 dark:bg-mirage dark:hover:bg-haiti dark:hover:ring-cloud',
      FOCUS_RING_OFFSET,
      className,
    ]}
  >
    <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div class="absolute top-6 -left-6 h-5 w-36 rotate-30 rounded-full bg-white/80 blur-md dark:bg-white/5"></div>
      <div class="absolute top-24 -right-10 h-15 w-36 rotate-30 rounded-full bg-sky-300 blur-xl dark:bg-sky-500/30"></div>
      <div class="absolute bottom-10 -left-12 h-15 w-36 rotate-30 rounded-full bg-violet-300 blur-xl dark:bg-violet-400/30"></div>
    </div>
    <SparkleStar class="absolute top-5 right-6 w-4 -rotate-7 text-white motion-safe:animate-ping dark:w-3 dark:text-slate-300" />
    <SparkleStar class="absolute top-14 left-6 w-3 rotate-5 text-white motion-safe:animate-spin dark:w-2.5 dark:text-slate-300" />
    <SparkleStar class="absolute top-28 right-10 w-2.5 text-white motion-safe:animate-pulse dark:w-2 dark:text-slate-300" />
    <h3 class="max-w-full text-lg font-semibold text-gray-800 dark:text-white">{title}</h3>
    {#if children}<p class="mt-2 max-w-full text-sm text-gray-600 dark:text-gray-400">{@render children()}</p>{/if}
    <div class="mt-4 -mb-4 transition duration-200 will-change-transform motion-safe:group-hover:-translate-y-1">
      <DeviceSketch class="w-48 max-w-full dark:brightness-80 dark:contrast-150" />
    </div>
  </a>
{:else}
  <a
    {href}
    data-el="mirage/card-ad-gradient"
    class={['h-full', 'group grid grid-cols-1 place-items-center rounded-2xl bg-gradient-to-br px-4 py-8 text-center text-pretty transition duration-200', gradients[tone], FOCUS_RING_OFFSET, className]}
  >
    <div class="grid size-14 place-items-center rounded-xl bg-white/20 text-white backdrop-blur-sm"><Icon name={icon} class="text-[1.5rem]" /></div>
    <h3 class="mt-3 text-lg font-bold text-white">{title}</h3>
    {#if children}<p class={['mt-2 text-sm', texts[tone]]}>{@render children()}</p>{/if}
    {#if action}
      <span class="mt-4 rounded-lg bg-white/20 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm transition group-hover:bg-white/30">{action}</span>
    {/if}
  </a>
{/if}
