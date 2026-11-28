<script>
  // kiste/select, kiste/combobox - Auswahl (B5, B25, C4): sieht aus wie ein Feld (Wert einzeilig gekürzt, rechts der
  // Chevron) und öffnet nie die Liste des Systems. Rechner und Tablet: Liste unter dem Feld in der obersten Ebene
  // (nichts schneidet sie ab), so breit wie das Feld, höchstens 280 hoch, Optionen 34 hoch. Telefon: Wahl-Blatt von
  // unten (Dialog in der Blattfassung aus overlays) mit Wahlzeilen 56 hoch und Haken in Moos. presentation auto entscheidet nach der Oberfläche (data-oberflaeche,
  // sonst Fensterbreite unter 600), list und sheet erzwingen eine Fassung. Offen: Feldgrund Messing getönt und
  // Chevron nach oben (statt Messingrand und Schein, 1.15). multiple wählt mehrere (Kategorien, "Mehrere möglich"),
  // die Liste bleibt offen, das Blatt übernimmt mit dem Hauptknopf im Fuß. search macht daraus die Auswahl mit Suche
  // (combobox): Suchfeld oben in der Liste, Treffer gefiltert, oncreate legt einen neuen Wert an. tone unit ist die
  // Einheit im Mengenfeld (Papier weich, 500). Tastatur: Pfeil runter, Eingabe oder Leertaste öffnet; Pfeile bewegen
  // die aktive Option, Eingabe übernimmt, Esc schließt ohne Änderung, ein Buchstabe springt zum Anfang.
  import { untrack } from 'svelte';
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import DisabledReason from '../actions/DisabledReason.svelte';
  import OptionList from './OptionList.svelte';
  import Dialog from '../overlays/Dialog.svelte';
  import { getField } from './context.js';
  import { keepInViewport, topLayer } from '../helpers/viewport.js';
  import { onPointerOutside } from '../helpers/focus.js';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { PICKER, PICKER_SURFACE, PICKER_ICON, FIELD_BLOCK, FIELD_NARROW, LIST_PANEL, FIELD_BASE, FIELD_SIZE, FIELD_PAD, FIELD_SURFACE } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, icon?: string, note?: string, disabled?: boolean }} Option
   * @type {{
   *   options: Option[], value?: string | string[], label?: string, placeholder?: string, multiple?: boolean,
   *   search?: boolean, searchLabel?: string, oncreate?: (text: string) => void, createLabel?: string,
   *   presentation?: 'auto' | 'list' | 'sheet', title?: string, hint?: string, applyLabel?: (count: number) => string,
   *   tone?: 'field' | 'unit', narrow?: boolean, invalid?: boolean, disabled?: boolean, reason?: string,
   *   open?: boolean, inline?: boolean, onchange?: (value: string | string[]) => void, id?: string, class?: string
   * }}
   */
  let {
    options,
    value = $bindable(),
    label = 'Auswahl',
    placeholder = 'Wählen',
    multiple = false,
    search = false,
    searchLabel = 'Suchen',
    oncreate,
    createLabel = 'Neu anlegen',
    presentation = 'auto',
    title,
    hint,
    applyLabel = (n) => (n === 1 ? '1 Wert übernehmen' : `${n} Werte übernehmen`),
    tone = 'field',
    narrow = false,
    invalid,
    disabled,
    reason,
    open = $bindable(false),
    inline = false,
    onchange,
    id,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const field = getField();
  const triggerId = $derived(id ?? field?.id ?? `auswahl-${uid}`);
  const listId = `liste-${uid}`;
  const valueId = `wert-${uid}`;
  const isInvalid = $derived(invalid ?? field?.invalid ?? false);
  const isDisabled = $derived(disabled ?? field?.disabled ?? false);

  /** @type {HTMLButtonElement | undefined} */
  let trigger = $state();
  /** @type {HTMLElement | undefined} */
  let panel = $state();
  /** @type {HTMLElement | undefined} */
  let listEl = $state();
  /** @type {HTMLInputElement | undefined} */
  let searchEl = $state();
  let mode = $state(/** @type {'list' | 'sheet'} */ (untrack(() => (presentation === 'sheet' ? 'sheet' : 'list'))));

  // von Anfang an offen (Muster, eingebettete Wahl): Fassung nach der Oberfläche bestimmen
  $effect(() => {
    if (untrack(() => open) && trigger) mode = decide();
  });
  let query = $state('');
  let active = $state(-1);
  let width = $state(0);

  const selected = $derived(multiple ? (Array.isArray(value) ? value : []) : value === undefined || value === null ? [] : [String(value)]);
  const shown = $derived(
    search && query.trim()
      ? options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()) || o.note?.toLowerCase().includes(query.trim().toLowerCase()))
      : options,
  );
  const display = $derived(
    selected.length ? options.filter((o) => selected.includes(o.value)).map((o) => o.label).join(', ') : '',
  );
  const canCreate = $derived(!!oncreate && (!search || !query.trim() || !options.some((o) => o.label.toLowerCase() === query.trim().toLowerCase())));
  const createText = $derived(search && query.trim() ? `"${query.trim()}" anlegen` : createLabel);

  function decide() {
    if (presentation !== 'auto') return presentation;
    const surface = trigger?.closest('[data-oberflaeche]')?.getAttribute('data-oberflaeche');
    if (surface === 'handy') return 'sheet';
    if (surface === 'rechner' || surface === 'tablet') return 'list';
    return window.matchMedia('(max-width: 599px)').matches ? 'sheet' : 'list';
  }

  const firstEnabled = () => shown.findIndex((o) => !o.disabled);

  function show() {
    if (isDisabled || open) return;
    mode = decide();
    width = trigger?.offsetWidth ?? 0;
    query = '';
    const current = options.findIndex((o) => selected.includes(o.value));
    active = current >= 0 ? current : firstEnabled();
    open = true;
    queueMicrotask(() => (search ? searchEl : listEl)?.focus({ preventScroll: true }));
  }

  function hide(refocus = true) {
    if (!open) return;
    open = false;
    if (refocus) trigger?.focus({ preventScroll: true });
  }

  /** @param {Option} option */
  function pick(option) {
    if (option.disabled) return;
    if (multiple) {
      const next = selected.includes(option.value) ? selected.filter((v) => v !== option.value) : [...selected, option.value];
      value = next;
      onchange?.(next);
      active = shown.indexOf(option);
      return;
    }
    value = option.value;
    onchange?.(option.value);
    hide();
  }

  function create() {
    oncreate?.(query.trim());
    query = '';
  }

  /** @param {number} step */
  function move(step) {
    if (!shown.length) return;
    let next = active;
    for (let i = 0; i < shown.length; i++) {
      next = (next + step + shown.length) % shown.length;
      if (!shown[next].disabled) break;
    }
    active = next;
  }

  let typed = '';
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let typedTimer;
  /** @param {string} key */
  function typeahead(key) {
    typed += key.toLowerCase();
    clearTimeout(typedTimer);
    typedTimer = setTimeout(() => (typed = ''), 700);
    const hit = shown.findIndex((o) => !o.disabled && o.label.toLowerCase().startsWith(typed));
    if (hit >= 0) active = hit;
  }

  /** @param {KeyboardEvent} event */
  function onTriggerKey(event) {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault();
      show();
    }
  }

  /** @param {KeyboardEvent} event @param {boolean} fromSearch */
  function onListKey(event, fromSearch) {
    const key = event.key;
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault();
      move(key === 'ArrowDown' ? 1 : -1);
    } else if (key === 'Home' && !fromSearch) {
      event.preventDefault();
      active = firstEnabled();
    } else if (key === 'End' && !fromSearch) {
      event.preventDefault();
      active = shown.findLastIndex((o) => !o.disabled);
    } else if (key === 'Enter' || (key === ' ' && !fromSearch)) {
      event.preventDefault();
      if (shown[active]) pick(shown[active]);
      else if (fromSearch && canCreate && query.trim()) create();
    } else if (key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      hide();
    } else if (key === 'Tab' && mode === 'list') {
      hide(false);
    } else if (!fromSearch && key.length === 1 && !event.ctrlKey && !event.metaKey) {
      typeahead(key);
    }
  }

  $effect(() => {
    if (!open || inline || mode !== 'list') return;
    return onPointerOutside(() => [trigger, panel], () => hide(false));
  });

  const noop = () => ({});
  const layer = $derived(inline ? noop : topLayer);
  const place = $derived(inline ? noop : keepInViewport);
