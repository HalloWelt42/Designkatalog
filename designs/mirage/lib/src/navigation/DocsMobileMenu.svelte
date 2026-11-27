<script>
  // mirage/docs-mobile-menu - Doku-Menü unter lg (G3): breite Taste mit zartem Violett-Verlauf, Icon,
  // Beschriftung und Unterzeile; darunter klappt ein graues Feld (dunkel Mirage) mit der Doku-Navigation auf.
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING } from '../overlays/classes.js';
  import { collapse } from '../overlays/motion.js';

  /**
   * @type {{ open?: boolean, label?: string, hint?: string, icon?: string, class?: string, children: import('svelte').Snippet }}
   */
  let { open = $bindable(false), label = 'Menü', hint = '', icon = 'bars-staggered', class: className = '', children } = $props();

  const uid = $props.id();
</script>

<div data-el="mirage/docs-mobile-menu" class={className}>
  <button
    type="button"
    aria-expanded={open}
    aria-controls="{uid}-panel"
    class={['mb-2 flex w-full items-center gap-2.5 rounded-xl bg-gradient-to-tl from-transparent to-violet-100 px-3.5 py-3 dark:from-slate-900/30 dark:to-indigo-400/30', FOCUS_RING]}
    onclick={() => (open = !open)}
  >
    <span class="grid size-6 shrink-0 place-items-center" aria-hidden="true"><Icon name={icon} class="text-[1.15rem]" /></span>
    <div class="text-left">
      <div class="leading-6">{label}</div>
      {#if hint}<div class="text-xs opacity-50">{hint}</div>{/if}
    </div>
  </button>
  {#if open}
    <div id="{uid}-panel" class="rounded-xl bg-gray-100 dark:bg-mirage" transition:collapse>
      <div class="p-6">{@render children()}</div>
    </div>
  {/if}
</div>
