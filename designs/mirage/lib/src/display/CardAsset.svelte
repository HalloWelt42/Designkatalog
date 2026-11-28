<script>
  // mirage/card-asset - Markenkachel (C29): Kachel 200 px hoch, hell (gray-100, Ring gray-300) oder dunkel (gray-900,
  // Ring gray-800) fest und unabhängig vom Modus; das Zeichen wächst beim Überfahren der Gruppe auf 105 % (200 ms).
  // Darunter Herunterladen-Taste mit Ring.
  import Icon from '../icons/Icon.svelte';
  import LogoMark from './LogoMark.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /** @type {{ name: string, surface?: 'light' | 'dark', action?: string, href?: string, class?: string }} */
  let { name, surface = 'light', action = 'Herunterladen', href = '#', class: className = '' } = $props();
</script>

<div data-el="mirage/card-asset" class={['h-full', 'group flex flex-col items-center gap-5', className]}>
  <div class={['grid h-50 w-full place-items-center rounded-xl p-5 ring-1', surface === 'light' ? 'bg-gray-100 text-gray-800 ring-gray-300' : 'bg-gray-900 text-white ring-gray-800']}>
    <LogoMark label={name} class="scale-150 transition duration-200 will-change-transform motion-safe:group-hover:scale-[1.575]" />
  </div>
  <a
    {href}
    class={['inline-flex items-center gap-2 rounded-xl bg-white py-3 pr-5 pl-3.5 text-sm font-medium ring-1 ring-gray-300 transition duration-200 ring-inset hover:bg-gray-100 dark:bg-cloud/60 dark:text-white dark:ring-transparent dark:hover:bg-cloud', FOCUS_RING]}
  >
    <Icon name="download" class="text-[1rem]" />
    {action}
  </a>
</div>
