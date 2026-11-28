<script>
  // kiste/quantity-stepper - Mengenstufe (B16, C10 Stufen): Minus, Wert, Plus in einem Rahmen wie ein Feld; Knöpfe in
  // Griffhöhe (48 / 34), Wert in der Mitte groß 600 mit Tabellenziffern, mindestens 72 / 48 breit, mit Einheit
  // ("2 Karton"), bricht nie um. An den Grenzen ist der Knopf gesperrt und nennt den Grund sichtbar darunter und im
  // aria-label ("Weniger geht nicht: mindestens 1"). Pfeil hoch und runter ändern den Wert, Bild auf und ab um zehn Schritte. Fokus als Messingfläche.
  import Icon from '../foundations/Icon.svelte';
  import DisabledReason from '../actions/DisabledReason.svelte';
  import { STEPPER, STEPPER_BUTTON, STEPPER_VALUE } from './classes.js';

  /**
   * @type {{ value?: number, min?: number, max?: number, step?: number, unit?: string, label?: string,
   *   format?: (value: number) => string, disabled?: boolean, onchange?: (value: number) => void, class?: string }}
   */
  let {
    value = $bindable(1),
    min = 0,
    max = Infinity,
    step = 1,
    unit = '',
    label = 'Menge',
    format = (v) => v.toLocaleString('de-DE'),
    disabled = false,
    onchange,
    class: className = '',
  } = $props();

  const atMin = $derived(value - step < min);
  const atMax = $derived(value + step > max);
  const uid = $props.id();
  const limitText = $derived(
    disabled ? '' : atMin ? `Weniger geht nicht: mindestens ${format(min)}` : atMax ? `Mehr geht nicht: höchstens ${format(max)}` : '',
  );
  const text = $derived(`${format(value)}${unit ? ` ${unit}` : ''}`);

  /** @param {number} next */
  function set(next) {
    const clamped = Math.min(max, Math.max(min, Math.round(next / step) * step));
    if (clamped === value) return;
    value = clamped;
    onchange?.(clamped);
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    const moves = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step, PageUp: 10 * step, PageDown: -10 * step };
    if (event.key in moves) {
      event.preventDefault();
      set(value + moves[event.key]);
    } else if (event.key === 'Home' && Number.isFinite(min)) {
      event.preventDefault();
      set(min);
    } else if (event.key === 'End' && Number.isFinite(max)) {
      event.preventDefault();
      set(max);
    }
  }
</script>

<div data-el="kiste/quantity-stepper" class={['inline-grid justify-items-start gap-1', className]}>
<div class={[STEPPER, disabled && 'pointer-events-none opacity-45']}>
  <button
    type="button"
    class={STEPPER_BUTTON}
    disabled={disabled || atMin}
    aria-label={atMin ? `Weniger geht nicht: mindestens ${format(min)}` : `${format(step)} weniger`}
    title={atMin ? `Weniger geht nicht: mindestens ${format(min)}` : undefined}
    onclick={() => set(value - step)}
  >
    <Icon name="minus" />
  </button>
  <span
    role="spinbutton"
    tabindex={disabled ? -1 : 0}
    aria-label={label}
    aria-valuenow={value}
    aria-valuemin={Number.isFinite(min) ? min : undefined}
    aria-valuemax={Number.isFinite(max) ? max : undefined}
    aria-valuetext={text}
    aria-describedby={limitText ? `grund-${uid}` : undefined}
    aria-disabled={disabled || undefined}
    class={[STEPPER_VALUE, 'ki-fokus self-stretch grid place-items-center']}
    {onkeydown}
  >
    {text}
  </span>
  <button
    type="button"
    class={STEPPER_BUTTON}
    disabled={disabled || atMax}
    aria-label={atMax ? `Mehr geht nicht: höchstens ${format(max)}` : `${format(step)} mehr`}
    title={atMax ? `Mehr geht nicht: höchstens ${format(max)}` : undefined}
    onclick={() => set(value + step)}
  >
    <Icon name="plus" />
  </button>
</div>
{#if limitText}<DisabledReason id="grund-{uid}" text={limitText} />{/if}
</div>
