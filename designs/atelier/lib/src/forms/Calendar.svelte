<script>
  // atelier/calendar - Monatskalender (G7, Aufklappfeld des Datumsfelds): Kopf mit Monat und Jahr, Vor und Zurück als
  // Symbolknöpfe, Wochentage Mo bis So 11 px leise, Tage 22 x 20 in Chakra Petch 12 px. Heute steht in --at-akzent
  // 600, der gewählte Tag auf --at-wahl 600, Tage anderer Monate leise, Tage außerhalb der Grenzen gesperrt (0,45).
  // Tastatur: Pfeile tageweise und wochenweise, Bild hoch und runter monatsweise (Umschalt jahresweise), Pos1 und Ende
  // Wochenanfang und -ende, Enter oder Leertaste wählt. Fokus: Fläche --at-hover, am gewählten Tag die tiefere Wahl.
  // Unten "Heute" als kleiner Knopf.
  import IconButton from '../actions/IconButton.svelte';
  import Button from '../actions/Button.svelte';
  import { MONATE, WOCHENTAGE, heute, teile, monatsRaster, plusTage, plusMonate, wochentag, langText, imBereich } from './datum.js';

  /**
   * @type {{ value?: string, min?: string, max?: string, label?: string, autofocus?: boolean,
   *   onselect?: (iso: string) => void, class?: string }}
   */
  let { value = $bindable(), min, max, label = 'Kalender', autofocus = false, onselect, class: className = '' } = $props();

  const today = heute();
  let focus = $state(teile(value) ? /** @type {string} */ (value) : today);
  const shown = $derived(/** @type {{ j: number, m: number, t: number }} */ (teile(focus)));
  const days = $derived(monatsRaster(shown.j, shown.m));
  /** @type {HTMLDivElement | undefined} */
  let grid = $state();

  $effect(() => {
    if (teile(value)) focus = /** @type {string} */ (value);
  });

  /** @param {string} iso */
  function pick(iso) {
    if (!imBereich(iso, min, max)) return;
    value = iso;
    onselect?.(iso);
  }

  /** @param {string} iso */
  function moveTo(iso) {
    focus = iso;
    queueMicrotask(() => grid?.querySelector(`[data-tag="${iso}"]`)?.focus());
  }

  /** @param {KeyboardEvent} event */
  function keydown(event) {
    const moves = {
      ArrowLeft: () => plusTage(focus, -1),
      ArrowRight: () => plusTage(focus, 1),
      ArrowUp: () => plusTage(focus, -7),
      ArrowDown: () => plusTage(focus, 7),
      PageUp: () => plusMonate(focus, event.shiftKey ? -12 : -1),
      PageDown: () => plusMonate(focus, event.shiftKey ? 12 : 1),
      Home: () => plusTage(focus, -wochentag(focus)),
      End: () => plusTage(focus, 6 - wochentag(focus)),
    };
    const go = moves[/** @type {keyof typeof moves} */ (event.key)];
    if (go) {
      event.preventDefault();
      moveTo(go());
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      pick(focus);
    }
  }

  $effect(() => {
    if (autofocus) queueMicrotask(() => grid?.querySelector(`[data-tag="${focus}"]`)?.focus());
  });
</script>

<div data-el="atelier/calendar" role="group" aria-label={label} class={['inline-grid gap-at-l4 p-at-l6', className]}>
  <div class="flex items-center gap-at-l2">
    <IconButton label="Voriger Monat" icon="chevron-left" size="md" onclick={() => (focus = plusMonate(focus, -1))} />
    <p class="flex-1 text-center font-semibold whitespace-nowrap" aria-live="polite">{MONATE[shown.m - 1]} <span class="font-at-zahl">{shown.j}</span></p>
    <IconButton label="Nächster Monat" icon="chevron-right" size="md" onclick={() => (focus = plusMonate(focus, 1))} />
  </div>
  <div bind:this={grid} role="grid" aria-label={`${MONATE[shown.m - 1]} ${shown.j}`} tabindex="-1" class="grid grid-cols-[repeat(7,calc(1.375rem*var(--at-faktor)))] gap-at-l1" onkeydown={keydown}>
    <div role="row" class="contents">
      {#each WOCHENTAGE as tag (tag)}<span role="columnheader" class="grid h-at-klein place-items-center text-at-einheit text-at-text-3">{tag}</span>{/each}
    </div>
    {#each [0, 1, 2, 3, 4, 5] as woche (woche)}
      <div role="row" class="contents">
        {#each days.slice(woche * 7, woche * 7 + 7) as day (day.iso)}
          {@const chosen = day.iso === value}
          {@const allowed = imBereich(day.iso, min, max)}
          <button
            type="button"
            role="gridcell"
            data-tag={day.iso}
            tabindex={day.iso === focus ? 0 : -1}
            aria-selected={chosen}
            aria-current={day.iso === today ? 'date' : undefined}
            aria-disabled={allowed ? undefined : 'true'}
            aria-label={langText(day.iso)}
            onclick={() => {
              focus = day.iso;
              pick(day.iso);
            }}
            class={[
              'grid h-at-klein place-items-center rounded-at-r1 font-at-zahl text-at-zahl tabular-nums cursor-default',
              chosen ? 'bg-at-wahl font-semibold text-at-text at-fokus-gewaehlt' : 'at-fokus hover:bg-at-hover',
              !chosen && day.iso === today && 'font-semibold text-at-akzent',
              !chosen && day.iso !== today && (day.imMonat ? 'text-at-text' : 'text-at-text-3'),
              !allowed && 'opacity-45 hover:bg-transparent',
            ]}>{day.tag}</button
          >
        {/each}
      </div>
    {/each}
  </div>
  <div class="flex justify-between gap-at-l6 pt-at-l2">
    <Button size="sm" variant="quiet" onclick={() => moveTo(today)}>Zu heute</Button>
    <Button size="sm" disabled={!imBereich(today, min, max)} reason="Heute liegt außerhalb der Grenzen" onclick={() => pick(today)}>Heute</Button>
  </div>
</div>
