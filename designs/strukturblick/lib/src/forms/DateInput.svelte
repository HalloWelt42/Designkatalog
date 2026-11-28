<script>
  // strukturblick/date-input - Datumsfeld (Abschnitt 4 date-input, eigener Bau ohne nativen Datumswähler): Feld in
  // Mono mit Kalendertaste fa-calendar vorn, Schreibweise TT.MM.JJJJ (Punkte setzt das Feld selbst), Wert als ISO.
  // Der Kalender schwebt 4 px unter dem Feld: Monat mit Blättern, sieben Spalten ab Montag, Tage als knappe stille
  // Knöpfe, heute in Akzentschrift, gewählt als Primärknopf, Tage außerhalb von min und max gesperrt.
  // Tastatur im Kalender: Pfeile Tag und Woche, Bild auf und ab Monat, Pos1 und Ende Wochenanfang und -ende,
  // Enter übernimmt, Escape schließt; open ist bindbar. problem meldet ungültige oder zu frühe und zu späte Eingaben (für Field error).
  import IconButton from '../actions/IconButton.svelte';
  import Button from '../actions/Button.svelte';
  import Input from './Input.svelte';
  import { BUTTON_BASE, BUTTON_VARIANTS, ICON_BUTTON_BASE, DISABLED } from '../actions/classes.js';
  import { onPointerOutside, trapTab } from '../helpers/focus.js';
  import { keepInViewport } from '../helpers/viewport.js';
  import { FOCUS_RING } from './classes.js';
  import { MONTHS, WEEKDAYS, WEEKDAYS_LONG, toIso, fromIso, formatDe, parseDe, maskDe, sameDay, addDays, addMonths, weekdayMon, monthGrid, inBounds } from './date.js';

  /**
   * @type {{
   *   value?: string, label: string, min?: string, max?: string, today?: string, problem?: string,
   *   onchange?: (value: string) => void, invalid?: boolean, disabled?: boolean, id?: string, describedby?: string,
   *   name?: string, open?: boolean, class?: string
   * }}
   */
  let {
    value = $bindable(''),
    label,
    min,
    max,
    today = toIso(new Date()),
    problem = $bindable(''),
    onchange,
    invalid = false,
    disabled = false,
    id,
    describedby,
    name,
    open = $bindable(false),
    class: className = '',
  } = $props();

  const uid = $props.id();
  const todayDate = $derived(fromIso(today) ?? new Date());
  const selectedDate = $derived(fromIso(value));

  let text = $state('');
  // Feld folgt dem Wert, wenn er von außen oder aus dem Kalender kommt
  $effect(() => {
    const d = fromIso(value);
    if (d) text = formatDe(d);
    else if (!value && parseDe(text)) text = '';
  });

  let focusDate = $state(initialFocus());

  /** Tag, auf dem der Kalender beginnt: der gewählte, sonst heute */
  function initialFocus() {
    return fromIso(value) ?? fromIso(today) ?? new Date();
  }
  const view = $derived({ year: focusDate.getFullYear(), month: focusDate.getMonth() });
  const weeks = $derived(monthGrid(view.year, view.month));

  /** @type {HTMLElement | null} */
  let root = $state(null);
  /** @type {HTMLElement | null} */
  let panel = $state(null);
  /** @type {HTMLInputElement | null} */
  let input = $state(null);

  const bounds = (/** @type {Date} */ d) => inBounds(d, min, max);
  const boundsText = $derived(
    min && max ? `zwischen ${formatDe(/** @type {Date} */ (fromIso(min)))} und ${formatDe(/** @type {Date} */ (fromIso(max)))}`
      : min ? `ab ${formatDe(/** @type {Date} */ (fromIso(min)))}`
      : max ? `bis ${formatDe(/** @type {Date} */ (fromIso(max)))}` : '',
  );

  /** @param {string} next */
  function commit(next) {
    if (next === value) return;
    value = next;
    onchange?.(next);
  }

  /** @param {Event & { currentTarget: HTMLInputElement }} event */
  function oninput(event) {
    text = maskDe(event.currentTarget.value);
    if (!text) {
      problem = '';
      commit('');
      return;
    }
    if (text.length < 10) {
      problem = '';
      return;
    }
    const d = parseDe(text);
    if (!d) problem = 'Kein gültiges Datum. Schreibweise TT.MM.JJJJ';
    else if (!bounds(d)) problem = `Datum liegt außerhalb, erlaubt ${boundsText}`;
    else {
      problem = '';
      commit(toIso(d));
    }
  }

  function onblur() {
    if (text && text.length < 10) problem = 'Datum vollständig eingeben: TT.MM.JJJJ';
  }

  /** @param {Date} d */
  function focusDay(d) {
    focusDate = d;
    queueMicrotask(() => /** @type {HTMLElement | null} */ (panel?.querySelector(`[data-tag="${toIso(d)}"]`))?.focus());
  }

  function show() {
    if (disabled) return;
    open = true;
    const start = selectedDate ?? todayDate;
    focusDay(start);
  }

  /** @param {boolean} [refocus] */
  function hide(refocus = true) {
    open = false;
    if (refocus) input?.focus();
  }

  /** @param {Date} d */
  function choose(d) {
    if (!bounds(d)) return;
    problem = '';
    text = formatDe(d);
    commit(toIso(d));
    hide();
  }

  /** @param {KeyboardEvent} event */
  function onGridKey(event) {
    const moves = {
      ArrowLeft: () => addDays(focusDate, -1),
      ArrowRight: () => addDays(focusDate, 1),
      ArrowUp: () => addDays(focusDate, -7),
      ArrowDown: () => addDays(focusDate, 7),
      PageUp: () => addMonths(focusDate, event.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focusDate, event.shiftKey ? 12 : 1),
      Home: () => addDays(focusDate, -weekdayMon(focusDate)),
      End: () => addDays(focusDate, 6 - weekdayMon(focusDate)),
    };
    const move = moves[/** @type {keyof typeof moves} */ (event.key)];
    if (!move) return;
    event.preventDefault();
    focusDay(move());
  }

  /** @param {KeyboardEvent} event */
  function onPanelKey(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      hide();
    } else if (panel) trapTab(event, panel);
  }

  $effect(() => {
    if (!open) return;
    return onPointerOutside(() => [root], () => hide(false));
  });

  /** @param {Date} d */
  function dayClass(d) {
    const isSelected = selectedDate && sameDay(d, selectedDate);
    const outside = d.getMonth() !== view.month;
    const isToday = sameDay(d, todayDate);
    return [
      BUTTON_BASE,
      ICON_BUTTON_BASE,
      'size-[calc(var(--sb-zeile)-0.375rem)] font-sb-mono text-sb-klein tabular-nums',
      isSelected
        ? BUTTON_VARIANTS.primary
        : [
            'bg-transparent not-disabled:hover:bg-sb-akzent-weich sb-druck-flach',
            isToday ? 'font-semibold text-sb-akzent' : outside ? 'text-sb-text-3' : 'text-sb-text-1',
          ],
      FOCUS_RING,
      DISABLED,
    ];
  }
