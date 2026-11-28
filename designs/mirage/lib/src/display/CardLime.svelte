<script>
  // mirage/card-lime - Limetten-Kasten (C11): Verlauf #d7ff83 zu #ebeeb7 (dunkel schwarz über gray-950 zu gray-800 50 %),
  // Titel, Text und Limetten-Knopf (B5). Ab sm nebeneinander, in lg-Spalten wieder untereinander, ab xl nebeneinander.
  import CardArrow from './CardArrow.svelte';
  import { FOCUS_RING_OFFSET } from '../helpers/classes.js';

  /** @type {{ title: string, action?: string, href?: string, class?: string, children?: import('svelte').Snippet }} */
  let { title, action = '', href = '#', class: className = '', children } = $props();
</script>

<div
  data-el="mirage/card-lime"
  class={['h-full', 'flex flex-col items-center gap-5 rounded-xl bg-gradient-to-tl from-[#d7ff83] to-[#ebeeb7] p-6 sm:flex-row lg:flex-col xl:flex-row dark:from-black dark:via-gray-950 dark:to-gray-800/50', className]}
>
  <div class="flex-1 text-center sm:text-left lg:text-center xl:text-left">
    <h3 class="text-xl font-semibold text-gray-800 2xl:text-2xl 2xl:font-bold dark:text-white">{title}</h3>
    {#if children}<p class="mt-1 text-sm text-gray-600 2xl:text-base dark:text-zinc-400">{@render children()}</p>{/if}
  </div>
  {#if action}
    <a
      {href}
      class={['group flex w-full shrink-0 items-center justify-center gap-2.5 rounded-xl bg-white/50 px-6 py-2.5 text-gray-900 transition duration-300 hover:bg-white/80 sm:w-auto dark:bg-lime-soft dark:text-black dark:hover:bg-lime-300', FOCUS_RING_OFFSET]}
    >
      {action}
      <CardArrow class="size-3.5 transition duration-300 motion-safe:group-hover:translate-x-1" />
    </a>
  {/if}
</div>
