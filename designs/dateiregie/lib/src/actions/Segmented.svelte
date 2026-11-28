<script>
  // dateiregie/segmented - Segment (Vorgabe A6): Schiene --dr-flaeche-2 mit 1 px Rand, darin gleich breite Teile.
  // Gewählt: Tafelfläche, Schrift Akzent 600, ruhiger neutraler Schatten (ohne Ring); ungewählt durchsichtig, 500;
  // Hover --dr-karte-3.
  // Reicht die Breite nicht, bricht die Schiene in eine zweite Zeile um, statt Wörter zu kürzen.
  // Teile mit Symbol, Wort und Zahl (Chakra Petch); Teile ohne Wirkung sind gesperrt (etwa Zähler 0).
  // role radiogroup oder tablist: genau ein Teil gewählt, Pfeile wechseln sofort, nur der gewählte Teil in der Tab-Folge.
  // role group: Handlungen ohne Wahl (Alle, Keine, Umkehren), jeder Teil ruft onaction.
  // size lg (Außenhöhe 44 px, Telefon), md (36 px) oder sm (28 px); full füllt die Breite des Felds.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { SEGMENT_TRACK, SEGMENT_PART, SEGMENT_SIZES, SEGMENT_IDLE, SEGMENT_ACTIVE, DISABLED } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, icon?: string, count?: number | string, disabled?: boolean, title?: string }} Option
   * @type {{
   *   options: Option[], value?: string, label: string, onchange?: (value: string) => void, onaction?: (value: string) => void,
   *   role?: 'radiogroup' | 'tablist' | 'group', size?: 'lg' | 'md' | 'sm', iconOnly?: boolean, full?: boolean, class?: string
   * }}
   */
  let {
    options,
    value = $bindable(options[0]?.value),
    label,
    onchange,
    onaction,
    role = 'radiogroup',
    size = 'md',
    iconOnly = false,
    full = false,
    class: className = '',
  } = $props();

  /** @type {HTMLButtonElement[]} */
  const parts = [];
  const choosing = $derived(role !== 'group');
  const itemRole = $derived(role === 'tablist' ? 'tab' : role === 'radiogroup' ? 'radio' : undefined);
  const selectedIndex = $derived(Math.max(0, options.findIndex((o) => o.value === value)));

  /** @param {Option} option */
  function press(option) {
    if (!choosing) {
      onaction?.(option.value);
      return;
    }
    if (option.value === value) return;
    value = option.value;
    onchange?.(option.value);
  }

  /** @param {KeyboardEvent} event @param {number} index */
  function onkeydown(event, index) {
    if (!choosing) return;
    const next = rovingIndex(event, index, options.length, { isDisabled: (i) => !!options[i].disabled, orientation: 'horizontal' });
    if (next === -1) return;
    press(options[next]);
    parts[next]?.focus();
  }
</script>

<div
  data-el="dateiregie/segmented"
  {role}
  aria-label={label}
  class={[SEGMENT_TRACK, full ? 'flex w-full' : 'inline-flex', className]}
>
  {#each options as option, i (option.value)}
    {@const active = choosing && option.value === value}
    <button
      bind:this={parts[i]}
      type="button"
      role={itemRole}
      aria-checked={itemRole === 'radio' ? active : undefined}
      aria-selected={itemRole === 'tab' ? active : undefined}
      tabindex={choosing ? (i === selectedIndex ? 0 : -1) : undefined}
      disabled={option.disabled}
      title={option.title ?? (iconOnly ? option.label : undefined)}
      onclick={() => press(option)}
      onkeydown={(e) => onkeydown(e, i)}
      class={[SEGMENT_PART, SEGMENT_SIZES[size], active ? SEGMENT_ACTIVE : SEGMENT_IDLE, DISABLED]}
    >
      {#if option.icon}<Icon name={option.icon} />{/if}
      {#if iconOnly && option.icon}
        <span class={VISUALLY_HIDDEN}>{option.label}</span>
      {:else}
        <span>{option.label}</span>
      {/if}
      {#if option.count !== undefined}<Counter value={option.count} />{/if}
    </button>
  {/each}
</div>
