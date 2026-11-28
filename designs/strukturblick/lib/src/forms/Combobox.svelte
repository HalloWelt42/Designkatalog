<script>
  import { rolleInBereich } from '../helpers/scroll.js';
  // strukturblick/combobox - Auswahl mit Suche (Abschnitt 4 combobox): Feld (A5) mit Pfeil fa-chevron-down am Ende,
  // darunter die Treffer als schwebende Karte wie die Befehlspalette (D4): getroffene Buchstaben in Akzent unterstrichen
  // (auch verstreut), der Eintrag unter Tastatur oder Zeiger in der Farbe "gewählt" mit Symbol im Akzent, der geltende
  // Wert mit Häkchen. Ohne Treffer "Nichts gefunden.", im Fuß die Trefferzahl.
  // Tastatur: Tippen filtert und öffnet, Pfeile wählen, Enter übernimmt, Escape schließt (zweimal: leert).
  // Beim Verlassen zeigt das Feld wieder den geltenden Wert, eigene Werte gibt es nicht. open ist bindbar.
  import Icon from '../foundations/Icon.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import Input from './Input.svelte';
  import { onPointerOutside } from '../helpers/focus.js';
  import { keepInViewport } from '../helpers/viewport.js';
  import { matchParts, matchScore } from './match.js';
  import { LISTBOX_FLOATING, OPTION_SELECTED, MATCH } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, description?: string, icon?: string, disabled?: boolean }} Option
   * @type {{
   *   options: Option[], value?: string, label: string, placeholder?: string, onchange?: (value: string) => void,
   *   icon?: string, mono?: boolean, invalid?: boolean, disabled?: boolean, id?: string, describedby?: string,
   *   name?: string, open?: boolean, class?: string
   * }}
   */
  let {
    options,
    value = $bindable(''),
    label,
    placeholder = 'Tippen zum Suchen',
    onchange,
    icon,
    mono = false,
    invalid = false,
    disabled = false,
    id,
    describedby,
    name,
    open = $bindable(false),
    class: className = '',
  } = $props();

  const uid = $props.id();
  const listId = `${uid}-liste`;
  const optionId = (/** @type {string} */ v) => `${uid}-${v.replace(/[^a-z0-9-]/gi, '_')}`;

  const selected = $derived(options.find((o) => o.value === value));
  const withIcons = $derived(options.some((o) => o.icon));
  let query = $state('');
  let typed = $state(false);
  let active = $state(initialActive());

  /** Startstelle der Tastatur: der geltende Wert, sonst der erste Treffer */
  function initialActive() {
    return Math.max(0, options.filter((o) => !o.disabled).findIndex((o) => o.value === value));
  }
  /** @type {HTMLInputElement | null} */
  let input = $state(null);
  /** @type {HTMLElement | null} */
  let root = $state(null);

  // Feld zeigt den geltenden Wert, solange niemand tippt
  $effect(() => {
    if (!typed) query = selected?.label ?? '';
  });

  const hits = $derived.by(() => {
    const q = typed ? query : '';
    return options
      .map((option) => ({ option, parts: matchParts(option.label, q) }))
      .filter((h) => h.parts && !h.option.disabled)
      .map((h) => ({ option: h.option, parts: /** @type {{ text: string, hit: boolean }[]} */ (h.parts) }))
      .sort((a, b) => (q ? matchScore(a.parts) - matchScore(b.parts) : 0));
  });

  function show() {
    if (disabled || open) return;
    open = true;
    const at = hits.findIndex((h) => h.option.value === value);
    active = at === -1 ? 0 : at;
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
        onchange?.('');
        query = '';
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
    const hit = hits[active];
    if (open && hit) rolleInBereich(document.getElementById(optionId(hit.option.value)));
  });
</script>

<div bind:this={root} data-el="strukturblick/combobox" class={['relative min-w-0', className]}>
  <Input
    bind:value={query}
    bind:ref={input}
    {id}
    {icon}
    {mono}
    {invalid}
    {disabled}
    {placeholder}
    {describedby}
    role="combobox"
    autocomplete="off"
    {label}
    aria-expanded={open}
    aria-controls={listId}
    aria-autocomplete="list"
    aria-activedescendant={open && hits[active] ? optionId(hits[active].option.value) : undefined}
    {oninput}
    {onkeydown}
    onclick={show}
  >
    {#snippet end()}
      <IconButton
        size="xs"
        variant="quiet"
        icon="chevron-down"
        label={open ? 'Liste schließen' : 'Liste öffnen'}
        tabindex={-1}
        {disabled}
        class="-mr-1.5"
        onclick={() => (open ? hide() : (show(), input?.focus()))}
      />
    {/snippet}
  </Input>
  {#if open}
    <div use:keepInViewport class={LISTBOX_FLOATING}>
      <ul id={listId} role="listbox" aria-label={label} class="m-0 list-none p-0">
        {#each hits as { option, parts }, i (option.value)}
          <!-- Auswahl per Tastatur läuft über das Feld (aria-activedescendant) -->
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <li
            id={optionId(option.value)}
            role="option"
            aria-selected={option.value === value}
            onpointerenter={() => (active = i)}
            onpointerdown={(event) => event.preventDefault()}
            onclick={() => choose(option)}
            class={[
              'grid min-h-(--sb-zeile) cursor-pointer items-center gap-3 px-3 py-1 text-sb-text-1 select-none',
              withIcons ? 'grid-cols-[1.75rem_minmax(0,1fr)_auto]' : 'grid-cols-[minmax(0,1fr)_auto]',
              i === active && OPTION_SELECTED,
            ]}
          >
            {#if withIcons}
              <span class="text-center">
                {#if option.icon}<Icon name={option.icon} class={i === active ? 'text-sb-akzent' : 'text-sb-text-3'} />{/if}
              </span>
            {/if}
            <span class="flex min-w-0 flex-col">
              <span class={['truncate', mono && 'font-sb-mono text-sb-klein']}>
                {#each parts as part, k (k)}{#if part.hit}<b class={MATCH}>{part.text}</b>{:else}{part.text}{/if}{/each}
              </span>
              {#if option.description}<span class="truncate text-sb-klein text-sb-text-3">{option.description}</span>{/if}
            </span>
            <Icon name="check" class={['text-sb-akzent', option.value !== value && 'invisible']} />
          </li>
        {:else}
          <li class="px-3 py-2 text-sb-klein text-sb-text-3">Nichts gefunden.</li>
        {/each}
      </ul>
      <div class="flex items-center px-3 py-1 text-sb-marke text-sb-text-3 sb-linie-oben" aria-live="polite">
        <span class="ml-auto font-sb-mono whitespace-nowrap">{hits.length.toLocaleString('de-DE')} Treffer</span>
      </div>
    </div>
  {/if}
  {#if name}<input type="hidden" {name} {value} />{/if}
</div>
