<script>
  // atelier/number-field - Zahlfeld mit Einheit und Werteziehen (A4 .be-wert, .be-zieh): 20 px, --at-feld, Zahl
  // rechtsbündig in Chakra Petch 12 px, Einheit 11 px leise. Bedienung: an der Beschriftung waagrecht ziehen
  // (Spanne/300 je Pixel, Umschalt zehnfach, Wahltaste ein Zehntel), Doppelklick auf die Beschriftung setzt die Vorgabe;
  // im Feld Pfeil hoch und runter ±Schritt, mit Umschalt ±10 Schritte, Bild hoch und runter ein Zehntel der Spanne,
  // Pos1 und Ende die Grenzen, Mausrad bei gewähltem Feld, Enter übernimmt, Esc verwirft.
  // Werte außerhalb der Grenzen setzt es beim Übernehmen auf die Grenze; ungültige Eingabe stellt den alten Wert her
  // und nennt den Grund ("Nur Zahlen von 0 bis 100") 6 s lang als Kurzinfo unter dem Feld (und über onmessage).
  // Mit Schreibmarke Fläche --at-flaeche-2, nie ein farbiger Rand (Abweichung A4). error tönt den Grund (G7).
  // Gesperrt: nur lesbar, kein Ziehen, Grund als Kurzinfo. width wählt die Breite je Ort (b46 bis b70, voll).
  // contents legt Beschriftung und Feld als zwei Zellen in ein umgebendes Raster (Reglerzeile).
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { BARE_INPUT, TIP_ANCHOR } from '../helpers/classes.js';
  import { clampStep, formatZahl, parseZahl, spanneVon, zieheWert } from './zahl.js';
  import { VALUE_FIELD, VALUE_FIELD_ERROR, VALUE_INPUT, VALUE_UNIT, DRAG_LABEL, VALUE_WIDTHS } from './classes.js';

  /**
   * @type {{
   *   value?: number, label: string, showLabel?: boolean, unit?: string,
   *   min?: number, max?: number, step?: number, vorgabe?: number,
   *   width?: 'b46' | 'b48' | 'b50' | 'b52' | 'b54' | 'b62' | 'b70' | 'voll', contents?: boolean,
   *   error?: string, disabled?: boolean, reason?: string,
   *   onchange?: (value: number) => void, onmessage?: (text: string) => void, class?: string
   * }}
   */
  let {
    value = $bindable(0),
    label,
    showLabel = true,
    unit,
    min = -Infinity,
    max = Infinity,
    step = 1,
    vorgabe,
    width = 'b70',
    contents = false,
    error,
    disabled = false,
    reason,
    onchange,
    onmessage,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const range = $derived({ min, max, step });
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  const bounded = $derived(Number.isFinite(min) && Number.isFinite(max));

  let text = $state('');
  let editing = $state(false);
  let message = $state('');
  let atFocus = 0;
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer;

  // Anzeige folgt dem Wert, solange nicht getippt wird
  $effect(() => {
    if (!editing) text = formatZahl(value, range);
  });

  /** @param {number} next */
  function setValue(next) {
    const v = clampStep(next, range);
    if (v === value) return;
    value = v;
    onchange?.(v);
  }

  /** @param {string} note */
  function tell(note) {
    message = note;
    onmessage?.(note);
    clearTimeout(timer);
    timer = setTimeout(() => (message = ''), 6000);
  }

  const grenzen = () => (bounded ? `Nur Zahlen von ${formatZahl(min, range)} bis ${formatZahl(max, range)}` : 'Nur Zahlen');

  function commit() {
    editing = false;
    const parsed = parseZahl(text);
    if (parsed === null) {
      tell(grenzen());
      text = formatZahl(value, range);
      return;
    }
    if (parsed < min || parsed > max) tell(`${grenzen()}; auf die Grenze gesetzt`);
    setValue(parsed);
    text = formatZahl(value, range);
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (lock.on) return;
    const span = spanneVon(min, max);
    const moves = {
      ArrowUp: step * (event.shiftKey ? 10 : 1),
      ArrowDown: -step * (event.shiftKey ? 10 : 1),
      PageUp: span / 10,
      PageDown: -span / 10,
    };
    if (event.key in moves) {
      event.preventDefault();
      editing = false;
      setValue((parseZahl(text) ?? value) + moves[/** @type {keyof typeof moves} */ (event.key)]);
    } else if ((event.key === 'Home' || event.key === 'End') && bounded) {
      event.preventDefault();
      editing = false;
      setValue(event.key === 'Home' ? min : max);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      commit();
    } else if (event.key === 'Escape') {
      editing = false;
      setValue(atFocus);
      text = formatZahl(value, range);
    }
  }

  /** Mausrad bei gewähltem Feld: ±Schritt; braucht einen nicht passiven Empfänger */
  function wheel(/** @type {HTMLInputElement} */ node) {
    const handler = (/** @type {WheelEvent} */ event) => {
      if (document.activeElement !== node || lock.on) return;
      event.preventDefault();
      editing = false;
      setValue(value + (event.deltaY < 0 ? step : -step));
    };
    node.addEventListener('wheel', handler, { passive: false });
    return { destroy: () => node.removeEventListener('wheel', handler) };
  }
</script>

<span data-el="atelier/number-field" class={[contents ? 'contents' : 'inline-flex min-w-0 items-center gap-at-l4', className]}>
  {#if showLabel}
    <span
      class={[DRAG_LABEL, lock.on && 'cursor-default hover:text-at-text-2']}
      title={vorgabe !== undefined ? `${label}: ziehen ändert, Doppelklick setzt zurück` : `${label}: ziehen ändert`}
      use:zieheWert={{ get: () => value, set: setValue, min, max, step, vorgabe, disabled: lock.on }}
      aria-hidden="true">{label}</span
    >
  {/if}
  <!-- Feld und Kurzinfo in einer Hülle: die Deckkraft der Sperre trifft nur das Feld -->
  <span class={[TIP_ANCHOR, 'inline-flex min-w-0', width === 'voll' && 'w-full']}>
  <span class={[VALUE_FIELD, VALUE_WIDTHS[width], (error || message) && VALUE_FIELD_ERROR, lock.on && 'opacity-45']}>
    <input
      class={[BARE_INPUT, VALUE_INPUT]}
      role="spinbutton"
      inputmode="decimal"
      autocomplete="off"
      spellcheck="false"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={Number.isFinite(min) ? min : undefined}
      aria-valuemax={Number.isFinite(max) ? max : undefined}
      aria-valuetext={unit ? `${formatZahl(value, range)} ${unit}` : undefined}
      aria-invalid={error || message ? 'true' : undefined}
      aria-describedby={message || error ? `meldung-${uid}` : lock.attrs['aria-describedby']}
      aria-disabled={lock.attrs['aria-disabled']}
      readonly={lock.on}
      value={text}
      onfocus={() => (atFocus = value)}
      oninput={(e) => {
        editing = true;
        message = '';
        text = e.currentTarget.value;
      }}
      onblur={() => editing && commit()}
      {onkeydown}
      use:wheel
    />
    {#if unit}<span class={VALUE_UNIT} aria-hidden="true">{unit}</span>{/if}
  </span>
    {#if message || error}
      <Reason id={`meldung-${uid}`} text={message || error || ''} shown />
    {:else if lock.reason}
      <Reason id={lock.id} text={lock.reason} />
    {/if}
  </span>
</span>
