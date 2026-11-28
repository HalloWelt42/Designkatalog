<script>
  // strukturblick/otp-input - Einmalcode (Abschnitt 4 otp-input): Kästchen nebeneinander mit festen Maßen
  // (Knopfhöhe + 10 px im Quadrat, Lücke 8 px), eingelassen, Ziffer in Mono Titelgröße mittig. Das Kästchen mit Fokus
  // trägt den Akzentrahmen außen (1.18), Fehler eine rote Innenlinie an allen. Die Reihe ist nie breiter als ihr Inhalt.
  // Tippen springt weiter, Rücktaste zurück, Pfeile wandern, Einfügen verteilt den ganzen Code. Ist der Code
  // vollständig, meldet oncomplete ihn einmal.
  import { OTP_ROW, OTP_CELL, FIELD_STATES, FIELD_DISABLED } from './classes.js';

  /**
   * @type {{
   *   value?: string, length?: number, label?: string, oncomplete?: (code: string) => void, invalid?: boolean,
   *   disabled?: boolean, describedby?: string, name?: string, class?: string
   * }}
   */
  let {
    value = $bindable(''),
    length = 6,
    label = 'Einmalcode',
    oncomplete,
    invalid = false,
    disabled = false,
    describedby,
    name,
    class: className = '',
  } = $props();

  /** @type {HTMLInputElement[]} */
  const cells = [];
  const digits = $derived(Array.from({ length }, (_, i) => value[i] ?? ''));

  /** @param {string} next */
  function update(next) {
    const clean = next.replace(/\D/g, '').slice(0, length);
    const before = value;
    value = clean;
    if (clean.length === length && before !== clean) oncomplete?.(clean);
  }

  /** @param {number} i */
  const focusCell = (i) => cells[Math.max(0, Math.min(length - 1, i))]?.focus();

  /** @param {number} i @param {Event & { currentTarget: HTMLInputElement }} event */
  function oninput(i, event) {
    const typed = event.currentTarget.value.replace(/\D/g, '');
    if (!typed) {
      event.currentTarget.value = digits[i];
      return;
    }
    const chars = digits.slice();
    typed.split('').forEach((c, k) => {
      if (i + k < length) chars[i + k] = c;
    });
    update(chars.join(''));
    event.currentTarget.value = digits[i];
    focusCell(i + typed.length);
  }

  /** @param {number} i @param {KeyboardEvent} event */
  function onkeydown(i, event) {
    if (event.key === 'Backspace') {
      event.preventDefault();
      const chars = digits.slice();
      if (chars[i]) chars[i] = '';
      else if (i > 0) {
        chars[i - 1] = '';
        focusCell(i - 1);
      }
      update(chars.join(''));
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusCell(i - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusCell(i + 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusCell(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusCell(length - 1);
    }
  }

  /** @param {ClipboardEvent} event */
  function onpaste(event) {
    event.preventDefault();
    update(event.clipboardData?.getData('text') ?? '');
    focusCell(value.length);
  }
</script>

<div
  data-el="strukturblick/otp-input"
  role="group"
  aria-label={label}
  aria-describedby={describedby}
  class={[OTP_ROW, disabled && FIELD_DISABLED, className]}
>
  {#each digits as digit, i (i)}
    <input
      bind:this={cells[i]}
      value={digit}
      type="text"
      inputmode="numeric"
      autocomplete={i === 0 ? 'one-time-code' : 'off'}
      maxlength={length}
      aria-label="{label}, Stelle {i + 1} von {length}"
      aria-invalid={invalid ? 'true' : undefined}
      {disabled}
      oninput={(e) => oninput(i, e)}
      onkeydown={(e) => onkeydown(i, e)}
      onfocus={(e) => e.currentTarget.select()}
      {onpaste}
      class={[OTP_CELL, FIELD_STATES[invalid ? 'error' : 'idle']]}
    />
  {/each}
  {#if name}<input type="hidden" {name} {value} />{/if}
</div>
