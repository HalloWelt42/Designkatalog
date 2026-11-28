<script>
  // atelier/radio - Optionsfeld (G7 .at-option): Kreis 11 px mit Rand --at-rand-stark auf --at-feld, Wort --at-text-2;
  // gewählt ist der Kreis eine Akzentfläche mit Punkt 3 px in Schrift auf Akzent. Steht immer in einer
  // Optionsgruppe (RadioGroup), die Pfeiltasten, Tab-Folge und Wahl führt; einzeln nur für eigene Gruppen mit
  // role radiogroup. Fokus als Fläche --at-hover um Kreis und Wort. Gesperrt mit Grund als Kurzinfo.
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { TIP_ANCHOR } from '../helpers/classes.js';
  import { DISABLED } from '../actions/classes.js';
  import { CHOICE_ROW, RADIO_DOT, RADIO_DOT_ON, RADIO_CORE } from './classes.js';

  /**
   * @type {{
   *   checked?: boolean, label: string, hint?: string, tabindex?: number, disabled?: boolean, reason?: string,
   *   onselect?: () => void, onkeydown?: (event: KeyboardEvent) => void, ref?: HTMLButtonElement, class?: string
   * }}
   */
  let { checked = false, label, hint, tabindex, disabled = false, reason, onselect, onkeydown, ref = $bindable(), class: className = '' } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
</script>

<span class={[TIP_ANCHOR, 'inline-flex min-w-0']}>
  <button
    bind:this={ref}
    type="button"
    data-el="atelier/radio"
    role="radio"
    aria-checked={checked}
    {tabindex}
    {...lock.attrs}
    onclick={lock.guard(() => onselect?.())}
    {onkeydown}
    class={[CHOICE_ROW, hint && 'items-start', DISABLED, className]}
  >
    <span class={[checked ? RADIO_DOT_ON : RADIO_DOT, hint && 'mt-[0.2em]']} aria-hidden="true">
      {#if checked}<span class={RADIO_CORE}></span>{/if}
    </span>
    <span class="grid min-w-0">
      <span class={checked ? 'text-at-text' : ''}>{label}</span>
      {#if hint}<span class="text-at-einheit text-at-text-3">{hint}</span>{/if}
    </span>
  </button>
  {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
</span>
