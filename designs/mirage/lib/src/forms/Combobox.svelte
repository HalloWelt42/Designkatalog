<script>
  // mirage/combobox - Auswahl mit Suche: Eingabefeld (E4) mit Liste im Dropdown-Panel der Vorlage (A4),
  // markierte Zeile hell limettengrün, dunkel violett; Panel klappt mit 150 ms ease-out aus (3.6).
  // Tastatur: Pfeile wandern durch die Treffer, Eingabe übernimmt, Escape schließt, Pos1/Ende springen.
  import { tick } from 'svelte';
  import Icon from '../icons/Icon.svelte';
  import ButtonSpinner from '../actions/ButtonSpinner.svelte';
  import { panelIn, panelOut } from './transitions.js';
  import {
    CONTROL_SURFACE, CONTROL_TEXT,
    CONTROL_SHAPE,
    INPUT_BOX,
    ADORN_END,
    FIELD_BUTTON,
    PANEL,
    OPTION,
    OPTION_IDLE,
    OPTION_ACTIVE,
  } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, hint?: string, disabled?: boolean }} Option
   * @type {{
   *   value?: string, options: Option[], placeholder?: string, emptyText?: string, id?: string,
   *   invalid?: boolean, valid?: boolean, disabled?: boolean, loading?: boolean, describedby?: string,
   *   onchange?: (value: string) => void, class?: string
   * }}
   */
  let {
    value = $bindable(''),
    options,
    placeholder = 'Suchen oder wählen',
    emptyText = 'Keine Treffer',
    id,
    invalid = false,
    valid = false,
    disabled = false,
    loading = false,
    describedby,
    onchange,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const listId = `${uid}-list`;
  const optionId = (/** @type {number} */ i) => `${uid}-option-${i}`;

  let open = $state(false);
  let active = $state(-1);
  /** @type {HTMLDivElement | null} */
  let root = $state(null);
  /** @type {HTMLUListElement | null} */
  let list = $state(null);

  const selected = $derived(options.find((o) => o.value === value));
  let query = $state('');
  // Anzeige folgt der Wahl, solange niemand tippt
  $effect.pre(() => {
    query = selected?.label ?? '';
  });

  const filtered = $derived.by(() => {
    const q = query.trim().toLowerCase();
    if (!q || q === selected?.label.toLowerCase()) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  });

  async function show() {
    if (disabled) return;
    open = true;
    active = Math.max(0, filtered.findIndex((o) => o.value === value));
    await tick();
    scrollActive();
  }

  function hide() {
    open = false;
    active = -1;
    query = selected?.label ?? '';
  }

  /** @param {Option} option */
  function choose(option) {
    if (option.disabled) return;
    value = option.value;
    query = option.label;
    onchange?.(option.value);
    open = false;
    active = -1;
  }

  function scrollActive() {
    list?.querySelector(`#${CSS.escape(optionId(active))}`)?.scrollIntoView({ block: 'nearest' });
  }

  /** @param {number} step */
  async function move(step) {
    if (!open) return show();
    const n = filtered.length;
    if (!n) return;
    let next = active;
    for (let k = 0; k < n; k++) {
      next = (next + step + n) % n;
      if (!filtered[next].disabled) break;
    }
    active = next;
    await tick();
    scrollActive();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      move(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      move(-1);
    } else if (event.key === 'Home' && open) {
      event.preventDefault();
      active = 0;
    } else if (event.key === 'End' && open) {
      event.preventDefault();
      active = filtered.length - 1;
    } else if (event.key === 'Enter' && open) {
      event.preventDefault();
      if (filtered[active]) choose(filtered[active]);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      hide();
    } else if (event.key === 'Tab' && open) {
      hide();
    }
  }

  function oninput() {
    open = true;
    active = filtered.length ? 0 : -1;
  }

  // Klick außerhalb schließt
  $effect(() => {
    if (!open) return;
    /** @param {PointerEvent} event */
    const outside = (event) => {
      if (root && !root.contains(/** @type {Node} */ (event.target))) hide();
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  });
</script>

<div data-el="mirage/combobox" bind:this={root} class={['relative block w-full', className]}>
  <input
    {id}
    type="text"
    role="combobox"
    autocomplete="off"
    aria-autocomplete="list"
    aria-expanded={open}
    aria-controls={listId}
    aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
    aria-invalid={invalid ? 'true' : undefined}
    aria-describedby={describedby}
    aria-busy={loading ? 'true' : undefined}
    data-valid={valid && !invalid ? '' : undefined}
    {placeholder}
    {disabled}
    bind:value={query}
    onfocus={show}
    onclick={show}
    {oninput}
    {onkeydown}
    class={[CONTROL_SURFACE, CONTROL_SHAPE, CONTROL_TEXT, INPUT_BOX, 'ps-3 pe-10']}
  />
  <span class={ADORN_END}>
    {#if loading}
      <ButtonSpinner class="mx-2 size-4 text-zinc-400" />
    {:else}
      <button
        type="button"
        tabindex="-1"
        class={[FIELD_BUTTON, '-me-1']}
        aria-label={open ? 'Liste schließen' : 'Liste öffnen'}
        {disabled}
        onclick={() => (open ? hide() : show())}
      >
        <span class={['transition duration-200 will-change-transform', open ? 'rotate-180 opacity-50' : 'opacity-30']}>
          <Icon name="chevron-down" class="text-xs text-zinc-800 dark:text-white" />
        </span>
      </button>
    {/if}
  </span>

  {#if open}
    <ul
      bind:this={list}
      id={listId}
      role="listbox"
      in:panelIn
      out:panelOut
      class={[PANEL, 'absolute inset-x-0 top-full z-50 mt-2 flex max-h-64 flex-col gap-1 overflow-y-auto overscroll-contain p-2']}
    >
      {#each filtered as option, i (option.value)}
        {@const isActive = i === active}
        {@const isSelected = option.value === value}
        <!-- Tastatur läuft über das Eingabefeld (Muster Combobox), die Zeile nimmt nur Zeigerklicks an -->
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <li
          id={optionId(i)}
          role="option"
          aria-selected={isSelected}
          aria-disabled={option.disabled ? 'true' : undefined}
          class={[OPTION, isActive ? OPTION_ACTIVE : OPTION_IDLE, option.disabled && 'cursor-not-allowed opacity-50']}
          onpointerdown={(e) => e.preventDefault()}
          onpointermove={() => !option.disabled && (active = i)}
          onclick={() => choose(option)}
        >
          <span class="grid size-4 shrink-0 place-items-center text-zinc-800 dark:text-white">
            {#if isSelected}<Icon name="check" class="text-xs" />{/if}
          </span>
          <span class="grow truncate">
            <span class="font-medium">{option.label}</span>
            {#if option.hint}<span class="ms-1.5 text-xs opacity-60">{option.hint}</span>{/if}
          </span>
        </li>
      {:else}
        <li class="px-3 py-2 text-sm text-zinc-500 dark:text-white/60" role="presentation">{emptyText}</li>
      {/each}
    </ul>
  {/if}
</div>
