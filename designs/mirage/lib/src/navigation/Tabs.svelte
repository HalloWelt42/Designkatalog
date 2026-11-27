<script>
  // mirage/tabs - Reiterleiste mit Inhalt, ergänzt im Stil der Doku-Navigation: feine Grundlinie,
  // aktiver Reiter mit 2 px Linie in Violett-400 (dunkel 90 %) und kräftiger Schrift, übrige grau mit
  // dunklerer Schrift und grauer Linie beim Überfahren, deaktivierte gedämpft.
  // Pfeiltasten, Pos1 und Ende wechseln den Reiter (deaktivierte werden übersprungen).
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING } from '../overlays/classes.js';
  import { rovingIndex } from './roving.js';

  /**
   * @typedef {{ value: string, label: string, icon?: string, disabled?: boolean }} TabEntry
   * @type {{
   *   tabs: TabEntry[],
   *   value?: string,
   *   onchange?: (value: string) => void,
   *   label?: string,
   *   class?: string,
   *   panel?: import('svelte').Snippet<[TabEntry]>
   * }}
   */
  let { tabs, value = $bindable(), onchange, label = 'Reiter', class: className = '', panel } = $props();

  const uid = $props.id();
  /** @type {HTMLButtonElement[]} */ const buttons = [];
  const current = $derived(Math.max(0, tabs.findIndex((tab) => tab.value === value && !tab.disabled)));

  function select(index) {
    if (tabs[index].disabled) return;
    value = tabs[index].value;
    onchange?.(tabs[index].value);
  }

  function keydown(event, index) {
    const next = rovingIndex(event, index, tabs.length, (i) => !!tabs[i].disabled);
    if (next === -1) return;
    select(next);
    buttons[next]?.focus();
  }
</script>

<div data-el="mirage/tabs" class={className}>
  <div role="tablist" aria-label={label} class="flex gap-1 overflow-x-auto border-b border-gray-200 dark:border-white/10">
    {#each tabs as tab, i (tab.value)}
      <button
        bind:this={buttons[i]}
        id="{uid}-tab-{i}"
        type="button"
        role="tab"
        aria-selected={i === current}
        aria-controls="{uid}-panel-{i}"
        tabindex={i === current ? 0 : -1}
        disabled={tab.disabled}
        class={[
          '-mb-px inline-flex shrink-0 items-center gap-2 rounded-t-lg border-b-2 px-3 py-2.5 text-sm transition-all duration-200',
          i === current
            ? 'border-violet-400 font-medium text-violet-800/80 dark:border-violet-400/90 dark:text-white'
            : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-800 dark:text-gray-400 dark:hover:border-white/20 dark:hover:text-gray-100',
          'disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-transparent',
          FOCUS_RING,
        ]}
        onclick={() => select(i)}
        onkeydown={(event) => keydown(event, i)}
      >
        {#if tab.icon}<Icon name={tab.icon} class="text-[0.85rem] opacity-70" />{/if}
        {tab.label}
      </button>
    {/each}
  </div>
  {#if panel}
    {#each tabs as tab, i (tab.value)}
      <div id="{uid}-panel-{i}" role="tabpanel" aria-labelledby="{uid}-tab-{i}" tabindex="0" hidden={i !== current} class={['pt-5 outline-none', FOCUS_RING]}>
        {#if i === current}{@render panel(tab)}{/if}
      </div>
    {/each}
  {/if}
</div>
