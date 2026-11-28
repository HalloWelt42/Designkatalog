<script>
  // dateiregie/calendar - Kalender (Abschnitt 4 date-input): Tafel mit Monatskopf (Vor und Zurück als stille kleine
  // Quadratknöpfe, Monat und Jahr 14 px 600), Wochentage Mo bis So (13 px leise) und sechs Wochen als kleine stille
  // Quadratknöpfe 28 x 28 px mit Ziffern in Chakra Petch. Heute in Akzentschrift 600, gewählt als Primärknopf,
  // Tage anderer Monate leise, Tage außerhalb von min und max gesperrt. Im Fuß "Heute".
  // Tastatur: Pfeile wandern um Tag und Woche, Bild auf und ab um Monate, Pos1 und Ende an den Wochenrand,
  // Enter und Leertaste wählen. Nur der Tag unter der Tastatur liegt in der Tab-Folge.
  import { onMount, untrack } from 'svelte';
  import IconButton from '../actions/IconButton.svelte';
  import Button from '../actions/Button.svelte';
  import { BUTTON_CORE, BUTTON_VARIANTS, SQUARE_SIZES, DISABLED } from '../actions/classes.js';
  import { MONTHS, WEEKDAYS, WEEKDAYS_LONG, toIso, fromIso, sameDay, addDays, addMonths, weekdayMon, monthGrid, inBounds } from './datum.js';

  /**
   * @type {{
   *   value?: string, min?: string, max?: string, today?: string, label?: string, focusOnMount?: boolean,
   *   onchange?: (iso: string) => void, class?: string
   * }}
   */
  let { value = $bindable(''), min, max, today, label = 'Kalender', focusOnMount = false, onchange, class: className = '' } = $props();

  const heute = $derived(fromIso(today) ?? new Date());
  const selected = $derived(fromIso(value));
  let cursor = $state(untrack(() => fromIso(value) ?? fromIso(today) ?? new Date()));
  const weeks = $derived(monthGrid(cursor.getFullYear(), cursor.getMonth()));
  /** @type {HTMLElement | null} */
  let grid = $state(null);

  /** @param {Date} d */
  function choose(d) {
    if (!inBounds(d, min, max)) return;
    value = toIso(d);
    cursor = d;
    onchange?.(value);
  }

  /** @param {Date} d @param {boolean} [focus] */
  async function move(d, focus = true) {
    cursor = d;
    if (!focus) return;
    await Promise.resolve();
    /** @type {HTMLElement | null | undefined} */ (grid?.querySelector('[tabindex="0"]'))?.focus();
  }

  /** @param {KeyboardEvent} event @param {Date} d */
  function onkeydown(event, d) {
    const steps = {
      ArrowLeft: () => addDays(d, -1),
      ArrowRight: () => addDays(d, 1),
      ArrowUp: () => addDays(d, -7),
      ArrowDown: () => addDays(d, 7),
      PageUp: () => addMonths(d, -1),
      PageDown: () => addMonths(d, 1),
      Home: () => addDays(d, -weekdayMon(d)),
      End: () => addDays(d, 6 - weekdayMon(d)),
    };
    const step = steps[/** @type {keyof typeof steps} */ (event.key)];
    if (!step) return;
    event.preventDefault();
    move(step());
  }

  onMount(() => {
    if (focusOnMount) move(cursor);
  });

  const DAY = [BUTTON_CORE, 'justify-center font-medium', SQUARE_SIZES.sm, DISABLED, 'dr-zahl'];
</script>

<div data-el="dateiregie/calendar" role="group" aria-label={label} class={['grid w-max gap-1 rounded-dr-r3 border border-dr-rand bg-dr-flaeche p-2', className]}>
  <div class="flex items-center gap-1">
    <IconButton size="sm" variant="quiet" icon="chevron-left" label="Voriger Monat" onclick={() => move(addMonths(cursor, -1), false)} />
    <span class="flex-1 text-center text-dr-klein font-semibold whitespace-nowrap" aria-live="polite">
      {MONTHS[cursor.getMonth()]} <span class="dr-zahl">{cursor.getFullYear()}</span>
    </span>
    <IconButton size="sm" variant="quiet" icon="chevron-right" label="Nächster Monat" onclick={() => move(addMonths(cursor, 1), false)} />
  </div>
  <table class="border-separate border-spacing-0.5" role="grid" aria-label="{MONTHS[cursor.getMonth()]} {cursor.getFullYear()}">
    <thead>
      <tr>
        {#each WEEKDAYS as day, i (day)}
          <th scope="col" abbr={WEEKDAYS_LONG[i]} class="h-6 p-0 text-center text-dr-marke font-semibold text-dr-text-3">{day}</th>
        {/each}
      </tr>
    </thead>
    <tbody bind:this={grid}>
      {#each weeks as week (toIso(week[0]))}
        <tr>
          {#each week as d (toIso(d))}
            {@const isSelected = !!selected && sameDay(d, selected)}
            {@const isToday = sameDay(d, heute)}
            {@const outside = d.getMonth() !== cursor.getMonth()}
            <td class="p-0">
              <button
                type="button"
                tabindex={sameDay(d, cursor) ? 0 : -1}
                disabled={!inBounds(d, min, max)}
                aria-pressed={isSelected}
                aria-current={isToday ? 'date' : undefined}
                aria-label="{d.getDate()}. {MONTHS[d.getMonth()]} {d.getFullYear()}{isToday ? ', heute' : ''}"
                onclick={() => choose(d)}
                onkeydown={(e) => onkeydown(e, d)}
                class={[
                  DAY,
                  isSelected ? BUTTON_VARIANTS.primary : BUTTON_VARIANTS.quiet,
                  !isSelected && isToday && 'font-semibold text-dr-akzent!',
                  !isSelected && !isToday && outside && 'text-dr-text-3!',
                ]}
              >
                {d.getDate()}
              </button>
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
  <div class="flex justify-end border-t border-dr-rand pt-1">
    <Button size="sm" variant="quiet" disabled={!inBounds(heute, min, max)} onclick={() => choose(heute)}>Heute</Button>
  </div>
</div>
