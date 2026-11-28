<script>
  // mirage/card-tile - Merkmal-Kachel (C20): gray-50 mit Ring gray-200, beim Überfahren eine Stufe kräftiger (200 ms).
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /** @type {{ href?: string, icon?: string, title: string, class?: string, children?: import('svelte').Snippet }} */
  let { href, icon = '', title, class: className = '', children } = $props();

  const surface = 'block rounded-xl bg-gray-50 p-5 ring-1 ring-gray-200 transition duration-200 hover:bg-gray-100 hover:ring-gray-300 dark:bg-gray-900 dark:ring-gray-800 dark:hover:bg-gray-800 dark:hover:ring-gray-700';
</script>

<svelte:element this={href ? 'a' : 'div'} {href} data-el="mirage/card-tile" class={['h-full', surface, href ? FOCUS_RING : '', className]}>
  {#if icon}<Icon name={icon} class="text-[1.25rem] text-emerald-600 dark:text-emerald-400" />{/if}
  <h3 class={['font-semibold text-gray-900 dark:text-white', icon ? 'mt-3' : '']}>{title}</h3>
  {#if children}<p class="mt-1 text-sm text-gray-600 dark:text-gray-400">{@render children()}</p>{/if}
</svelte:element>
