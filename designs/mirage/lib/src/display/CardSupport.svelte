<script>
  // mirage/card-support - Hilfe-Karte (C24): hebt sich beim Überfahren 4 px mit Schatten, Icon-Kreis 64 px dreht sich
  // um 3 Grad (Gegenkarte mit tilt="left" um -3 Grad), 300 ms.
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /** @type {{ href?: string, icon: string, title: string, tilt?: 'right' | 'left', class?: string, children?: import('svelte').Snippet }} */
  let { href = '#', icon, title, tilt = 'right', class: className = '', children } = $props();
</script>

<a
  {href}
  data-el="mirage/card-support"
  class={['h-full',
    'group flex w-full flex-col items-center rounded-xl bg-gray-100/80 p-8 text-center transition duration-300 will-change-transform hover:bg-gray-200/80 hover:shadow-lg motion-safe:hover:-translate-y-1 dark:bg-gray-800/50 dark:hover:bg-gray-700/50 dark:hover:shadow-gray-900/30',
    FOCUS_RING,
    className,
  ]}
>
  <div
    class={[
      'mb-5 grid size-16 place-items-center rounded-full bg-white text-black ring-1 ring-black/5 transition duration-300 dark:bg-gray-900 dark:text-white dark:ring-white/10',
      tilt === 'right' ? 'motion-safe:group-hover:rotate-3' : 'motion-safe:group-hover:-rotate-3',
    ]}
  >
    <Icon name={icon} class="text-[1.5rem]" />
  </div>
  <h3 class="text-lg font-semibold">{title}</h3>
  {#if children}<p class="mt-2 text-sm text-gray-600 dark:text-gray-400">{@render children()}</p>{/if}
</a>
