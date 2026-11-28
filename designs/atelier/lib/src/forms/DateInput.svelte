<script>
  // atelier/date-input - Datumsfeld (G7): Rahmen wie das Feld mit drei Zahlfeldern TT.MM.JJJJ in Chakra Petch, Punkt
  // dazwischen leise, dahinter fa-calendar (18 x 18), das den Monatskalender als Aufklappfeld öffnet. Tippen springt
  // nach zwei Ziffern weiter, Pfeil hoch und runter zählen den Teil, Rücktaste im leeren Teil springt zurück. Den Tag
  // muss es geben: "Den 31.02.2026 gibt es nicht" steht als Meldung darunter, das Feld tönt den Grund. Grenzen min
  // und max sperren Tage im Kalender und melden Werte außerhalb. Der Wert ist ISO ("2026-11-28"), angezeigt deutsch.
  import IconButton from '../actions/IconButton.svelte';
  import Reason from '../helpers/Reason.svelte';
  import FieldMessage from './FieldMessage.svelte';
  import Calendar from './Calendar.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { onPointerOutside } from '../helpers/focus.js';
  import { keepInViewport, topLayer } from '../helpers/viewport.js';
  import { BARE_INPUT } from '../helpers/classes.js';
  import { teile, isoVon, gueltig, deutsch, imBereich } from './datum.js';
  import { FRAME_BASE, FRAME_SIZES, FRAME_ERROR, FIELD_DISABLED, FIELD_ANCHOR, LIST_POPUP } from './classes.js';

  /**
   * @type {{
   *   value?: string, label: string, min?: string, max?: string, size?: 'sm' | 'md', id?: string, describedby?: string,
   *   error?: string, disabled?: boolean, reason?: string, onchange?: (iso: string) => void, class?: string
   * }}
   */
  let { value = $bindable(''), label, min, max, size = 'md', id, describedby, error, disabled = false, reason, onchange, class: className = '' } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  const noteId = `datum-meldung-${uid}`;

  let tt = $state('');
  let mm = $state('');
  let jj = $state('');
  let open = $state(false);
  let message = $state('');
  /** @type {HTMLInputElement[]} */
  const parts = $state([]);
  /** @type {HTMLSpanElement | undefined} */
  let frame = $state();
  /** @type {HTMLDivElement | undefined} */
  let popup = $state();

  // Anzeige folgt dem Wert
  $effect(() => {
    const p = teile(value);
    if (p) {
      tt = String(p.t).padStart(2, '0');
      mm = String(p.m).padStart(2, '0');
      jj = String(p.j);
    }
  });

  const shownError = $derived(error || message);
  const described = $derived([describedby, shownError ? noteId : undefined, lock.attrs['aria-describedby']].filter(Boolean).join(' ') || undefined);

  function commit() {
    if (!tt && !mm && !jj) {
      message = '';
      if (value) {
        value = '';
        onchange?.('');
      }
      return;
    }
    const [t, m, j] = [+tt, +mm, +jj];
    if (!tt || !mm || jj.length !== 4) {
      message = 'Datum ganz eingeben: Tag, Monat und vierstelliges Jahr';
      return;
    }
    if (!gueltig(j, m, t)) {
      message = `Den ${tt.padStart(2, '0')}.${mm.padStart(2, '0')}.${jj} gibt es nicht`;
      return;
    }
    const iso = isoVon(j, m, t);
    if (!imBereich(iso, min, max)) {
      message = min && max ? `Nur vom ${deutsch(min)} bis ${deutsch(max)}` : min ? `Frühestens am ${deutsch(min)}` : `Spätestens am ${deutsch(max)}`;
      return;
    }
    message = '';
    if (iso !== value) {
      value = iso;
      onchange?.(iso);
    }
  }

  const limits = [31, 12, 9999];
  const setters = [(/** @type {string} */ v) => (tt = v), (/** @type {string} */ v) => (mm = v), (/** @type {string} */ v) => (jj = v)];
  const getters = [() => tt, () => mm, () => jj];

  /** @param {number} i @param {Event & { currentTarget: HTMLInputElement }} event */
  function input(i, event) {
    const digits = event.currentTarget.value.replace(/\D/g, '').slice(0, i === 2 ? 4 : 2);
    setters[i](digits);
    event.currentTarget.value = digits;
    if (digits.length === (i === 2 ? 4 : 2) && i < 2) parts[i + 1]?.focus();
    if (i === 2 && digits.length === 4) commit();
  }

  /** @param {number} i @param {KeyboardEvent & { currentTarget: HTMLInputElement }} event */
  function keydown(i, event) {
    if (lock.on) return;
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      const now = +getters[i]() || (i === 2 ? new Date().getFullYear() : 0);
      const next = Math.min(limits[i], Math.max(1, now + (event.key === 'ArrowUp' ? 1 : -1)));
      setters[i](i === 2 ? String(next) : String(next).padStart(2, '0'));
      commit();
    } else if (event.key === 'Backspace' && !event.currentTarget.value && i > 0) {
      event.preventDefault();
      parts[i - 1]?.focus();
    } else if ((event.key === '.' || event.key === ',') && i < 2) {
      event.preventDefault();
      parts[i + 1]?.focus();
    } else if (event.key === 'Enter') {
      commit();
    } else if (event.key === 'ArrowDown' && event.altKey) {
      open = true;
    }
  }

  /** @param {FocusEvent} event */
  function focusout(event) {
    if (!frame?.contains(/** @type {Node | null} */ (event.relatedTarget))) commit();
  }

  $effect(() => {
    if (!open) return;
    const stop = onPointerOutside(() => [frame, popup], () => (open = false));
    const esc = (/** @type {KeyboardEvent} */ e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        open = false;
        parts[0]?.focus();
      }
    };
    document.addEventListener('keydown', esc, true);
    return () => {
      stop();
      document.removeEventListener('keydown', esc, true);
    };
  });

  const segment = 'h-full text-center font-at-zahl text-at-zahl tabular-nums text-at-text placeholder:text-at-text-3';
