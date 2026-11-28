<script>
  // atelier/combobox - Auswahl mit Suche (G7): sieht aus wie das Auswahlfeld (A7), öffnet eine Liste wie das Menü B3
  // mit Suchfeld oben. Tippen filtert (auch nach Beinamen), Pfeile wandern durch die Treffer, Enter wählt, Esc
  // schließt und gibt den Fokus an das Feld zurück, Klick daneben schließt. Zeilen: Haken am gewählten, Wort, rechts
  // ein Zusatz leise; Überfahren und aktiv --at-wahl mit normaler Schrift (Menüs einheitlich). Gruppen mit Kopfzeile,
  // gesperrte Einträge nennen ihren Grund als zweite Zeile. font zeigt einen Namen in seiner eigenen Schrift
  // (Schriftwahl, bejs:35). Ohne Treffer ein Satz, was zu tun ist. Die Liste schwebt in der obersten Ebene am Feld
  // und bleibt im Fenster.
  import Icon from '../foundations/Icon.svelte';
  import Reason from '../helpers/Reason.svelte';
  import SearchInput from './SearchInput.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { onPointerOutside } from '../helpers/focus.js';
  import { keepInViewport, topLayer } from '../helpers/viewport.js';
  import { rolleInBereich } from '../helpers/scroll.js';
  import { HEADLINE, QUIET } from '../foundations/classes.js';
  import { TIP_REASON } from '../helpers/classes.js';
  import {
    SELECT_WRAP,
    SELECT_BASE,
    SELECT_SIZES,
    INPUT_ERROR,
    FIELD_WIDTHS,
    FIELD_DISABLED,
    FIELD_ANCHOR,
    LIST_POPUP,
    LIST_OPTION,
    LIST_OPTION_ACTIVE,
  } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, group?: string, aside?: string, aliases?: string[], font?: string,
   *   disabled?: boolean, reason?: string }} Option
   * @type {{
   *   value?: string, options: Option[], label: string, placeholder?: string, searchPlaceholder?: string, id?: string,
   *   describedby?: string, size?: 'sm' | 'md', width?: 'voll' | 'frei' | 'b80' | 'b100' | 'b120' | 'b150' | 'b200' | 'b240' | 'b320',
   *   error?: string | boolean, disabled?: boolean, reason?: string, onchange?: (value: string) => void, class?: string
   * }}
   */
  let {
    value = $bindable(),
    options,
    label,
    placeholder = 'Bitte wählen',
    searchPlaceholder = 'Suchen',
    id,
    describedby,
    size = 'sm',
    width = 'voll',
    error,
    disabled = false,
    reason,
    onchange,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const listId = `liste-${uid}`;
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  const described = $derived([describedby, lock.attrs['aria-describedby']].filter(Boolean).join(' ') || undefined);
  const selected = $derived(options.find((o) => o.value === value));

  let open = $state(false);
  let query = $state('');
  let active = $state(-1);
  /** @type {HTMLButtonElement | undefined} */
  let trigger = $state();
  /** @type {HTMLDivElement | undefined} */
  let popup = $state();
  /** @type {HTMLInputElement | undefined} */
  let search = $state();
  /** @type {HTMLUListElement | undefined} */
  let list = $state();

  const norm = (/** @type {string} */ t) => t.toLocaleLowerCase('de-DE').normalize('NFD').replace(/[̀-ͯ]/g, '');
  const hits = $derived.by(() => {
    const q = norm(query.trim());
    if (!q) return options;
    return options.filter((o) => [o.label, o.group ?? '', ...(o.aliases ?? [])].some((t) => norm(t).includes(q)));
  });
  const enabled = $derived(hits.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i !== -1));

  function show() {
    if (lock.on) return;
    query = '';
    open = true;
    active = Math.max(0, hits.findIndex((o) => o.value === value));
    queueMicrotask(() => search?.focus());
  }
  function hide(refocus = true) {
    open = false;
    if (refocus) trigger?.focus();
  }
  /** @param {Option} option */
  function choose(option) {
    if (option.disabled) return;
    hide();
    if (option.value === value) return;
    value = option.value;
    onchange?.(option.value);
  }

  $effect(() => {
    if (!open) return;
    return onPointerOutside(() => [trigger, popup], () => hide(false));
  });
  // aktive Zeile im eigenen Rollbereich sichtbar halten
  $effect(() => {
    if (open && active >= 0) rolleInBereich(list?.querySelector(`#${CSS.escape(`${listId}-${active}`)}`), list);
  });
  /** neue Suche: erster wählbarer Treffer aktiv @param {string} q */
  function filter(q) {
    query = q;
    active = enabled[0] ?? -1;
  }

  /** @param {KeyboardEvent} event */
  function triggerKey(event) {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault();
      show();
    }
  }
  /** @param {KeyboardEvent} event */
  function searchKey(event) {
    const pos = enabled.indexOf(active);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!enabled.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      active = enabled[(pos + step + enabled.length) % enabled.length];
    } else if (event.key === 'Home' || event.key === 'End') {
      if (!enabled.length) return;
      event.preventDefault();
      active = event.key === 'Home' ? enabled[0] : enabled[enabled.length - 1];
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (hits[active]) choose(hits[active]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      hide();
    } else if (event.key === 'Tab') {
      hide(false);
    }
  }
