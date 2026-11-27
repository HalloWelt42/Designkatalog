<script>
  // mirage/chip-* - Icon-Pillen der Startseite (B11).
  // link: Pille mit Ring, beim Überfahren 105 % groß, heller Grund, Schrift schwarz bzw. weiß (200 ms).
  // static: ruhige Pille ohne Ring, rundung 12 px. removable: eigene Ergänzung im selben Stil mit Entfernen-Taste.
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING } from '../helpers/classes.js';

  /**
   * @type {{
   *   variant?: 'link' | 'static' | 'removable',
   *   href?: string,
   *   icon?: string | import('svelte').Snippet,
   *   onremove?: () => void,
   *   removeLabel?: string,
   *   class?: string,
   *   children: import('svelte').Snippet
   * }}
   */
  let { variant = 'link', href = '#', icon, onremove, removeLabel = 'Entfernen', class: className = '', children } = $props();

  const iconBox = { link: 'grid place-items-center *:size-5 2xl:*:size-6', static: 'grid place-items-center *:size-5 xs:*:size-5.5', removable: 'grid place-items-center *:size-4' };
  const faSize = { link: 'text-[1.25rem] 2xl:text-[1.5rem]', static: 'text-[1.25rem] xs:text-[1.375rem]', removable: 'text-[1rem]' };
</script>

{#snippet glyph()}
  {#if typeof icon === 'string'}
    <span class={iconBox[variant]}><Icon name={icon} class={['grid place-items-center', faSize[variant]]} /></span>
  {:else if icon}
    <span class={iconBox[variant]}>{@render icon()}</span>
  {/if}
{/snippet}

{#if variant === 'link'}
  <a
    {href}
    data-el="mirage/chip-link"
    class={[
      'inline-flex items-center gap-2 rounded-full bg-white/50 py-2 pr-4 pl-3.5 text-sm text-slate-500 ring-1 ring-slate-200 transition duration-200 will-change-transform hover:bg-white/70 hover:text-black hover:ring-slate-200 motion-safe:hover:scale-105 2xl:py-2.5 2xl:pr-5 2xl:pl-4 2xl:text-base dark:bg-cloud/30 dark:text-gray-400 dark:ring-slate-700/80 dark:hover:bg-cloud/50 dark:hover:text-white dark:hover:ring-slate-700',
      FOCUS_RING,
      className,
    ]}
  >
    {@render glyph()}
    {@render children()}
  </a>
{:else if variant === 'static'}
  <span
    data-el="mirage/chip-static"
    class={['inline-flex items-center gap-2 rounded-xl bg-white/50 py-2.5 pr-4.5 pl-3.5 text-sm text-slate-600 transition duration-200 will-change-transform xs:pr-5 xs:pl-4 xs:text-base dark:bg-cloud/30 dark:text-gray-400', className]}
  >
    {@render glyph()}
    {@render children()}
  </span>
{:else}
  <span
    data-el="mirage/chip-removable"
    class={['inline-flex items-center gap-1.5 rounded-full bg-white/50 py-1 pr-1 pl-3 text-sm text-slate-600 ring-1 ring-slate-200 dark:bg-cloud/30 dark:text-gray-400 dark:ring-slate-700/80', className]}
  >
    {@render glyph()}
    {@render children()}
    <button
      type="button"
      onclick={() => onremove?.()}
      aria-label={removeLabel}
      class={['grid size-6 place-items-center rounded-full text-slate-400 transition duration-200 hover:bg-white/80 hover:text-black dark:hover:bg-cloud/60 dark:hover:text-white', FOCUS_RING]}
    >
      <Icon name="xmark" class="text-[0.75rem]" />
    </button>
  </span>
{/if}