</script>

<span class={[FIELD_ANCHOR, 'flex-col items-start gap-at-l2']}>
  <span
    bind:this={frame}
    data-el="atelier/date-input"
    role="group"
    aria-label={label}
    aria-describedby={described}
    onfocusout={focusout}
    class={[FRAME_BASE, FRAME_SIZES[size], 'gap-at-l1 pr-at-l2 pl-at-l4', shownError && FRAME_ERROR, lock.on && FIELD_DISABLED, className]}
  >
    {#each ['TT', 'MM', 'JJJJ'] as mark, i (mark)}
      {#if i > 0}<span class="text-at-text-3" aria-hidden="true">.</span>{/if}
      <input
        bind:this={parts[i]}
        id={i === 0 ? id : undefined}
        value={getters[i]()}
        placeholder={mark}
        inputmode="numeric"
        autocomplete="off"
        aria-label={['Tag', 'Monat', 'Jahr'][i]}
        aria-invalid={shownError ? 'true' : undefined}
        aria-disabled={lock.attrs['aria-disabled']}
        readonly={lock.on}
        oninput={(e) => input(i, e)}
        onkeydown={(e) => keydown(i, e)}
        class={[BARE_INPUT, segment, i === 2 ? 'w-[calc(2.375rem*var(--at-faktor))]' : 'w-[calc(1.25rem*var(--at-faktor))]']}
      />
    {/each}
    <IconButton
      size="xs"
      label="Kalender öffnen"
      icon="calendar"
      pressed={open}
      disabled={lock.on}
      class="ml-at-l4"
      onclick={() => (open = !open)}
    />
  </span>
  {#if shownError}<FieldMessage id={noteId} text={shownError} />{/if}
  {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
</span>

{#if open}
  <div bind:this={popup} use:topLayer use:keepInViewport={{ open, axis: 'both', anchor: frame }} class={[LIST_POPUP, 'py-0']}>
    <Calendar
      value={value || undefined}
      {min}
      {max}
      autofocus
      label={`${label}: Kalender`}
      onselect={(iso) => {
        value = iso;
        message = '';
        onchange?.(iso);
        open = false;
        parts[0]?.focus();
      }}
    />
  </div>
{/if}
