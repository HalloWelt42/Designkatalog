<script>
  // atelier/segmented - Segment (A3 .be-gruppe als Einfachwahl): kleine Knöpfe teilen sich den Rand, der gewählte
  // Teil steht auf --at-wahl mit Schrift 600 (Rand bleibt --at-rand, Abweichung A3). Reicht die Breite nicht, bricht
  // die Gruppe mit 2 px Zeilenabstand um, statt Wörter zu kürzen (wrap, Vorgabe), oder füllt mit full die Breite.
  // Teile mit Symbol, Wort und Zahl; iconOnly zeigt nur Symbole (22 px, in Knopfhöhe 24 px breit wie die Ausrichtung).
  // role radiogroup oder tablist: genau ein Teil gewählt, Pfeile wechseln sofort; ein gesperrter Teil bekommt dabei
  // nur den Fokus und nennt seinen Grund (F3). role group: Handlungen ohne Wahl, jeder Teil ruft onaction.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { VISUALLY_HIDDEN, TIP_ANCHOR } from '../helpers/classes.js';
  import { SEGMENT_TRACK, SEGMENT_PART, SEGMENT_SIZES, SEGMENT_ICON_SIZES, SEGMENT_IDLE, SEGMENT_ACTIVE, DISABLED } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, icon?: string, count?: number | string, disabled?: boolean, reason?: string, title?: string }} Option
   * @type {{
   *   options: Option[], value?: string, label: string, onchange?: (value: string) => void, onaction?: (value: string) => void,
   *   role?: 'radiogroup' | 'tablist' | 'group', size?: 'sm' | 'md', iconOnly?: boolean, full?: boolean, class?: string
   * }}
   */
  let {
    options,
    value = $bindable(options[0]?.value),
    label,
    onchange,
    onaction,
    role = 'radiogroup',
    size = 'sm',
    iconOnly = false,
    full = false,
    class: className = '',
  } = $props();

  const uid = $props.id();
  /** @type {HTMLButtonElement[]} */
  const parts = [];
  const choosing = $derived(role !== 'group');
  const itemRole = $derived(role === 'tablist' ? 'tab' : role === 'radiogroup' ? 'radio' : undefined);
  const selectedIndex = $derived(Math.max(0, options.findIndex((o) => o.value === value)));

  /** @param {Option} option */
  function press(option) {
    if (option.disabled) return;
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
    const next = rovingIndex(event, index, options.length, { orientation: 'horizontal' });
    if (next === -1) return;
    press(options[next]);
    parts[next]?.focus();
  }
</script>

<div data-el="atelier/segmented" {role} aria-label={label} class={[SEGMENT_TRACK, full ? 'flex w-full' : 'inline-flex', className]}>
  {#each options as option, i (option.value)}
    {@const active = choosing && option.value === value}
    {@const reasonId = `grund-${uid}-${i}`}
    {#snippet teil()}
      <button
        bind:this={parts[i]}
        type="button"
        role={itemRole}
        aria-checked={itemRole === 'radio' ? active : undefined}
        aria-selected={itemRole === 'tab' ? active : undefined}
        aria-disabled={option.disabled ? 'true' : undefined}
        aria-describedby={option.disabled && option.reason ? reasonId : undefined}
        tabindex={choosing ? (i === selectedIndex ? 0 : -1) : undefined}
        title={option.title ?? (iconOnly ? option.label : undefined)}
        onclick={() => press(option)}
        onkeydown={(e) => onkeydown(e, i)}
        class={[SEGMENT_PART, iconOnly && option.icon ? SEGMENT_ICON_SIZES[size] : SEGMENT_SIZES[size], full && 'flex-[1_0_0]', active ? SEGMENT_ACTIVE : SEGMENT_IDLE, DISABLED]}
      >
        {#if option.icon}<Icon name={option.icon} />{/if}
        {#if iconOnly && option.icon}
          <span class={VISUALLY_HIDDEN}>{option.label}</span>
        {:else}
          <span>{option.label}</span>
        {/if}
        {#if option.count !== undefined}<Counter value={option.count} tone="leise" />{/if}
      </button>
    {/snippet}
    <!-- Ein gesperrter Teil mit Grund steht mit seiner Kurzinfo in einer Hülle, damit die Deckkraft sie nicht trifft -->
    {#if option.disabled && option.reason}
      <span class={[TIP_ANCHOR, 'inline-flex', full && 'flex-[1_0_0]']}>
        {@render teil()}
        <Reason id={reasonId} text={option.reason} />
      </span>
    {:else}
      {@render teil()}
    {/if}
  {/each}
</div>
