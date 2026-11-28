<script>
  // dateiregie/date-input - Datumsfeld (Abschnitt 4 date-input): Feld in Chakra Petch mit Platzhalter TT.MM.JJJJ,
  // die Punkte setzt das Feld selbst; daneben ein Quadratknopf mit fa-calendar (gedrückt, solange der Kalender offen
  // ist). Der Kalender schwebt 6 px unter dem Feld (dateiregie/calendar) und bleibt im sichtbaren Bereich.
  // Wert als ISO JJJJ-MM-TT; ein unvollständiges oder unmögliches Datum färbt den Rand und nennt den Grund.
  // Escape schließt den Kalender und gibt den Fokus an den Knopf zurück; Klick außerhalb schließt.
  import IconButton from '../actions/IconButton.svelte';
  import Input from './Input.svelte';
  import Calendar from './Calendar.svelte';
  import FieldMessage from './FieldMessage.svelte';
  import { onPointerOutside } from '../helpers/focus.js';
  import { keepInViewport } from '../helpers/viewport.js';
  import { fromIso, formatDe, parseDe, maskDe, toIso, inBounds } from './datum.js';

  /**
   * @type {{
   *   value?: string, min?: string, max?: string, today?: string, label: string, id?: string, describedby?: string,
   *   invalid?: boolean, disabled?: boolean, open?: boolean, onchange?: (iso: string) => void, class?: string
   * }}
   */
  let {
    value = $bindable(''),
    min,
    max,
    today,
    label,
    id,
    describedby,
    invalid = false,
    disabled = false,
    open = $bindable(false),
    onchange,
    class: className = '',
  } = $props();

  const uid = $props.id();
  let text = $state(fromIso(value) ? formatDe(/** @type {Date} */ (fromIso(value))) : '');
  let problem = $state('');
  /** @type {HTMLElement | null} */
  let root = $state(null);

  $effect(() => {
    const d = fromIso(value);
    if (d && parseDe(text)?.getTime() !== d.getTime()) text = formatDe(d);
  });

  function oninput() {
    text = maskDe(text);
    problem = '';
    const d = parseDe(text);
    if (d && inBounds(d, min, max)) {
      value = toIso(d);
      onchange?.(value);
    }
  }

  function onblur() {
    if (!text) {
      problem = '';
      if (value) {
        value = '';
        onchange?.('');
      }
      return;
    }
    const d = parseDe(text);
    problem = !d ? 'Kein gültiges Datum, bitte TT.MM.JJJJ.' : !inBounds(d, min, max) ? 'Das Datum liegt außerhalb des erlaubten Zeitraums.' : '';
  }

  /** @param {string} iso */
  function picked(iso) {
    value = iso;
    text = formatDe(/** @type {Date} */ (fromIso(iso)));
    problem = '';
    open = false;
    onchange?.(iso);
    /** @type {HTMLElement | null | undefined} */ (root?.querySelector('[data-kalender-knopf]'))?.focus();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      open = false;
      /** @type {HTMLElement | null | undefined} */ (root?.querySelector('[data-kalender-knopf]'))?.focus();
    }
  }

  $effect(() => {
    if (!open) return;
    return onPointerOutside(() => [root], () => (open = false));
  });

  const messageId = $derived(problem ? uid + '-meldung' : undefined);
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div bind:this={root} data-el="dateiregie/date-input" class={['relative grid min-w-0 gap-1', className]} {onkeydown}>
  <div class="flex min-w-0 items-center gap-2">
    <Input
      bind:value={text}
      {id}
      numeric
      inputmode="numeric"
      placeholder="TT.MM.JJJJ"
      maxlength={10}
      aria-label={id ? undefined : label}
      describedby={[describedby, messageId].filter(Boolean).join(' ') || undefined}
      invalid={invalid || !!problem}
      {disabled}
      {oninput}
      {onblur}
      class="flex-1"
    />
    <IconButton
      data-kalender-knopf
      icon="calendar"
      iconVariant="regular"
      label={open ? 'Kalender schließen' : 'Kalender öffnen'}
      pressed={open}
      aria-expanded={open}
      aria-haspopup="dialog"
      {disabled}
      onclick={() => (open = !open)}
    />
  </div>
  {#if problem}<FieldMessage id={messageId}>{problem}</FieldMessage>{/if}
  {#if open}
    <div use:keepInViewport role="dialog" aria-label="{label}: Datum wählen" class="absolute top-[calc(var(--dr-h2)+6px)] right-0 z-20 shadow-dr-schwebend rounded-dr-r3">
      <Calendar value={value} {min} {max} {today} label="Datum wählen" focusOnMount onchange={picked} />
    </div>
  {/if}
</div>
