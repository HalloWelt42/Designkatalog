<script>
  // atelier/tabs, atelier/tabs-dialog - Reiter (Vorgabe 4 tabs). Art tafel ist die Tafelreiterzeile (B10): 26 px auf
  // --at-leiste, Reiter in --at-text-3 mit Linie rechts, der aktive hat die Fläche der Tafel (--at-flaeche) und
  // Schrift 600; rechts wahlweise Symbolknöpfe (Snippet aside: Tafelmenü, Einklappen). Art dialog ist die Reiterwahl
  // im Dialog (B13): Linie unten --at-rand-stark, der aktive auf --at-wahl mit Schrift 600.
  // Reiter mit Symbol und Zahl; bei großer Schrift brechen sie als Ganzes um, statt zu kürzen (1.9).
  // Tastatur: Pfeil links und rechts wechseln sofort, Pos1 und Ende an die Ränder; ein gesperrter Reiter bekommt nur
  // den Fokus und nennt seinen Grund (F3). Inhalt im Snippet panel(value) als zugehörige Reiterfläche.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { TIP_ANCHOR } from '../helpers/classes.js';
  import { DISABLED } from '../actions/classes.js';
  import { TAB_ROW, TAB, TAB_IDLE, TAB_ACTIVE } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, icon?: string, count?: number | string, disabled?: boolean, reason?: string }} TabOption
   * @type {{
   *   options: TabOption[], value?: string, label: string, variant?: 'tafel' | 'dialog',
   *   onchange?: (value: string) => void, aside?: import('svelte').Snippet,
   *   panel?: import('svelte').Snippet<[string]>, class?: string, panelClass?: string
   * }}
   */
  let {
    options,
    value = $bindable(options[0]?.value),
    label,
    variant = 'tafel',
    onchange,
    aside,
    panel,
    class: className = '',
    panelClass = '',
  } = $props();

  const ids = { tafel: 'atelier/tabs', dialog: 'atelier/tabs-dialog' };
  const uid = $props.id();
  /** @type {HTMLButtonElement[]} */
  const tabs = [];

  /** @param {TabOption} option */
  function choose(option) {
    if (option.disabled || option.value === value) return;
    value = option.value;
    onchange?.(option.value);
  }

  /** @param {KeyboardEvent} event @param {number} index */
  function onkeydown(event, index) {
    const next = rovingIndex(event, index, options.length, { orientation: 'horizontal' });
    if (next === -1) return;
    tabs[next]?.focus();
    choose(options[next]);
  }
</script>

<div data-el={ids[variant]} class={['min-w-0', className]}>
  <div class={TAB_ROW[variant]}>
    <div role="tablist" aria-label={label} class="flex min-w-0 flex-1 flex-wrap items-stretch">
      {#each options as option, i (option.value)}
        {@const active = option.value === value}
        {@const reasonId = `${uid}-grund-${i}`}
        {#snippet reiter()}
          <button
            bind:this={tabs[i]}
            type="button"
            role="tab"
            id="{uid}-reiter-{i}"
            aria-selected={active}
            aria-controls={panel ? `${uid}-flaeche` : undefined}
            aria-disabled={option.disabled ? 'true' : undefined}
            aria-describedby={option.disabled && option.reason ? reasonId : undefined}
            tabindex={active ? 0 : -1}
            onclick={() => choose(option)}
            onkeydown={(e) => onkeydown(e, i)}
            class={[TAB[variant], active ? TAB_ACTIVE[variant] : TAB_IDLE, DISABLED]}
          >
            {#if option.icon}<Icon name={option.icon} />{/if}
            <span>{option.label}</span>
            {#if option.count !== undefined}<Counter value={option.count} tone="leise" />{/if}
          </button>
        {/snippet}
        {#if option.disabled && option.reason}
          <span class={[TIP_ANCHOR, 'inline-flex']}>
            {@render reiter()}
            <Reason id={reasonId} text={option.reason} />
          </span>
        {:else}
          {@render reiter()}
        {/if}
      {/each}
    </div>
    {#if aside}<div class="flex flex-none items-start">{@render aside()}</div>{/if}
  </div>
  {#if panel}
    {@const index = options.findIndex((o) => o.value === value)}
    <div role="tabpanel" id="{uid}-flaeche" aria-labelledby="{uid}-reiter-{index}" class={panelClass}>
      {@render panel(value)}
    </div>
  {/if}
</div>
