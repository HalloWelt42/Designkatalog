<script>
  // mirage/otp-input - Einmalcode: einzelne Kästchen 48 px in der Machart des Eingabefelds, Ziffern groß und
  // mittig. Tippen rückt weiter, Rücktaste zurück, Pfeile wandern, Einfügen verteilt den ganzen Code.
  // Fehler rot, Erfolg smaragd, gesperrt gedämpft.
  import { CONTROL_BASE, CONTROL_SHAPE } from './classes.js';

  /**
   * @type {{
   *   value?: string, length?: number, label?: string, invalid?: boolean, valid?: boolean, disabled?: boolean,
   *   describedby?: string, oncomplete?: (code: string) => void, class?: string
   * }}
   */
  let {
    value = $bindable(''),
    length = 6,
    label = 'Einmalcode',
    invalid = false,
    valid = false,
    disabled = false,
    describedby,
    oncomplete,
    class: className = '',
  } = $props();

  /** @type {HTMLInputElement[]} */
  const boxes = [];
  const digits = $derived(Array.from({ length }, (_, i) => value[i] ?? ''));

  /** @param {string[]} next */
  function commit(next) {
    value = next.join('').slice(0, length);
    if (value.length === length && !next.includes('')) oncomplete?.(value);
  }

  /** @param {number} i */
  const focusBox = (i) => boxes[Math.max(0, Math.min(length - 1, i))]?.focus();

  /** @param {Event & { currentTarget: HTMLInputElement }} event @param {number} i */
  function oninput(event, i) {
    const typed = event.currentTarget.value.replace(/\D/g, '');
    const next = [...digits];
    if (!typed) {
      next[i] = '';
      commit(next);
      return;
    }
    // mehrere Ziffern auf einmal (Autofill) ab dieser Stelle verteilen
    typed.split('').forEach((d, k) => {
      if (i + k < length) next[i + k] = d;
    });
    event.currentTarget.value = next[i];
    commit(next);
    focusBox(i + typed.length);
  }

  /** @param {KeyboardEvent & { currentTarget: HTMLInputElement }} event @param {number} i */
  function onkeydown(event, i) {
    if (event.key === 'Backspace' && !digits[i] && i > 0) {
      event.preventDefault();
      const next = [...digits];
      next[i - 1] = '';
      commit(next);
      focusBox(i - 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusBox(i - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusBox(i + 1);
    }
  }

  /** @param {ClipboardEvent} event @param {number} i */
  function onpaste(event, i) {
    const text = event.clipboardData?.getData('text').replace(/\D/g, '') ?? '';
    if (!text) return;
    event.preventDefault();
    const next = [...digits];
    text.split('').forEach((d, k) => {
      if (i + k < length) next[i + k] = d;
    });
    commit(next);
    focusBox(i + text.length);
  }
</script>

<div data-el="mirage/otp-input" role="group" aria-label={label} aria-describedby={describedby} class={['flex flex-wrap gap-2', className]}>
  {#each digits as digit, i (i)}
    <input
      bind:this={boxes[i]}
      value={digit}
      type="text"
      inputmode="numeric"
      pattern="[0-9]*"
      maxlength={length}
      autocomplete={i === 0 ? 'one-time-code' : 'off'}
      aria-label="Ziffer {i + 1} von {length}"
      aria-invalid={invalid ? 'true' : undefined}
      data-valid={valid && !invalid ? '' : undefined}
      {disabled}
      oninput={(e) => oninput(e, i)}
      onkeydown={(e) => onkeydown(e, i)}
      onpaste={(e) => onpaste(e, i)}
      onfocus={(e) => e.currentTarget.select()}
      class={[CONTROL_BASE, CONTROL_SHAPE, 'block size-12 shrink-0 p-0 text-center text-lg font-semibold tabular-nums']}
    />
  {/each}
</div>
