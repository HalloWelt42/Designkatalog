<script>
  // mirage/breadcrumb - Brotkrumen, ergänzt im Stil der Doku-Links: kleine graue Schrift, Links werden
  // beim Überfahren dunkler, kleine gedämpfte Pfeile als Trenner, aktuelle Seite mittelfett ohne Link.
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING } from '../overlays/classes.js';

  /**
   * @type {{ items: Array<{ label: string, href?: string }>, label?: string, class?: string }}
   */
  let { items, label = 'Brotkrumen', class: className = '' } = $props();
</script>

<nav data-el="mirage/breadcrumb" aria-label={label} class={className}>
  <ol class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-500 dark:text-gray-400">
    {#each items as item, i (i)}
      <li class="flex items-center gap-2">
        {#if i > 0}
          <Icon name="chevron-right" class="text-[0.55rem] opacity-40" />
        {/if}
        {#if i === items.length - 1}
          <span aria-current="page" class="font-medium text-gray-800 dark:text-white">{item.label}</span>
        {:else}
          <a href={item.href ?? '#'} class={['rounded transition duration-200 hover:text-gray-800 dark:hover:text-gray-100', FOCUS_RING]}>{item.label}</a>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
