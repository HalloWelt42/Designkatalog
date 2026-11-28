<script>
  // kiste/segmented - Wahlreihe (B16, C10): Schiene --ki-papier-weich mit Rand, darin gleich breite Wahlen, genau eine
  // aktiv als Tintenfläche 600. Telefon: Wahl 44 hoch, Schiene Ecke 8 mit 4 px Innenrand; Rechner: 28 hoch, Ecke 4,
  // 2 px, Hover --ki-papier-tief. columns 2 stellt zwei je Reihe (.r-wahlreihe.zwei), full füllt die Breite.
  // look pills zeigt die Werte als Pillen (Filter "Alle 50", B14 .h-pille.wahl), umbrechend; Kennung dann
  // kiste/segmented-pills.
  // role tablist (Inhalte wechseln) oder radiogroup (Wert wählen): Pfeile wechseln und wählen sofort, Pos1 und Ende
  // springen, nur die aktive Wahl liegt in der Tab-Folge. Gesperrte Werte werden übersprungen.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { SEGMENT_TRACK, SEGMENT_TRACK_TWO, SEGMENT_PART, SEGMENT_IDLE, SEGMENT_ACTIVE, PILL_ROW, PILL_PART, PILL_IDLE, PILL_ACTIVE } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, icon?: string, count?: number | string, disabled?: boolean, title?: string }} Option
   * @type {{
   *   options: Option[], value?: string, label: string, onchange?: (value: string) => void,
   *   role?: 'tablist' | 'radiogroup', look?: 'rail' | 'pills', columns?: 1 | 2, full?: boolean, iconOnly?: boolean,
   *   class?: string
   * }}
   */
  let {
    options,
    value = $bindable(options[0]?.value),
    label,
    onchange,
    role = 'radiogroup',
    look = 'rail',
    columns = 1,
    full = false,
    iconOnly = false,
    class: className = '',
  } = $props();

  /** @type {HTMLButtonElement[]} */
  const parts = [];
  const itemRole = $derived(role === 'tablist' ? 'tab' : 'radio');
  const selectedIndex = $derived(Math.max(0, options.findIndex((o) => o.value === value)));
  const pills = $derived(look === 'pills');

  /** @param {Option} option */
  function choose(option) {
    if (option.value === value) return;
    value = option.value;
    onchange?.(option.value);
  }

  /** @param {KeyboardEvent} event @param {number} index */
  function onkeydown(event, index) {
    const next = rovingIndex(event, index, options.length, { isDisabled: (i) => !!options[i].disabled, orientation: 'both' });
    if (next === -1) return;
    choose(options[next]);
    parts[next]?.focus();
  }
</script>

<div
  data-el={pills ? 'kiste/segmented-pills' : 'kiste/segmented'}
  {role}
  aria-label={label}
  class={[
    pills ? PILL_ROW : [columns === 2 ? SEGMENT_TRACK_TWO : SEGMENT_TRACK, full || columns === 2 ? 'w-full' : 'w-fit max-w-full'],
    className,
  ]}
>
  {#each options as option, i (option.value)}
    {@const active = option.value === value}
    <button
      bind:this={parts[i]}
      type="button"
      role={itemRole}
      aria-checked={itemRole === 'radio' ? active : undefined}
      aria-selected={itemRole === 'tab' ? active : undefined}
      tabindex={i === selectedIndex ? 0 : -1}
      disabled={option.disabled}
      title={option.title ?? (iconOnly ? option.label : undefined)}
      onclick={() => choose(option)}
      onkeydown={(e) => onkeydown(e, i)}
      class={pills ? [PILL_PART, active ? PILL_ACTIVE : PILL_IDLE] : [SEGMENT_PART, active ? SEGMENT_ACTIVE : SEGMENT_IDLE]}
    >
      {#if option.icon}<Icon name={option.icon} class="text-ki-knopf-icon" />{/if}
      {#if iconOnly && option.icon}
        <span class={VISUALLY_HIDDEN}>{option.label}</span>
      {:else}
        <span>{option.label}</span>
      {/if}
      {#if option.count !== undefined}<Counter value={option.count} tone="pille" />{/if}
    </button>
  {/each}
</div>
