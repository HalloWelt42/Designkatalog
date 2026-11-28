<script>
  // kiste/date-panel - Inhalt des Datums-Blatts am Telefon (h24): Wahlreihe Tippen oder Kalender, darunter das Feld
  // mit dem Getippten und seiner Deutung in Worten ("Montag, 12. Oktober 2026, in 9 Tagen") oder dem Fehler, die
  // Haltbarkeits-Schnellwahl und je nach Wahl der Ziffernblock oder das Kalenderblatt. Getippt wird nachsichtig:
  // "121026" wird 12.10.2026, "10.2026" das Monatsende. value ist das gelesene Datum (null, solange nichts passt).
  import Segmented from '../actions/Segmented.svelte';
  import Input from './Input.svelte';
  import FieldMessage from './FieldMessage.svelte';
  import Keypad from './Keypad.svelte';
  import Calendar from './Calendar.svelte';
  import QuickDates from './QuickDates.svelte';
  import { parseDate, describeDate, formatDate, QUICK_SPANS } from './datum.js';

  /**
   * @type {{ value?: Date | null, today?: Date, min?: Date, max?: Date, spans?: { label: string, amount: number, unit: string }[],
   *   label?: string, class?: string }}
   */
  let { value = $bindable(null), today = new Date(), min, max, spans = QUICK_SPANS, label = 'Datum', class: className = '' } = $props();

  const uid = $props.id();
  let mode = $state('tippen');
  let text = $state(value ? formatDate(value) : '');
  const parsed = $derived(parseDate(text));

  $effect(() => {
    if (parsed.date) value = parsed.date;
    else if (!text.trim()) value = null;
  });

  /** @param {Date} date */
  function setDate(date) {
    text = formatDate(date);
  }

  /** @param {string} key */
  function onkey(key) {
    text = key === 'loeschen' ? text.slice(0, -1) : (text + key).slice(0, 10);
  }
</script>

<div data-el="kiste/date-panel" class={['grid min-w-0 gap-3', className]}>
  <Segmented
    label="Eingabe des Datums"
    full
    bind:value={mode}
    options={[
      { value: 'tippen', label: 'Tippen' },
      { value: 'kalender', label: 'Kalender' },
    ]}
  />
  <div class="grid gap-1">
    <Input bind:value={text} inputmode="numeric" aria-label={label} aria-describedby="deutung-{uid}" invalid={!!parsed.error} autocomplete="off" />
    {#if parsed.error}
      <FieldMessage id="deutung-{uid}" tone="error" text={parsed.error} />
    {:else if parsed.date}
      <FieldMessage id="deutung-{uid}" tone="meaning" text={describeDate(parsed.date, today)} />
    {:else}
      <FieldMessage id="deutung-{uid}" tone="hint" text="Tippen, auch kurz: 101026 oder 10.2026" />
    {/if}
  </div>
  <QuickDates value={parsed.date} {today} {spans} onselect={setDate} />
  {#if mode === 'tippen'}
    <Keypad {onkey} />
  {:else}
    <Calendar value={parsed.date} {today} {min} {max} onselect={setDate} />
  {/if}
</div>
