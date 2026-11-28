<script>
  import { rolleInBereich } from '../helpers/scroll.js';
  // strukturblick/select - Auswahl, die eine eigene Liste öffnet (Vorgabe E5 .ez-wahl, A2 Auswahlknopf, H2 kleine
  // Aufklappliste). Zwei Formen des Auslösers: choice (erhabene Panelfläche, Knopfhöhe minus 6 px, Pfeil leise am Ende,
  // für Tabellenzellen und Angaben) und button (Standardknopf mit caret-down, für Werkzeugzeilen). Die Liste liegt
  // erhaben auf der Zweitfläche 4 px unter dem Auslöser; Hover leise, Tastatur auf weichem Akzent, der gewählte Eintrag
  // trägt Häkchen und Akzentschrift. Kein natives select.
  // Tastatur: Pfeil ab, auf, Enter und Leertaste öffnen; in der Liste Pfeile, Pos1, Ende, Anfangsbuchstabe,
  // Enter wählt, Escape und Tab schließen. Klick außerhalb schließt. Die Liste bleibt im Fenster; open ist bindbar.
  // size lg ist die Telefonform: Auslöser und Einträge 44 px hoch, Schrift in Grundgröße (nie unter 16 px).
  import Icon from '../foundations/Icon.svelte';
  import Badge from '../display/Badge.svelte';
  import { BUTTON_BASE } from '../actions/classes.js';
  import { onPointerOutside } from '../helpers/focus.js';
  import { keepInViewport } from '../helpers/viewport.js';
  import { LISTBOX, OPTION, OPTION_LG, OPTION_ACTIVE, OPTION_ENABLED, OPTION_DISABLED, FOCUS_RING, MONO } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, description?: string, icon?: string, badge?: string, disabled?: boolean }} Option
   * @type {{
   *   options: Option[], value?: string, label: string, placeholder?: string, onchange?: (value: string) => void,
   *   look?: 'choice' | 'button', icon?: string, mono?: boolean, invalid?: boolean, disabled?: boolean, id?: string,
   *   name?: string, describedby?: string, align?: 'start' | 'end', size?: 'md' | 'lg', open?: boolean, class?: string
   * }}
   */
  let {
    options,
    value = $bindable(''),
    label,
    placeholder = 'Bitte wählen',
    onchange,
    look = 'choice',
    icon,
    mono = false,
    invalid = false,
    disabled = false,
    id,
    name,
    describedby,
    align = 'start',
    size = 'md',
    open = $bindable(false),
    class: className = '',
  } = $props();

  const uid = $props.id();
  const listId = `${uid}-liste`;
  const optionId = (/** @type {number} */ i) => `${uid}-eintrag-${i}`;

  let active = $state(initialActive());
  /** @type {HTMLElement | null} */
  let root = $state(null);
  /** @type {HTMLButtonElement | null} */
  let trigger = $state(null);
  /** @type {HTMLElement | null} */
  let list = $state(null);

  const selected = $derived(options.find((o) => o.value === value));

  /** Startstelle der Tastatur: der gewählte Eintrag, sonst der erste wählbare */
  function initialActive() {
    const current = options.findIndex((o) => o.value === value && !o.disabled);
    return current !== -1 ? current : options.findIndex((o) => !o.disabled);
  }
  const enabled = $derived(options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i !== -1));

  // Höhe und Schrift je Größe: md wie die Vorgabe (choice Knopfhöhe minus 6 px, button Knopfhöhe), lg 44 px
  const sizeCls = $derived(
    size === 'lg'
      ? { trigger: 'min-h-11 text-sb-gross', option: OPTION_LG }
      : { trigger: look === 'choice' ? 'min-h-[calc(var(--sb-knopf-hoehe)-0.375rem)] text-sb-klein' : 'min-h-(--sb-knopf-hoehe) text-sb-klein', option: OPTION },
  );

  const triggerCls = $derived({
    choice: [
      'bg-sb-panel pr-2 pl-3 sb-verlauf sb-druck-flach',
      invalid ? '[box-shadow:var(--sb-kante),inset_0_0_0_1px_var(--sb-fehler)]' : 'sb-lichtkante',
    ],
    button: [
      'bg-sb-panel-2 px-3 sb-verlauf not-disabled:hover:bg-sb-panel sb-druck',
      invalid ? '[box-shadow:var(--sb-kante),inset_0_0_0_1px_var(--sb-fehler)]' : 'sb-knopf-schatten',
    ],
  });

  /** @param {number} [start] */
  function show(start) {
    if (disabled) return;
    open = true;
    active = start ?? initialActive();
    queueMicrotask(() => list?.focus());
  }

  /** @param {boolean} [refocus] */
  function hide(refocus = true) {
    open = false;
    if (refocus) trigger?.focus();
  }

  /** @param {number} i */
  function choose(i) {
    const option = options[i];
    if (!option || option.disabled) return;
    if (option.value !== value) {
      value = option.value;
      onchange?.(option.value);
    }
    hide();
  }

  /** @param {number} step */
  function moveBy(step) {
    const pos = enabled.indexOf(active);
    const next = pos === -1 ? 0 : (pos + step + enabled.length) % enabled.length;
    active = enabled[next] ?? -1;
  }

  /** @param {KeyboardEvent} event */
  function onTriggerKey(event) {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault();
      show(event.key === 'ArrowUp' ? enabled[enabled.length - 1] : undefined);
    }
  }

  /** @param {KeyboardEvent} event */
  function onListKey(event) {
    const key = event.key;
    if (key === 'ArrowDown') moveBy(1);
    else if (key === 'ArrowUp') moveBy(-1);
    else if (key === 'Home') active = enabled[0] ?? -1;
    else if (key === 'End') active = enabled[enabled.length - 1] ?? -1;
    else if (key === 'Enter' || key === ' ') choose(active);
    else if (key === 'Escape') hide();
    else if (key === 'Tab') return hide(false);
    else if (key.length === 1) {
      const letter = key.toLocaleLowerCase('de-DE');
      const after = enabled.filter((i) => i > active).concat(enabled.filter((i) => i <= active));
      const hit = after.find((i) => options[i].label.toLocaleLowerCase('de-DE').startsWith(letter));
      if (hit === undefined) return;
      active = hit;
    } else return;
    event.preventDefault();
  }

  $effect(() => {
    if (!open) return;
    return onPointerOutside(() => [root], () => hide(false));
  });

  $effect(() => {
    if (open && active !== -1) rolleInBereich(document.getElementById(optionId(active)));
  });
