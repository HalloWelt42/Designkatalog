<script>
  // mirage/nav-search - Such-Taste im Stil der Nav-Pille (A11): Lupe, Beschriftung und Tastenkürzel.
  // hotkey hört zusätzlich auf Strg+K bzw. Befehl+K und löst onclick aus.
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING, PILL_IDLE, PILL_RING } from '../overlays/classes.js';

  /** @type {{ label?: string, shortcut?: string, hotkey?: boolean, onclick?: () => void, class?: string }} */
  let { label = 'Suchen', shortcut = 'Strg K', hotkey = false, onclick, class: className = '' } = $props();

  $effect(() => {
    if (!hotkey) return;
    const handler = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onclick?.();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });
</script>

<button
  type="button"
  data-el="mirage/nav-search"
  class={['inline-flex h-10 items-center gap-2 rounded-full pr-1.5 pl-3.5 text-sm transition duration-200', PILL_IDLE, PILL_RING, FOCUS_RING, className]}
  aria-keyshortcuts={hotkey ? 'Control+K Meta+K' : undefined}
  {onclick}
>
  <Icon name="magnifying-glass" class="text-[0.85rem] opacity-60" />
  <span class="pr-1">{label}</span>
  {#if shortcut}
    <kbd class="hidden pointer-fine:inline rounded-full bg-white/70 px-2 py-1 font-sans text-[11px] leading-none text-gray-500 ring-1 ring-black/5 dark:bg-white/10 dark:text-zinc-400 dark:ring-white/10">{shortcut}</kbd>
  {/if}
</button>
