<script>
  // mirage/card-audience - getönte Merkmalskarte (C22, Kurs-Zielgruppen): Verlauf vom Ton zu weiß, Ring im Ton,
  // Icon-Kachel 48 px, Titel im Ton. Töne emerald, violet, sky.
  import Icon from '../icons/Icon.svelte';

  /** @type {{ tone?: 'emerald' | 'violet' | 'sky', icon: string, title: string, class?: string, children?: import('svelte').Snippet }} */
  let { tone = 'emerald', icon, title, class: className = '', children } = $props();

  const surfaces = {
    emerald: 'from-emerald-50 to-white ring-emerald-200 dark:from-emerald-950/30 dark:to-gray-900 dark:ring-emerald-800/50',
    violet: 'from-violet-50 to-white ring-violet-200 dark:from-violet-950/30 dark:to-gray-900 dark:ring-violet-800/50',
    sky: 'from-sky-50 to-white ring-sky-200 dark:from-sky-950/30 dark:to-gray-900 dark:ring-sky-800/50',
  };
  const tiles = {
    emerald: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400',
    violet: 'bg-violet-100 text-violet-600 dark:bg-violet-900/50 dark:text-violet-400',
    sky: 'bg-sky-100 text-sky-600 dark:bg-sky-900/50 dark:text-sky-400',
  };
  const titles = {
    emerald: 'text-emerald-700 dark:text-emerald-400',
    violet: 'text-violet-700 dark:text-violet-400',
    sky: 'text-sky-700 dark:text-sky-400',
  };
</script>

<div data-el="mirage/card-audience" class={['h-full', 'rounded-2xl bg-gradient-to-br p-8 ring-1', surfaces[tone], className]}>
  <div class={['flex size-12 items-center justify-center rounded-xl', tiles[tone]]}><Icon name={icon} class="text-[1.375rem]" /></div>
  <h3 class={['mt-4 text-lg font-semibold', titles[tone]]}>{title}</h3>
  {#if children}<p class="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{@render children()}</p>{/if}
</div>
