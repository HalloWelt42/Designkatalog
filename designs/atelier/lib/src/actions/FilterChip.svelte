<script>
  // atelier/filter-chip - wählbarer Filter-Chip (C8 .fi-filter): Umschalter (aria-pressed) in Chipform, 20 px hoch,
  // --at-flaeche-2 mit Rand --at-rand, Überfahren und Fokus --at-hover; gewählt --at-wahl mit Schrift 600, der Rand
  // bleibt neutral (Abweichung C8). Mit Symbol und Zahl in Chakra Petch. Klick und Leertaste schalten sofort.
  // Gesperrt mit Grund als Kurzinfo. Mehrere stehen in einer FilterChipGroup.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { TIP_ANCHOR } from '../helpers/classes.js';
  import { FILTER_CHIP, FILTER_CHIP_IDLE, FILTER_CHIP_ON, DISABLED } from './classes.js';

  /**
   * @type {{
   *   pressed?: boolean, label: string, icon?: string, count?: number, role?: 'radio', tabindex?: number,
   *   disabled?: boolean, reason?: string, onchange?: (pressed: boolean) => void, onkeydown?: (event: KeyboardEvent) => void,
   *   ref?: HTMLButtonElement, class?: string
   * }}
   */
  let { pressed = $bindable(false), label, icon, count, role, tabindex, disabled = false, reason, onchange, onkeydown, ref = $bindable(), class: className = '' } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));

  function toggle() {
    if (role === 'radio' && pressed) return;
    pressed = !pressed;
    onchange?.(pressed);
  }
</script>

<span class={[TIP_ANCHOR, 'inline-flex']}>
  <button
    bind:this={ref}
    type="button"
    data-el="atelier/filter-chip"
    {role}
    aria-pressed={role ? undefined : pressed}
    aria-checked={role ? pressed : undefined}
    {tabindex}
    {...lock.attrs}
    onclick={lock.guard(toggle)}
    {onkeydown}
    class={[FILTER_CHIP, pressed ? FILTER_CHIP_ON : FILTER_CHIP_IDLE, DISABLED, className]}
  >
    {#if icon}<Icon name={icon} class="text-at-einheit" />{/if}
    <span>{label}</span>
    {#if count !== undefined}<Counter value={count} tone="leise" class="text-at-einheit" />{/if}
  </button>
  {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
</span>