</script>

{#snippet searchField()}
  <div class="relative grid">
    <Icon name="magnifying-glass" class="pointer-events-none absolute inset-y-0 left-ki-feld-innen-x my-auto h-fit text-ki-icon-klein text-ki-tinte-leise" />
    <input
      bind:this={searchEl}
      bind:value={query}
      type="search"
      role="combobox"
      aria-label={searchLabel}
      aria-controls={listId}
      aria-expanded="true"
      aria-autocomplete="list"
      aria-activedescendant={active >= 0 && shown[active] ? `${listId}-${active}` : undefined}
      placeholder={searchLabel}
      autocomplete="off"
      class={[FIELD_BASE, FIELD_SIZE.md, FIELD_PAD, FIELD_SURFACE.normal, FIELD_BLOCK, 'ki-suche pr-3 pl-ki-suche-vorn']}
      oninput={() => (active = firstEnabled())}
      onkeydown={(e) => onListKey(e, true)}
    />
  </div>
{/snippet}

{#snippet createRow(rows)}
  <button
    type="button"
    class={[
      'ki-taste ki-fokus flex items-center gap-2 rounded-ki-1 px-2 text-left font-semibold text-ki-messing-schrift cursor-pointer hover:bg-ki-papier-tief',
      rows ? 'min-h-ki-haupt' : 'min-h-ki-griff text-ki-klein',
    ]}
    onclick={create}
  >
    <Icon name="plus" class="text-ki-icon-klein" />{createText}
  </button>
{/snippet}

{#snippet applyFooter()}
  <Button variant="primary" size="lg" block onclick={() => hide()}>{applyLabel(selected.length)}</Button>
{/snippet}

{#snippet list(rows)}
  <OptionList
    bind:element={listEl}
    id={listId}
    {label}
    options={shown}
    {selected}
    {active}
    {multiple}
    look={rows ? 'rows' : 'compact'}
    tabindex={search ? undefined : -1}
    onhover={(i) => (active = i)}
    onpick={pick}
    onkeydown={(e) => onListKey(e, false)}
    class="outline-none"
  />
{/snippet}

<button
  bind:this={trigger}
  type="button"
  data-el={search ? 'kiste/combobox' : 'kiste/select'}
  id={triggerId}
  aria-haspopup="listbox"
  aria-expanded={open}
  aria-controls={open ? listId : undefined}
  aria-labelledby={field ? `${field.labelId} ${valueId}` : undefined}
  aria-label={field ? undefined : `${label}: ${display || placeholder}`}
  aria-describedby={[field?.describedby, isDisabled && reason && `grund-${uid}`].filter(Boolean).join(' ') || undefined}
  disabled={isDisabled}
  title={isDisabled && reason ? reason : undefined}
  class={[
    PICKER,
    narrow ? FIELD_NARROW : FIELD_BLOCK,
    PICKER_SURFACE[open ? 'open' : isInvalid ? 'invalid' : tone],
    className,
  ]}
  onclick={() => (open ? hide() : show())}
  onkeydown={onTriggerKey}
>
  <span id={valueId} class={['min-w-0 truncate', !display && 'text-ki-tinte-leise']}>{display || placeholder}</span>
  <Icon name={open ? 'chevron-up' : 'chevron-down'} class={PICKER_ICON} />
</button>
{#if isDisabled && reason}<DisabledReason id="grund-{uid}" text={reason} />{/if}

{#if open}
  {#if mode === 'sheet'}
    <Dialog
      open
      form="blatt"
      title={title ?? label}
      sub={hint}
      preview={inline}
      onclose={() => hide()}
      initial={search ? 'input[type=search]' : '[role=listbox]'}
      footer={multiple ? applyFooter : undefined}
    >
      <div class="grid gap-3">
        {#if search}{@render searchField()}{/if}
        <div class="grid">
          {@render list(true)}
          {#if canCreate}{@render createRow(true)}{/if}
        </div>
      </div>
    </Dialog>
  {:else}
    <div
      bind:this={panel}
      use:layer
      use:place={{ anchor: trigger, axis: 'both', open }}
      class={[LIST_PANEL, inline ? 'relative mt-1 w-full' : 'fixed inset-auto', 'gap-1']}
      style:min-width={inline ? undefined : `${width}px`}
    >
      {#if search}<div class="p-1">{@render searchField()}</div>{/if}
      {@render list(false)}
      {#if canCreate}{@render createRow(false)}{/if}
      <span class={VISUALLY_HIDDEN} aria-live="polite">{shown.length} Treffer</span>
    </div>
  {/if}
{/if}
