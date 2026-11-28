<script>
  // mirage/date-input - Datumsfeld im Format TT.MM.JJJJ, eigener Kalender statt Browser-Wähler.
  // Tippen setzt die Punkte selbst; ein vollständiges, gültiges Datum wird als ISO-Wert (JJJJ-MM-TT) übernommen.
  // Kalender im Dropdown-Panel (A4, Übergang 3.6): Wochen ab Montag, heute mit violettem Ring, Wahl in
  // Akzentfläche. Tastatur: Pfeile Tag und Woche, Bild auf/ab Monat, Pos1/Ende Wochenanfang und -ende,
  // Eingabe wählt, Escape schließt und gibt den Fokus an die Kalendertaste zurück.
  import { tick, untrack } from 'svelte';
  import Icon from '../icons/Icon.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import Button from '../actions/Button.svelte';
  import FieldMessage from './FieldMessage.svelte';
  import { panelIn, panelOut } from './transitions.js';
  import { CONTROL_SURFACE, CONTROL_TEXT, CONTROL_SHAPE, INPUT_BOX, ADORN_END, FIELD_BUTTON, PANEL } from './classes.js';
  import {
    MONTHS,
    WEEKDAYS,
    WEEKDAYS_LONG,
    toIso,
    fromIso,
    formatDe,
    parseDe,
    maskDe,
    sameDay,
    addDays,
    addMonths,
    weekdayMon,
    monthGrid,
    inRange,
    spokenDe,
  } from './date.js';
  import { keepInViewport } from '../overlays/viewport.js';

  /**
   * @type {{
   *   value?: string, min?: string, max?: string, id?: string, placeholder?: string, invalid?: boolean,
   *   valid?: boolean, disabled?: boolean, describedby?: string, onchange?: (value: string) => void, class?: string
   * }}
   */
  let {
    value = $bindable(''),
    min,
    max,
    id,
    placeholder = 'TT.MM.JJJJ',
    invalid = false,
    valid = false,
    disabled = false,
    describedby,
    onchange,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const panelId = `${uid}-calendar`;
  const titleId = `${uid}-title`;
  const messageId = `${uid}-message`;

  const minDate = $derived(fromIso(min));
  const maxDate = $derived(fromIso(max));
  const selected = $derived(fromIso(value));
  const today = new Date();

  let text = $state('');
  // Feldtext folgt dem Wert, wenn er von außen kommt
  $effect.pre(() => {
    const d = fromIso(value);
    untrack(() => {
      if (d) text = formatDe(d);
      else if (!value && parseDe(text)) text = '';
    });
  });

  const problem = $derived.by(() => {
    if (text.length < 10) return '';
    const d = parseDe(text);
    if (!d) return 'Kein gültiges Datum';
    if (!inRange(d, minDate, maxDate)) return 'Datum liegt außerhalb des erlaubten Bereichs';
    return '';
  });

  let open = $state(false);
  let focused = $state(new Date());
  const grid = $derived(monthGrid(focused.getFullYear(), focused.getMonth()));

  /** @type {HTMLDivElement | null} */
  let root = $state(null);
  /** @type {HTMLDivElement | null} */
  let panel = $state(null);
  /** @type {HTMLButtonElement | null} */
  let trigger = $state(null);

  /** @param {string} iso */
  function setValue(iso) {
    if (iso === value) return;
    value = iso;
    onchange?.(iso);
  }

  /** @param {Event & { currentTarget: HTMLInputElement }} event */
  function oninput(event) {
    text = maskDe(event.currentTarget.value);
    event.currentTarget.value = text;
    const d = parseDe(text);
    setValue(d && inRange(d, minDate, maxDate) ? toIso(d) : '');
  }

  /** @param {Date} d */
  const clamp = (d) => (minDate && d < minDate ? minDate : maxDate && d > maxDate ? maxDate : d);

  async function focusDay() {
    await tick();
    panel?.querySelector(`[data-day="${toIso(focused)}"]`)?.focus();
  }

  async function show() {
    if (disabled) return;
    focused = clamp(selected ?? today);
    open = true;
    focusDay();
  }

  /** @param {boolean} [returnFocus] */
  function hide(returnFocus = false) {
    open = false;
    if (returnFocus) trigger?.focus();
  }

  /** @param {Date} d */
  function choose(d) {
    if (!inRange(d, minDate, maxDate)) return;
    setValue(toIso(d));
    text = formatDe(d);
    hide(true);
  }

  /** @param {number} months */
  function shiftMonth(months) {
    focused = clamp(addMonths(focused, months));
  }

  /** @param {KeyboardEvent} event */
  function onGridKey(event) {
    /** @type {Record<string, () => Date>} */
    const moves = {
      ArrowLeft: () => addDays(focused, -1),
      ArrowRight: () => addDays(focused, 1),
      ArrowUp: () => addDays(focused, -7),
      ArrowDown: () => addDays(focused, 7),
      Home: () => addDays(focused, -weekdayMon(focused)),
      End: () => addDays(focused, 6 - weekdayMon(focused)),
      PageUp: () => addMonths(focused, event.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focused, event.shiftKey ? 12 : 1),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    focused = clamp(move());
    focusDay();
  }

  /** @param {KeyboardEvent} event */
  function onPanelKey(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      hide(true);
    }
  }

  $effect(() => {
    if (!open) return;
    /** @param {PointerEvent} event */
    const outside = (event) => {
      if (root && !root.contains(/** @type {Node} */ (event.target))) hide();
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  });

  const isInvalid = $derived(invalid || !!problem);
  const described = $derived([describedby, problem && messageId].filter(Boolean).join(' ') || undefined);
</script>

<div
  data-el="mirage/date-input"
  bind:this={root}
  onfocusout={(e) => open && e.relatedTarget && !root?.contains(/** @type {Node} */ (e.relatedTarget)) && hide()}
  class={['relative block w-full', className]}
>
  <div class="relative">
    <input
      {id}
      type="text"
      inputmode="numeric"
      autocomplete="off"
      maxlength="10"
      {placeholder}
      {disabled}
      value={text}
      {oninput}
      aria-invalid={isInvalid ? 'true' : undefined}
      aria-describedby={described}
      data-valid={valid && !isInvalid ? '' : undefined}
      class={[CONTROL_SURFACE, CONTROL_SHAPE, CONTROL_TEXT, INPUT_BOX, 'ps-3 pe-10 tabular-nums']}
    />
    <span class={ADORN_END}>
      <button
        bind:this={trigger}
        type="button"
        class={[FIELD_BUTTON, '-me-1', open && 'bg-zinc-800/5 text-zinc-800 dark:bg-white/15 dark:text-white']}
        aria-label={selected ? `Kalender öffnen, gewählt ${spokenDe(selected)}` : 'Kalender öffnen'}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panelId}
        {disabled}
        onclick={() => (open ? hide() : show())}
      >
        <Icon name="calendar-days" variant="regular" class="text-sm" />
      </button>
    </span>
  </div>

  {#if problem}
    <FieldMessage id={messageId} tone="error" class="mt-3">{problem}</FieldMessage>
  {/if}

  {#if open}
    <div
      bind:this={panel}
      use:keepInViewport
      id={panelId}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      tabindex="-1"
      in:panelIn
      out:panelOut
      onkeydown={onPanelKey}
      class={[PANEL, 'absolute end-0 top-full z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] p-3']}
    >
      <div class="mb-2 flex items-center justify-between gap-2">
        <IconButton label="Voriger Monat" icon="chevron-left" size="sm" onclick={() => shiftMonth(-1)} />
        <p id={titleId} class="text-sm font-semibold text-gray-900 dark:text-white" aria-live="polite">
          {MONTHS[focused.getMonth()]} {focused.getFullYear()}
        </p>
        <IconButton label="Nächster Monat" icon="chevron-right" size="sm" onclick={() => shiftMonth(1)} />
      </div>

      <table role="grid" aria-labelledby={titleId} class="w-full table-fixed border-collapse" onkeydown={onGridKey}>
        <thead>
          <tr>
            {#each WEEKDAYS as day, i (day)}
              <th scope="col" abbr={WEEKDAYS_LONG[i]} class="pb-1 text-center text-xs font-medium text-zinc-500 dark:text-white/60">{day}</th>
            {/each}
          </tr>
        </thead>
        <tbody>
          {#each grid as week, w (w)}
            <tr>
              {#each week as day (toIso(day))}
                {@const isSelected = !!selected && sameDay(day, selected)}
                {@const isToday = sameDay(day, today)}
                {@const outside = day.getMonth() !== focused.getMonth()}
                {@const allowed = inRange(day, minDate, maxDate)}
                <td class="p-0.5 text-center">
                  <button
                    type="button"
                    data-day={toIso(day)}
                    tabindex={sameDay(day, focused) ? 0 : -1}
                    aria-label={spokenDe(day)}
                    aria-pressed={isSelected}
                    aria-disabled={allowed ? undefined : 'true'}
                    aria-current={isToday ? 'date' : undefined}
                    onclick={() => choose(day)}
                    class={[
                      'mx-auto grid size-9 place-items-center rounded-lg text-sm tabular-nums transition duration-150',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70',
                      isSelected
                        ? 'bg-accent font-semibold text-accent-foreground'
                        : [
                            outside ? 'text-zinc-400 dark:text-zinc-500' : 'text-zinc-800 dark:text-white',
                            allowed && 'hover:bg-zinc-800/5 dark:hover:bg-white/15',
                          ],
                      isToday && !isSelected && 'ring-1 ring-violet-400 ring-inset',
                      !allowed && 'cursor-not-allowed opacity-40',
                    ]}
                  >
                    {day.getDate()}
                  </button>
                </td>
              {/each}
            </tr>
          {/each}
        </tbody>
      </table>

      <div class="mt-2 flex items-center justify-between border-t border-zinc-800/10 pt-2 dark:border-white/10">
        <Button variant="text" size="sm" disabled={!inRange(today, minDate, maxDate)} onclick={() => choose(today)}>Heute</Button>
        <Button
          variant="text"
          size="sm"
          disabled={!value}
          onclick={() => {
            setValue('');
            text = '';
            hide(true);
          }}
        >
          Leeren
        </Button>
      </div>
    </div>
  {/if}
</div>
