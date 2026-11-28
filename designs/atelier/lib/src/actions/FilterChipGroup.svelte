<script>
  // atelier/filter-chip-group - Gruppe wählbarer Filter-Chips (C8 Filter, E8 Absichtsfilter im Maß der Werkbank):
  // Chips mit 3 px Lücke, brechen um. multiple wählt beliebig viele (Umschalter, value ist eine Liste), sonst genau
  // einen (Optionsgruppe, Pfeile wählen sofort). Pfeile wandern durch die Chips, nur einer liegt in der Tab-Folge.
  // Mit clearable steht vorn "Alle" (setzt die Wahl zurück). Gesperrte Chips nennen ihren Grund.
  import FilterChip from './FilterChip.svelte';
  import { rovingIndex } from '../helpers/roving.js';

  /**
   * @typedef {{ value: string, label: string, icon?: string, count?: number, disabled?: boolean, reason?: string }} Option
   * @type {{
   *   options: Option[], value?: string | string[], multiple?: boolean, label: string, clearable?: boolean,
   *   onchange?: (value: string | string[]) => void, class?: string
   * }}
   */
  let { options, value = $bindable(), multiple = false, label, clearable = false, onchange, class: className = '' } = $props();

  /** @type {HTMLButtonElement[]} */
  const refs = $state([]);
  const all = $derived(clearable ? [{ value: '', label: 'Alle' }, ...options] : options);
  const chosen = $derived(multiple ? (Array.isArray(value) ? value : []) : [value ?? '']);
  /** @param {Option} o */
  const isOn = (o) => (o.value === '' ? (multiple ? chosen.length === 0 : !value) : chosen.includes(o.value));
  let focusIndex = $state(0);
  const tabIndex = $derived(multiple ? focusIndex : Math.max(0, all.findIndex(isOn)));

  /** @param {Option} option */
  function press(option) {
    if (option.disabled) return;
    if (option.value === '') value = multiple ? [] : '';
    else if (multiple) value = chosen.includes(option.value) ? chosen.filter((v) => v !== option.value) : [...chosen, option.value];
    else value = option.value;
    onchange?.(/** @type {string | string[]} */ (value));
  }

  /** @param {KeyboardEvent} event @param {number} i */
  function keydown(event, i) {
    const next = rovingIndex(event, i, all.length, { orientation: 'horizontal' });
    if (next === -1) return;
    focusIndex = next;
    if (!multiple && !all[next].disabled) press(all[next]);
    refs[next]?.focus();
  }
</script>

<div
  data-el="atelier/filter-chip-group"
  role={multiple ? 'group' : 'radiogroup'}
  aria-label={label}
  class={['flex min-w-0 flex-wrap gap-at-l3', className]}
>
  {#each all as option, i (option.value)}
    <FilterChip
      bind:ref={refs[i]}
      pressed={isOn(option)}
      label={option.label}
      icon={option.icon}
      count={option.count}
      role={multiple ? undefined : 'radio'}
      tabindex={i === tabIndex ? 0 : -1}
      disabled={option.disabled}
      reason={option.reason}
      onchange={() => press(option)}
      onkeydown={(e) => keydown(e, i)}
    />
  {/each}
</div>
