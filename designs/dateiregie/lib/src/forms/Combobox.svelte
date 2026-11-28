<script>
  // dateiregie/combobox - Auswahl mit Suche (Abschnitt 4 combobox): Feld (A2) mit dem flachen Pfeil der Auswahl;
  // Tippen filtert, darunter die Treffer als schwebende Tafel (--dr-flaeche, Rand, Ecke 6 px, schwebender Schatten,
  // Innenrand 4 px). Einträge 36 px wie .eintrag, getroffene Buchstaben 600 in --dr-text, der Eintrag unter Tastatur
  // oder Zeiger auf --dr-flaeche-2, der geltende Wert auf weichem Akzent mit Haken. Ohne Treffer "Nichts gefunden.".
  // Tastatur: Pfeile wählen und öffnen, Enter übernimmt, Escape schließt (zweimal: leert), Tab schließt.
  // Beim Verlassen zeigt das Feld wieder den geltenden Wert. Die Liste bleibt im sichtbaren Bereich (keepInViewport).
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import Input from './Input.svelte';
  import { onPointerOutside } from '../helpers/focus.js';
  import { keepInViewport } from '../helpers/viewport.js';
  import { rolleInBereich } from '../helpers/scroll.js';
  import { SELECT, FLOATING, OPTION, OPTION_ACTIVE, OPTION_SELECTED } from './classes.js';
  import { trefferTeile } from './suche.js';

  /**
   * @typedef {{ value: string, label: string, icon?: string, count?: number, disabled?: boolean }} Option
   * @type {{
   *   options: Option[], value?: string, label: string, placeholder?: string, onchange?: (value: string) => void,
   *   invalid?: boolean, disabled?: boolean, id?: string, describedby?: string, open?: boolean, class?: string
   * }}
   */
  let {
    options,
    value = $bindable(''),
    label,
    placeholder = 'Tippen zum Suchen',
    onchange,
    invalid = false,
    disabled = false,
    id,
    describedby,
    open = $bindable(false),
    class: className = '',
  } = $props();

  const uid = $props.id();
  const listId = uid + '-liste';
  const optionId = (/** @type {number} */ i) => uid + '-eintrag-' + i;

  const selected = $derived(options.find((o) => o.value === value));
  let query = $state('');
  let typed = $state(false);
  let active = $state(0);
  /** @type {HTMLInputElement | null} */
  let input = $state(null);
  /** @type {HTMLElement | null} */
  let root = $state(null);

  $effect(() => {
    if (!typed) query = selected?.label ?? '';
  });

  const hits = $derived(
    options
      .filter((o) => !o.disabled)
      .map((option) => ({ option, parts: trefferTeile(option.label, typed ? query : '') }))
      .filter((h) => h.parts !== null),
  );

  function show() {
    if (disabled || open) return;
    open = true;
    active = Math.max(0, hits.findIndex((h) => h.option.value === value));
  }

  function hide() {
    open = false;
    typed = false;
    query = selected?.label ?? '';
  }

  /** @param {Option} option */
  function choose(option) {
    if (option.value !== value) {
      value = option.value;
      onchange?.(option.value);
    }
    typed = false;
    open = false;
    query = option.label;
    input?.focus();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    const count = hits.length;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) return show();
      if (count) active = (active + (event.key === 'ArrowDown' ? 1 : -1) + count) % count;
    } else if (event.key === 'Enter' && open) {
      event.preventDefault();
      if (hits[active]) choose(hits[active].option);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      if (open) hide();
      else if (value) {
        value = '';
        query = '';
        onchange?.('');
      }
    } else if (event.key === 'Tab' && open) {
      hide();
    }
  }

  function oninput() {
    typed = true;
    active = 0;
    open = true;
  }

  $effect(() => {
    if (!open) return;
    return onPointerOutside(() => [root], hide);
  });

  $effect(() => {
    if (open && hits[active]) rolleInBereich(document.getElementById(optionId(active)));
  });
</script>

<div bind:this={root} data-el="dateiregie/combobox" class={['relative min-w-0', className]}>
  <Input
    bind:value={query}
    bind:ref={input}
    {id}
    {invalid}
    {disabled}
    {placeholder}
    {describedby}
    role="combobox"
    autocomplete="off"
    aria-label={id ? undefined : label}
    aria-expanded={open}
    aria-controls={listId}
    aria-autocomplete="list"
    aria-activedescendant={open && hits[active] ? optionId(active) : undefined}
    class={SELECT}
    {oninput}
    {onkeydown}
    onclick={show}
  />
  {#if open}
    <div use:keepInViewport class={[FLOATING, 'right-0 max-h-72 overflow-y-auto']}>
      <ul id={listId} role="listbox" aria-label={label} class="m-0 grid list-none gap-0.5 p-0">
        {#each hits as { option, parts }, i (option.value)}
          {@const current = option.value === value}
          <!-- Auswahl per Tastatur läuft über das Feld (aria-activedescendant) -->
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <li
            id={optionId(i)}
            role="option"
            aria-selected={current}
            onpointerenter={() => (active = i)}
            onpointerdown={(event) => event.preventDefault()}
            onclick={() => choose(option)}
            class={[OPTION, current ? OPTION_SELECTED : i === active ? OPTION_ACTIVE : 'text-dr-text', current && i === active && 'bg-dr-akzent-weich-2']}
          >
            {#if option.icon}<Icon name={option.icon} fixed class={current ? 'text-dr-akzent' : 'text-dr-ordner'} />{/if}
            <span class="min-w-0 flex-1 truncate">
              {#each parts ?? [] as part, k (k)}{#if part.hit}<b class="font-semibold text-dr-text">{part.text}</b>{:else}{part.text}{/if}{/each}
            </span>
            {#if option.count !== undefined}<Counter value={option.count} tone="leise" />{/if}
            <Icon name="check" class={current ? 'text-dr-akzent' : 'invisible'} />
          </li>
        {:else}
          <li class="px-2 py-2 text-dr-klein text-dr-text-3">Nichts gefunden.</li>
        {/each}
      </ul>
    </div>
  {/if}
</div>
