<script>
  // kiste/date-input - Datumsfeld (B23, C5, r44): tippen oder aus dem Kalender wählen, nie das Feld des Browsers.
  // Rechner und Tablet: Feld 168 breit mit Kalenderknopf am Ende; der Kalender liegt als schwebende Karte (Schatten
  // Karte) in der obersten Ebene am Feld. Telefon: sieht aus wie eine Auswahl mit Kalendersymbol und öffnet das
  // Datums-Blatt (Dialog in der Blattfassung aus overlays: Tippen oder Kalender, Schnellwahl, Ziffernblock, Fuß "Kein Datum" und "Übernehmen").
  // presentation auto entscheidet nach der Oberfläche. Getippt wird nachsichtig ("101026", "10.2026" Monatsende);
  // darunter steht die Deutung in Worten oder der Fehler (explain), oder Aufrufer binden meaning und error ans Feld.
  // quick zeigt die Haltbarkeits-Schnellwahl auch unter dem Feld. value ist ein Date oder null.
  import { untrack } from 'svelte';
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import ButtonGroup from '../actions/ButtonGroup.svelte';
  import Calendar from './Calendar.svelte';
  import DatePanel from './DatePanel.svelte';
  import QuickDates from './QuickDates.svelte';
  import FieldMessage from './FieldMessage.svelte';
  import Dialog from '../overlays/Dialog.svelte';
  import { getField } from './context.js';
  import { keepInViewport, topLayer } from '../helpers/viewport.js';
  import { onPointerOutside } from '../helpers/focus.js';
  import { parseDate, describeDate, formatDate, QUICK_SPANS } from './datum.js';
  import { FIELD_BASE, FIELD_SIZE, FIELD_INSET, FIELD_PAD, FIELD_BLOCK, fieldSurface, PICKER, PICKER_SURFACE, PICKER_ICON } from './classes.js';

  /**
   * @type {{
   *   value?: Date | null, today?: Date, min?: Date, max?: Date, label?: string, placeholder?: string,
   *   presentation?: 'auto' | 'field' | 'sheet', quick?: boolean, spans?: { label: string, amount: number, unit: string }[],
   *   explain?: boolean, meaning?: string, error?: string, invalid?: boolean, disabled?: boolean, open?: boolean,
   *   inline?: boolean, onchange?: (value: Date | null) => void, id?: string, class?: string
   * }}
   */
  let {
    value = $bindable(null),
    today = new Date(),
    min,
    max,
    label = 'Datum',
    placeholder = 'Datum wählen',
    presentation = 'auto',
    quick = false,
    spans = QUICK_SPANS,
    explain = true,
    meaning = $bindable(''),
    error = $bindable(''),
    invalid,
    disabled,
    open = $bindable(false),
    inline = false,
    onchange,
    id,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const field = getField();
  const inputId = $derived(id ?? field?.id ?? `datum-${uid}`);
  const messageId = `deutung-${uid}`;
  const isDisabled = $derived(disabled ?? field?.disabled ?? false);

  /** @type {HTMLElement | undefined} */
  let root = $state();
  /** @type {HTMLButtonElement | undefined} */
  let calendarButton = $state();
  /** @type {HTMLElement | undefined} */
  let popup = $state();
  let surface = $state(/** @type {'field' | 'sheet'} */ ('field'));
  let text = $state(value ? formatDate(value) : '');
  /** @type {Date | null} */
  let draft = $state(untrack(() => value));

  $effect(() => {
    if (presentation !== 'auto') {
      surface = presentation;
      return;
    }
    const s = root?.closest('[data-oberflaeche]')?.getAttribute('data-oberflaeche');
    surface = s === 'handy' ? 'sheet' : s === 'rechner' || s === 'tablet' ? 'field' : window.matchMedia('(max-width: 599px)').matches ? 'sheet' : 'field';
  });

  const parsed = $derived(parseDate(text));
  const isInvalid = $derived(invalid ?? (field?.invalid || !!parsed.error));

  $effect(() => {
    meaning = parsed.date ? describeDate(parsed.date, today) : '';
    error = parsed.error ?? '';
  });

  /** @param {Date | null} date */
  function commit(date) {
    value = date;
    text = date ? formatDate(date) : '';
    onchange?.(date);
  }

  function commitText() {
    if (parsed.error) return;
    if (parsed.date) commit(parsed.date);
    else if (!text.trim()) commit(null);
  }

  function openCalendar() {
    if (isDisabled) return;
    draft = value;
    open = true;
  }

  function close(refocus = true) {
    open = false;
    if (refocus) (surface === 'sheet' ? root?.querySelector('button') : calendarButton)?.focus({ preventScroll: true });
  }

  $effect(() => {
    if (!open || inline || surface !== 'field') return;
    return onPointerOutside(() => [calendarButton, popup], () => close(false));
  });

  const noop = () => ({});
  const layer = $derived(inline ? noop : topLayer);
  const place = $derived(inline ? noop : keepInViewport);
  const describedby = $derived([field?.describedby, explain && (parsed.date || parsed.error) && messageId].filter(Boolean).join(' ') || undefined);
</script>

{#snippet sheetFooter()}
  <ButtonGroup layout="split">
    <Button onclick={() => (commit(null), close())}>Kein Datum</Button>
    <Button variant="primary" onclick={() => (commit(draft), close())}>Übernehmen</Button>
  </ButtonGroup>
{/snippet}

<div bind:this={root} data-el="kiste/date-input" class={['grid min-w-0 gap-1', className]}>
  {#if surface === 'sheet'}
    <button
      type="button"
      id={inputId}
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-labelledby={field ? `${field.labelId} wert-${uid}` : undefined}
      aria-label={field ? undefined : `${label}: ${value ? formatDate(value) : placeholder}`}
      aria-describedby={describedby}
      disabled={isDisabled}
      class={[PICKER, FIELD_BLOCK, PICKER_SURFACE[open ? 'open' : isInvalid ? 'invalid' : 'field']]}
      onclick={openCalendar}
    >
      <span id="wert-{uid}" class={['min-w-0 truncate ki-zahl', !value && 'text-ki-tinte-leise']}>{value ? formatDate(value) : placeholder}</span>
      <Icon name="calendar-days" class={PICKER_ICON} />
    </button>
  {:else}
    <div class="relative grid w-ki-datumsfeld max-w-full">
      <input
        type="text"
        inputmode="numeric"
        autocomplete="off"
        id={inputId}
        bind:value={text}
        aria-label={field ? undefined : label}
        aria-describedby={describedby}
        aria-invalid={isInvalid || undefined}
        disabled={isDisabled}
        title="Datum tippen, auch kurz: 101026 oder 10.2026"
        {placeholder}
        class={[FIELD_BASE, FIELD_SIZE.md, FIELD_INSET.normal, FIELD_PAD, fieldSurface({ invalid: isInvalid }), FIELD_BLOCK, 'pr-ki-griff ki-zahl']}
        onblur={commitText}
        onkeydown={(e) => e.key === 'Enter' && commitText()}
      />
      <button
        bind:this={calendarButton}
        type="button"
        title="Kalender öffnen"
        aria-label="Kalender öffnen"
        aria-haspopup="dialog"
        aria-expanded={open}
        disabled={isDisabled}
        class="ki-taste ki-fokus absolute inset-y-0 right-0 grid w-ki-griff place-items-center rounded-r-ki-2 text-ki-icon text-ki-tinte-leise cursor-pointer hover:not-disabled:text-ki-tinte"
        onclick={() => (open ? close() : openCalendar())}
      >
        <Icon name="calendar-days" />
      </button>
    </div>
  {/if}
  {#if explain && surface === 'field' && parsed.error}
    <FieldMessage id={messageId} tone="error" text={parsed.error} />
  {:else if explain && (surface === 'field' ? parsed.date : value)}
    <FieldMessage id={messageId} tone="meaning" text={describeDate(surface === 'field' ? parsed.date : value, today)} />
  {/if}
  {#if quick && surface === 'field'}
    <QuickDates value={parsed.date} {today} {spans} onselect={(d) => commit(d)} class="mt-1" />
  {/if}
</div>

{#if open}
  {#if surface === 'sheet'}
    <Dialog open form="blatt" title={label} preview={inline} onclose={() => close()} footer={sheetFooter} initial="input">
      <DatePanel bind:value={draft} {today} {min} {max} {spans} {label} />
    </Dialog>
  {:else}
    <div
      bind:this={popup}
      use:layer
      use:place={{ anchor: calendarButton, axis: 'both', align: 'end', open }}
      role="dialog"
      aria-label="Kalender"
      tabindex="-1"
      class={[inline ? 'relative mt-1' : 'fixed inset-auto', 'm-0 w-ki-kalender max-w-[calc(100vw-1rem)] overflow-visible border-0 bg-transparent p-0']}
      onkeydown={(e) => e.key === 'Escape' && (e.stopPropagation(), close())}
    >
      <div class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-3 text-ki-tinte shadow-ki-karte">
        <Calendar value={parsed.date ?? value} {today} {min} {max} onselect={(d) => (commit(d), close())} />
      </div>
    </div>
  {/if}
{/if}
