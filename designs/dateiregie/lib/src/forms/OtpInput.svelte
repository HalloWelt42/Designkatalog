<script>
  // dateiregie/otp-input - Einmalcode (Abschnitt 4 otp-input): sechs feste Quadrate je 44 x 44 px (--dr-h3) im Raster
  // repeat(6, var(--dr-h3)), Lücke 8 px, Ziffer in Chakra Petch 20 px mittig. Feste Maße (Lehre 1): nie volle Breite.
  // Tippen springt weiter, Rücktaste im leeren Feld zurück, Pfeile wandern, Einfügen verteilt den ganzen Code.
  // Fokus über den Grund, Fehler legt den weichen Gefahrgrund in alle Quadrate (Rand neutral), gesperrt wie das Feld. oncomplete meldet den Code.
  import { FOCUS_FIELD } from '../helpers/classes.js';

  /**
   * @type {{
   *   value?: string, length?: number, label?: string, invalid?: boolean, disabled?: boolean,
   *   describedby?: string, oncomplete?: (code: string) => void, class?: string
   * }}
   */
  let { value = $bindable(''), length = 6, label = 'Einmalcode', invalid = false, disabled = false, describedby, oncomplete, class: className = '' } = $props();

  /** @type {HTMLInputElement[]} */
  const cells = [];
  const digits = $derived(Array.from({ length }, (_, i) => value[i] ?? ''));

  const CELL = `size-dr-h3 rounded-dr-r2 border border-dr-rand-feld bg-dr-feld p-0 text-center dr-zahl text-dr-titel font-semibold text-dr-text caret-dr-akzent ${FOCUS_FIELD} aria-invalid:bg-dr-gefahr-weich aria-invalid:focus:bg-dr-gefahr-weich disabled:cursor-default disabled:border-dr-rand disabled:bg-dr-feld-aus disabled:text-dr-text-3`;

  /** @param {string[]} list */
  function set(list) {
    value = list.join('').slice(0, length);
    if (value.length === length && !list.includes('')) oncomplete?.(value);
  }

  /** @param {number} i */
  const focusAt = (i) => cells[Math.max(0, Math.min(length - 1, i))]?.select();

  /** @param {Event} event @param {number} i */
  function oninput(event, i) {
    const input = /** @type {HTMLInputElement} */ (event.target);
    const typed = input.value.replace(/\D/g, '');
    const list = [...digits];
    if (!typed) {
      list[i] = '';
      input.value = '';
      set(list);
      return;
    }
    // mehrere Ziffern (Einfügen, Vorschlag des Telefons) verteilen sich ab hier
    [...typed].forEach((d, k) => {
      if (i + k < length) list[i + k] = d;
    });
    input.value = list[i];
    set(list);
    focusAt(i + typed.length);
  }

  /** @param {KeyboardEvent} event @param {number} i */
  function onkeydown(event, i) {
    if (event.key === 'Backspace' && !digits[i] && i > 0) {
      event.preventDefault();
      const list = [...digits];
      list[i - 1] = '';
      set(list);
      focusAt(i - 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusAt(i - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusAt(i + 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusAt(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusAt(length - 1);
    }
  }
</script>

<div
  data-el="dateiregie/otp-input"
  role="group"
  aria-label={label}
  class={['grid w-max grid-cols-[repeat(6,var(--dr-h3))] gap-2', className]}
  style:grid-template-columns="repeat({length}, var(--dr-h3))"
>
  {#each digits as digit, i (i)}
    <input
      bind:this={cells[i]}
      value={digit}
      inputmode="numeric"
      autocomplete={i === 0 ? 'one-time-code' : 'off'}
      maxlength={i === 0 ? length : 1}
      aria-label="{label}, Ziffer {i + 1} von {length}"
      aria-invalid={invalid ? 'true' : undefined}
      aria-describedby={describedby}
      {disabled}
      oninput={(e) => oninput(e, i)}
      onkeydown={(e) => onkeydown(e, i)}
      onfocus={(e) => /** @type {HTMLInputElement} */ (e.currentTarget).select()}
      class={CELL}
    />
  {/each}
</div>