</script>

<div bind:this={root} data-el="strukturblick/date-input" class={['relative min-w-0', className]}>
  <Input
    bind:value={text}
    bind:ref={input}
    {id}
    {name}
    {label}
    mono
    placeholder="TT.MM.JJJJ"
    inputmode="numeric"
    autocomplete="off"
    maxlength={10}
    invalid={invalid || !!problem}
    {disabled}
    describedby={describedby}
    {oninput}
    {onblur}
    onkeydown={(/** @type {KeyboardEvent} */ event) => {
      if (event.key === 'ArrowDown' && event.altKey) {
        event.preventDefault();
        show();
      }
    }}
    class="w-[calc(10ch+6.5rem)] max-w-full"
  >
    {#snippet start()}
      <IconButton
        size="xs"
        variant="quiet"
        icon="calendar"
        label={open ? 'Kalender schließen' : 'Kalender öffnen'}
        {disabled}
        aria-expanded={open}
        aria-controls={open ? `${uid}-kalender` : undefined}
        class="-ml-1.5"
        onclick={() => (open ? hide() : show())}
      />
    {/snippet}
  </Input>
  {#if open}
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <div
      bind:this={panel}
      id="{uid}-kalender"
      role="dialog"
      aria-label="{label}: Datum wählen"
      tabindex="-1"
      onkeydown={onPanelKey}
      use:keepInViewport
      class="absolute top-[calc(100%+0.25rem)] left-0 z-20 w-max bg-sb-panel p-2 sb-schwebend outline-none"
    >
      <div class="mb-1 flex items-center gap-1">
        <IconButton size="sm" variant="quiet" icon="chevron-left" label="Voriger Monat" onclick={() => focusDay(addMonths(focusDate, -1))} />
        <strong class="flex-1 text-center text-sb-klein font-semibold whitespace-nowrap" aria-live="polite">{MONTHS[view.month]} {view.year}</strong>
        <IconButton size="sm" variant="quiet" icon="chevron-right" label="Nächster Monat" onclick={() => focusDay(addMonths(focusDate, 1))} />
      </div>
      <div role="grid" aria-label="{MONTHS[view.month]} {view.year}" tabindex="-1" onkeydown={onGridKey} class="outline-none">
        <div role="row" class="grid grid-cols-7 gap-0.5">
          {#each WEEKDAYS as day, i (day)}
            <span role="columnheader" title={WEEKDAYS_LONG[i]} class="text-center text-sb-marke font-semibold text-sb-text-3">{day}</span>
          {/each}
        </div>
        {#each weeks as week, w (w)}
          <div role="row" class="grid grid-cols-7 gap-0.5">
            {#each week as day (toIso(day))}
              {@const isSelected = !!selectedDate && sameDay(day, selectedDate)}
              <span role="gridcell" aria-selected={isSelected}>
                <button
                  type="button"
                  data-tag={toIso(day)}
                  tabindex={sameDay(day, focusDate) ? 0 : -1}
                  disabled={!bounds(day)}
                  aria-label="{WEEKDAYS_LONG[weekdayMon(day)]}, {formatDe(day)}{sameDay(day, todayDate) ? ', heute' : ''}"
                  aria-current={sameDay(day, todayDate) ? 'date' : undefined}
                  onclick={() => choose(day)}
                  onfocus={() => (focusDate = day)}
                  class={dayClass(day)}
                >
                  {day.getDate()}
                </button>
              </span>
            {/each}
          </div>
        {/each}
      </div>
      <div class="mt-1 flex items-center gap-2 pt-1 sb-linie-oben">
        <Button size="sm" variant="quiet" icon="calendar-day" disabled={!bounds(todayDate)} onclick={() => choose(todayDate)}>Heute</Button>
        {#if boundsText}<span class="ml-auto text-sb-marke whitespace-nowrap text-sb-text-3">{boundsText}</span>{/if}
      </div>
    </div>
  {/if}
</div>
