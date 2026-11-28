<script>
  // atelier/dimensions - Maße mit Kette (A10 .be-masse): Zahlfelder B und H (62 px) mit Einheit, dazwischen die Kette
  // fa-link als Umschalter; an steht das Symbol in --at-akzent (Zeichen, kein Rand) und hält das Seitenverhältnis:
  // ändert sich B, folgt H und umgekehrt. Wahlweise dahinter Tauschen (fa-right-left) als kleiner Symbolknopf.
  // Beide Felder haben Werteziehen an ihrer Beschriftung. Gesperrt mit Grund an beiden Feldern.
  import Icon from '../foundations/Icon.svelte';
  import NumberField from '../tools/NumberField.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { TIP_ANCHOR } from '../helpers/classes.js';
  import { BUTTON_CORE, DISABLED } from '../actions/classes.js';

  /**
   * @type {{
   *   width?: number, height?: number, linked?: boolean, unit?: string, min?: number, max?: number, step?: number,
   *   swap?: boolean, label?: string, disabled?: boolean, reason?: string,
   *   onchange?: (size: { width: number, height: number, linked: boolean }) => void, class?: string
   * }}
   */
  let {
    width = $bindable(1200),
    height = $bindable(630),
    linked = $bindable(true),
    unit = 'px',
    min = 1,
    max = 30000,
    step = 1,
    swap = false,
    label = 'Größe',
    disabled = false,
    reason,
    onchange,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  // Seitenverhältnis beim Koppeln merken, damit Runden es nicht verschiebt
  let ratio = height ? width / height : 1;
  const round = (/** @type {number} */ v) => Math.min(max, Math.max(min, Math.round(v / step) * step));
  const tell = () => onchange?.({ width, height, linked });

  /** @param {number} v */
  function setWidth(v) {
    if (linked) height = round(v / ratio);
    width = v;
    if (!linked && height) ratio = width / height;
    tell();
  }
  /** @param {number} v */
  function setHeight(v) {
    if (linked) width = round(v * ratio);
    height = v;
    if (!linked && height) ratio = width / height;
    tell();
  }
  function toggle() {
    linked = !linked;
    if (linked && height) ratio = width / height;
    tell();
  }
  function flip() {
    [width, height] = [height, width];
    if (height) ratio = width / height;
    tell();
  }
</script>

<span data-el="atelier/dimensions" role="group" aria-label={label} class={['inline-flex min-w-0 flex-wrap items-center gap-at-l4', className]}>
  <NumberField label="B:" value={width} {unit} {min} {max} {step} width="b62" disabled={lock.on} reason={lock.reason} onchange={setWidth} />
  <span class={[TIP_ANCHOR, 'inline-flex']}>
    <button
      type="button"
      aria-pressed={linked}
      aria-label="Seitenverhältnis halten"
      title="Seitenverhältnis halten"
      {...lock.attrs}
      onclick={lock.guard(toggle)}
      class={[BUTTON_CORE, 'h-at-klein w-at-l12 border-transparent bg-transparent text-at-zahl at-fokus', linked ? 'text-at-akzent' : 'text-at-text-3 hover:text-at-text', DISABLED]}
    >
      <Icon name={linked ? 'link' : 'link-slash'} />
    </button>
    {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
  </span>
  <NumberField label="H:" value={height} {unit} {min} {max} {step} width="b62" disabled={lock.on} reason={lock.reason} onchange={setHeight} />
  {#if swap}<IconButton variant="klein" label="B und H tauschen" icon="right-left" disabled={lock.on} reason={lock.reason} onclick={flip} />{/if}
</span>