</script>

<div bind:this={root} data-el="strukturblick/select" class={['relative inline-flex max-w-full', className]}>
  <button
    bind:this={trigger}
    type="button"
    {id}
    aria-haspopup="listbox"
    aria-expanded={open}
    aria-controls={open ? listId : undefined}
    aria-label="{label}: {selected?.label ?? placeholder}"
    aria-describedby={describedby}
    {disabled}
    onclick={() => (open ? hide() : show())}
    onkeydown={onTriggerKey}
    class={[BUTTON_BASE, triggerCls[look], sizeCls.trigger, 'max-w-full text-sb-text-1', FOCUS_RING, disabled && 'cursor-default opacity-45']}
  >
    {#if icon}<Icon name={icon} />{/if}
    <span class={['min-w-0 truncate', mono && 'font-sb-mono', !selected && 'text-sb-text-3']}>{selected?.label ?? placeholder}</span>
    <Icon name={look === 'button' ? 'caret-down' : 'chevron-down'} class="ml-auto text-sb-marke text-sb-text-3" />
  </button>
  {#if open}
    <ul
      bind:this={list}
      id={listId}
      role="listbox"
      tabindex="-1"
      aria-label={label}
      aria-activedescendant={active !== -1 ? optionId(active) : undefined}
      onkeydown={onListKey}
      use:keepInViewport
      class={['m-0 list-none', LISTBOX, align === 'end' && 'right-0 left-auto']}
    >
      {#each options as option, i (option.value)}
        {@const isSelected = option.value === value}
        <!-- Auswahl per Tastatur läuft über die Liste (aria-activedescendant) -->
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <li
          id={optionId(i)}
          role="option"
          aria-selected={isSelected}
          aria-disabled={option.disabled ? 'true' : undefined}
          onpointerenter={() => !option.disabled && (active = i)}
          onclick={() => choose(i)}
          class={[sizeCls.option, 'whitespace-nowrap', i === active && OPTION_ACTIVE, option.disabled ? OPTION_DISABLED : OPTION_ENABLED]}
        >
          <Icon name="check" fixed class={['text-sb-akzent', !isSelected && 'invisible']} />
          {#if option.icon}<Icon name={option.icon} fixed class="text-sb-text-3" />{/if}
          <span class="flex min-w-0 flex-col py-1">
            <span class={[mono && MONO, isSelected && 'font-semibold text-sb-akzent']}>{option.label}</span>
            {#if option.description}<span class="text-sb-marke text-sb-text-3">{option.description}</span>{/if}
          </span>
          {#if option.badge}<Badge class="ml-auto" font="sans">{option.badge}</Badge>{/if}
        </li>
      {/each}
    </ul>
  {/if}
  {#if name}<input type="hidden" {name} {value} />{/if}
</div>
