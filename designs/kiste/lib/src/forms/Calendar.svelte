<script>
  // kiste/calendar - Kalenderblatt (B23, C5): Woche ab Montag, Monat in der Titelschrift Titel 3 zwischen zwei nackten
  // Symbolknöpfen, Wochentage Mono winzig, Tage 44 / 32 hoch in Tabellenziffern. Fremde Tage blass, heute in
  // Messingschrift 700 mit Punkt darunter (statt Messingrand, 1.15), gewählt Tintenfläche, Hover (Rechner) Papier tief,
  // Fokus Messingfläche. min und max sperren Tage außerhalb. Tastatur als Raster (role grid): Pfeile bewegen den Tag,
  // Bild auf und ab den Monat, Pos1 und Ende die Woche, Eingabe oder Leertaste wählt.
  import { untrack } from 'svelte';
  import IconButton from '../actions/IconButton.svelte';
  import { monthGrid, monthName, sameDay, dayOnly, describeDate, WEEKDAYS_SHORT } from './datum.js';
  import { DAY, DAY_IDLE, DAY_OUTSIDE, DAY_TODAY, DAY_SELECTED, WEEKDAY } from './classes.js';

  /**
   * @type {{ value?: Date | null, today?: Date, min?: Date, max?: Date, onselect?: (date: Date) => void,
   *   label?: string, class?: string }}
   */
  let { value = $bindable(null), today = new Date(), min, max, onselect, label = 'Datum wählen', class: className = '' } = $props();

  const start = untrack(() => value ?? today);
  let view = $state({ year: start.getFullYear(), month: start.getMonth() });
  let focusDay = $state(dayOnly(start));
  /** @type {HTMLElement | undefined} */
  let gridEl = $state();

  const days = $derived(monthGrid(view.year, view.month));
  const weeks = $derived(Array.from({ length: 6 }, (_, w) => days.slice(w * 7, w * 7 + 7)));
  const blocked = (d) => (min && dayOnly(d) < dayOnly(min)) || (max && dayOnly(d) > dayOnly(max));

  /** @param {number} step */
  function shiftMonth(step) {
    const d = new Date(view.year, view.month + step, 1);
    view = { year: d.getFullYear(), month: d.getMonth() };
  }

  /** @param {Date} d @param {boolean} [focus] */
  function goTo(d, focus = true) {
    focusDay = dayOnly(d);
    view = { year: d.getFullYear(), month: d.getMonth() };
    if (focus) queueMicrotask(() => gridEl?.querySelector('[tabindex="0"]')?.focus());
  }

  /** @param {Date} d */
  function choose(d) {
    if (blocked(d)) return;
    value = dayOnly(d);
    focusDay = dayOnly(d);
    if (d.getMonth() !== view.month) view = { year: d.getFullYear(), month: d.getMonth() };
    onselect?.(value);
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    const d = new Date(focusDay);
    const weekday = (d.getDay() + 6) % 7;
    const moves = {
      ArrowRight: () => d.setDate(d.getDate() + 1),
      ArrowLeft: () => d.setDate(d.getDate() - 1),
      ArrowDown: () => d.setDate(d.getDate() + 7),
      ArrowUp: () => d.setDate(d.getDate() - 7),
      PageDown: () => d.setMonth(d.getMonth() + 1),
      PageUp: () => d.setMonth(d.getMonth() - 1),
      Home: () => d.setDate(d.getDate() - weekday),
      End: () => d.setDate(d.getDate() + 6 - weekday),
    };
    if (moves[event.key]) {
      event.preventDefault();
      moves[event.key]();
      goTo(d);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(focusDay);
    }
  }

  const dayClass = (d) =>
    sameDay(d, value) ? DAY_SELECTED : d.getMonth() !== view.month ? DAY_OUTSIDE : sameDay(d, today) ? DAY_TODAY : DAY_IDLE;
</script>

<div data-el="kiste/calendar" class={['grid min-w-0 gap-2', className]}>
  <div class="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center">
    <IconButton variant="bare" icon="chevron-left" label="Voriger Monat" onclick={() => shiftMonth(-1)} />
    <span class="text-center ki-titelschrift text-ki-titel-3" aria-live="polite">{monthName(view.month)} {view.year}</span>
    <IconButton variant="bare" icon="chevron-right" label="Nächster Monat" onclick={() => shiftMonth(1)} />
  </div>
  <div bind:this={gridEl} role="grid" aria-label={label} class="grid gap-0.5" tabindex="-1" {onkeydown}>
    <div role="row" class="grid grid-cols-7 gap-0.5">
      {#each WEEKDAYS_SHORT as w (w)}<span role="columnheader" class={WEEKDAY}>{w}</span>{/each}
    </div>
    {#each weeks as week, wi (wi)}
      <div role="row" class="grid grid-cols-7 gap-0.5">
        {#each week as d (d.getTime())}
          <span role="gridcell" aria-selected={sameDay(d, value)} class="grid">
            <button
              type="button"
              class={[DAY, dayClass(d)]}
              tabindex={sameDay(d, focusDay) ? 0 : -1}
              disabled={!!blocked(d)}
              aria-label={describeDate(d, today)}
              aria-current={sameDay(d, today) ? 'date' : undefined}
              onclick={() => choose(d)}
              onfocus={() => (focusDay = dayOnly(d))}
            >
              {d.getDate()}
            </button>
          </span>
        {/each}
      </div>
    {/each}
  </div>
</div>