</script>

<span class={[FIELD_ANCHOR, FIELD_WIDTHS[width]]}>
  <span class={[SELECT_WRAP, 'w-full', lock.on && FIELD_DISABLED]}>
    <button
      bind:this={trigger}
      type="button"
      data-el="atelier/combobox"
      {id}
      aria-haspopup="listbox"
      aria-expanded={open}
      aria-controls={open ? listId : undefined}
      aria-label={label}
      aria-describedby={described}
      aria-disabled={lock.attrs['aria-disabled']}
      onclick={() => (open ? hide() : show())}
      onkeydown={triggerKey}
      class={[SELECT_BASE, SELECT_SIZES[size], 'flex items-center text-left', open && 'bg-at-flaeche-2', error && INPUT_ERROR, lock.on && 'hover:bg-at-feld', className]}
      style:font-family={selected?.font ? `'${selected.font}', var(--at-schrift)` : undefined}
    >
      <span class={['min-w-0 truncate', !selected && 'text-at-text-3']}>{selected?.label ?? placeholder}</span>
    </button>
  </span>
  {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
</span>

{#if open}
  <div
    bind:this={popup}
    use:topLayer
    use:keepInViewport={{ open, axis: 'both', anchor: trigger }}
    class={LIST_POPUP}
    style:min-width="{Math.max(trigger?.offsetWidth ?? 0, 200)}px"
  >
    <div class="px-at-l6 pb-at-l4">
      <SearchInput
        bind:ref={search}
        bind:value={query}
        label={`${label} durchsuchen`}
        placeholder={searchPlaceholder}
        controls={listId}
        expanded={open}
        activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        oninput={filter}
        onkeydown={searchKey}
      />
    </div>
    <ul bind:this={list} id={listId} role="listbox" aria-label={label} class="m-0 max-h-[calc(15rem*var(--at-faktor))] list-none overflow-y-auto p-0">
      {#each hits as option, i (option.value)}
        {#if option.group && option.group !== hits[i - 1]?.group}
          <li role="presentation" class={[HEADLINE, 'px-at-l12 pt-at-l4 pb-at-l2']}>{option.group}</li>
        {/if}
        <!-- svelte-ignore a11y_click_events_have_key_events (Tastatur läuft über das Suchfeld mit aria-activedescendant) -->
        <li
          id={`${listId}-${i}`}
          role="option"
          aria-selected={option.value === value}
          aria-disabled={option.disabled ? 'true' : undefined}
          onpointermove={() => !option.disabled && (active = i)}
          onclick={() => choose(option)}
          class={[LIST_OPTION, i === active && LIST_OPTION_ACTIVE, option.disabled && 'text-at-text-3']}
        >
          <span class="grid place-items-center text-at-text-2">{#if option.value === value}<Icon name="check" />{/if}</span>
          <span class="min-w-0">
            <span class="block truncate" style:font-family={option.font ? `'${option.font}', var(--at-schrift)` : undefined}>{option.label}</span>
            {#if option.disabled && option.reason}<span class={[TIP_REASON, 'text-at-einheit text-at-text-3']}>{option.reason}</span>{/if}
          </span>
          <span class="at-taste">{option.aside ?? ''}</span>
        </li>
      {/each}
    </ul>
    {#if !hits.length}
      <p class={[QUIET, 'px-at-l12 py-at-l4']} role="status">Keine Treffer für "{query}". Anders schreiben oder Suche leeren.</p>
    {/if}
  </div>
{/if}
