<script>
  // strukturblick/phone-tab-bar - Reiterleiste unten am Telefon (Vorgabe I3): vier gleich breite Reiter mit großem
  // Symbol (22 px) und Namen in Etikettgröße, mindestens 56 px hoch. Der gewählte ist erhaben in der Panelfarbe
  // und leuchtet im Akzent wie ein Segmentteil. Unten der sichere Rand des Geräts. Pfeile wechseln den Reiter.
  // Namen kürzen nie: passen sie nicht (große Schrift), brechen sie mittig um, lange Wörter mit Silbentrennung.
  import Icon from '../foundations/Icon.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { FOCUS_RING_INSET, WRAP_WORDS } from '../helpers/classes.js';
  import { BAR_FOOT } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, icon: string, href?: string }} PhoneTab
   * @type {{ items: PhoneTab[], value?: string, label?: string, onchange?: (value: string) => void, class?: string }}
   */
  let { items, value = $bindable(items[0]?.value), label = 'Bereiche', onchange, class: className = '' } = $props();

  /** @type {HTMLElement[]} */
  const tabs = [];

  /** @param {string} next */
  function select(next) {
    if (next === value) return;
    value = next;
    onchange?.(next);
  }

  /** @param {KeyboardEvent} event @param {number} index */
  function onkeydown(event, index) {
    const next = rovingIndex(event, index, items.length, { orientation: 'horizontal' });
    if (next === -1) return;
    select(items[next].value);
    tabs[next]?.focus();
  }

  const PART = 'flex min-h-14 min-w-0 flex-col items-center justify-center gap-0.5 border-0 px-1 py-1 text-sb-marke no-underline cursor-pointer';
  const IDLE = 'bg-transparent text-sb-text-3 hover:text-sb-text-2';
  const ACTIVE = 'bg-sb-panel sb-erhaben-flach font-semibold text-sb-akzent sb-schein-text';
</script>

<nav
  data-el="strukturblick/phone-tab-bar"
  aria-label={label}
  class={['grid grid-cols-4 px-1 pt-1 pb-[env(safe-area-inset-bottom)]', BAR_FOOT, className]}
>
  {#each items as item, i (item.value)}
    {@const active = item.value === value}
    {#snippet inner()}
      <Icon name={item.icon} class="text-[1.375rem]" />
      <span class={['max-w-full text-center', WRAP_WORDS]}>{item.label}</span>
    {/snippet}
    {#if item.href}
      <a
        bind:this={tabs[i]}
        href={item.href}
        aria-current={active ? 'page' : undefined}
        tabindex={active ? 0 : -1}
        onclick={() => select(item.value)}
        onkeydown={(e) => onkeydown(e, i)}
        class={[PART, active ? ACTIVE : IDLE, FOCUS_RING_INSET]}>{@render inner()}</a
      >
    {:else}
      <button
        bind:this={tabs[i]}
        type="button"
        aria-current={active ? 'page' : undefined}
        tabindex={active ? 0 : -1}
        onclick={() => select(item.value)}
        onkeydown={(e) => onkeydown(e, i)}
        class={[PART, active ? ACTIVE : IDLE, FOCUS_RING_INSET]}>{@render inner()}</button
      >
    {/if}
  {/each}
</nav>
