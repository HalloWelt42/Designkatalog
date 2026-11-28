<script>
  // atelier/radio-group - Optionsgruppe (G7): Optionsfelder untereinander (Lücke 4 px) oder nebeneinander (brechen um,
  // Lücke 12 px). Genau eines gewählt; nur das gewählte liegt in der Tab-Folge, Pfeile wählen sofort das nächste
  // (gesperrte werden übersprungen, F3), Pos1 und Ende die Ränder. Mit Zusatzzeile je Option (hint, 11 px leise).
  // Die Werte im Muster nennen immer die deutsche Beschriftung.
  import Radio from './Radio.svelte';
  import { rovingIndex } from '../helpers/roving.js';

  /**
   * @typedef {{ value: string, label: string, hint?: string, disabled?: boolean, reason?: string }} Option
   * @type {{
   *   options: Option[], value?: string, label: string, hideLabel?: boolean, orientation?: 'vertical' | 'horizontal',
   *   describedby?: string, onchange?: (value: string) => void, class?: string
   * }}
   */
  let { options, value = $bindable(), label, hideLabel = true, orientation = 'vertical', describedby, onchange, class: className = '' } = $props();

  const uid = $props.id();
  /** @type {HTMLButtonElement[]} */
  const refs = $state([]);
  const current = $derived(Math.max(0, options.findIndex((o) => o.value === value && !o.disabled)));

  /** @param {number} i */
  function choose(i) {
    const option = options[i];
    if (!option || option.disabled || option.value === value) return;
    value = option.value;
    onchange?.(option.value);
  }

  /** @param {KeyboardEvent} event @param {number} i */
  function keydown(event, i) {
    const next = rovingIndex(event, i, options.length, { isDisabled: (k) => !!options[k].disabled });
    if (next === -1) return;
    choose(next);
    refs[next]?.focus();
  }
</script>

<div
  data-el="atelier/radio-group"
  role="radiogroup"
  aria-label={hideLabel ? label : undefined}
  aria-labelledby={hideLabel ? undefined : `gruppe-${uid}`}
  aria-describedby={describedby}
  class={['flex min-w-0', orientation === 'vertical' ? 'flex-col items-start gap-at-l4' : 'flex-wrap items-center gap-x-at-l12 gap-y-at-l4', className]}
>
  {#if !hideLabel}<span id={`gruppe-${uid}`} class="text-at-basis text-at-text-2">{label}</span>{/if}
  {#each options as option, i (option.value)}
    <Radio
      bind:ref={refs[i]}
      checked={option.value === value}
      label={option.label}
      hint={option.hint}
      disabled={option.disabled}
      reason={option.reason}
      tabindex={i === current ? 0 : -1}
      onselect={() => choose(i)}
      onkeydown={(e) => keydown(e, i)}
    />
  {/each}
</div>
