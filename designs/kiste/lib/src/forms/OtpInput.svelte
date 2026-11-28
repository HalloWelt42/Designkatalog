<script>
  // kiste/otp-input - Einmalcode (h03, r02: zweiter Schritt der Anmeldung) als feste Quadrate je Ziffer: 48 am
  // Telefon, 44 am Rechner, Mono Titel 2, mittig. Die Quadrate haben feste Maße und nehmen nie die volle Breite.
  // Tippen springt weiter, Löschen zurück, Pfeile wandern, Einfügen verteilt den ganzen Code; oncomplete meldet den
  // vollen Code. Fokus als Messing getönter Feldgrund, Fehler Ochsenblut getönt (nie Ring). group teilt die Reihe
  // nach so vielen Stellen mit einer Lücke (Lesbarkeit "123 456").
  import { getField } from './context.js';
  import { FIELD_BASE, FIELD_MONO, fieldSurface } from './classes.js';

  /**
   * @type {{ value?: string, length?: number, group?: number, label?: string, invalid?: boolean, disabled?: boolean,
   *   oncomplete?: (code: string) => void, class?: string }}
   */
  let { value = $bindable(''), length = 6, group = 3, label = 'Einmalcode', invalid, disabled, oncomplete, class: className = '' } = $props();

  const field = getField();
  const isInvalid = $derived(invalid ?? field?.invalid ?? false);
  const isDisabled = $derived(disabled ?? field?.disabled ?? false);
  /** @type {HTMLInputElement[]} */
  const boxes = [];
  const digits = $derived(Array.from({ length }, (_, i) => value[i] ?? ''));

  /** @param {string[]} next */
  function set(next) {
    value = next.join('').slice(0, length);
    if (value.length === length && !value.includes(' ')) oncomplete?.(value);
  }

  /** @param {number} i @param {Event} event */
  function oninput(i, event) {
    const el = /** @type {HTMLInputElement} */ (event.currentTarget);
    const typed = el.value.replace(/\D/g, '');
    const next = [...digits];
    if (!typed) {
      next[i] = '';
      el.value = '';
      set(next);
      return;
    }
    [...typed].forEach((c, k) => i + k < length && (next[i + k] = c));
    el.value = next[i];
    set(next);
    boxes[Math.min(length - 1, i + typed.length)]?.focus();
  }

  /** @param {number} i @param {KeyboardEvent} event */
  function onkeydown(i, event) {
    if (event.key === 'Backspace' && !digits[i] && i > 0) {
      event.preventDefault();
      const next = [...digits];
      next[i - 1] = '';
      set(next);
      boxes[i - 1]?.focus();
    } else if (event.key === 'ArrowLeft' && i > 0) {
      event.preventDefault();
      boxes[i - 1]?.focus();
    } else if (event.key === 'ArrowRight' && i < length - 1) {
      event.preventDefault();
      boxes[i + 1]?.focus();
    }
  }

  /** @param {ClipboardEvent} event */
  function onpaste(event) {
    const text = (event.clipboardData?.getData('text') ?? '').replace(/\D/g, '').slice(0, length);
    if (!text) return;
    event.preventDefault();
    set([...text.padEnd(length, ' ')].map((c) => c.trim()));
    boxes[Math.min(length - 1, text.length)]?.focus();
  }
</script>

<div data-el="kiste/otp-input" role="group" aria-label={label} aria-describedby={field?.describedby} class={['flex flex-nowrap items-center gap-2', className]}>
  {#each digits as digit, i (i)}
    {#if group && i > 0 && i % group === 0}<span class="w-1 shrink-0" aria-hidden="true"></span>{/if}
    <input
      bind:this={boxes[i]}
      value={digit}
      id={i === 0 ? field?.id : undefined}
      type="text"
      inputmode="numeric"
      autocomplete={i === 0 ? 'one-time-code' : 'off'}
      maxlength={length}
      aria-label="{label}, Stelle {i + 1} von {length}"
      aria-invalid={isInvalid || undefined}
      disabled={isDisabled}
      class={[FIELD_BASE, FIELD_MONO, fieldSurface({ invalid: isInvalid }), 'size-ki-code-feld shrink-0 p-0 text-center text-ki-titel-2 font-semibold ki-zahl']}
      oninput={(e) => oninput(i, e)}
      onkeydown={(e) => onkeydown(i, e)}
      {onpaste}
      onfocus={(e) => e.currentTarget.select()}
    />
  {/each}
</div>
