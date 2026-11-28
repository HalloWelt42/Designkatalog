<script>
  // Einzelwahl aus mehreren (Vorgabe A9, A10) in fünf Formen, genau eine gewählt, role radiogroup:
  //   strukturblick/radio-group   look core:   Kernwahl mit Text, untereinander oder nebeneinander
  //   strukturblick/choice-list   look list:   Wahlgruppe in einer Mulde (.wz-wahl-gruppe), gewählt erhaben,
  //                                            Symbol fa-circle-dot oder freier Kreis, Titel mit Erklärung
  //   strukturblick/choice-cards  look cards:  Auswahlkarten (.vw-wahl), Haken in der Rolle des Optionsfelds,
  //                                            Name mit Info, rechts Zustand (meta oder Snippet aside), gewählt Creme
  //   strukturblick/choice-method look method: Verfahrenswahl (.br-verfahren), drei Spalten, in Ruhe eingelassen,
  //                                            gewählt erhaben; unter 680 px Feldbreite eine Spalte
  //   strukturblick/choice-task   look task:   Aufgabenwahl (.ez-aufgaben), Schiene wie die Segmentwahl, Teile
  //                                            zweizeilig, gewählt erhaben mit leuchtendem Titel
  // Tastatur: Pfeile wechseln sofort zur nächsten wählbaren Stelle, Pos1 und Ende an die Ränder; nur die gewählte
  // Stelle liegt in der Tab-Folge. Gesperrte Einträge werden übersprungen.
  import Icon from '../foundations/Icon.svelte';
  import Badge from '../display/Badge.svelte';
  import Radio from './Radio.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { DISABLED } from '../actions/classes.js';
  import { CHOICE_LABEL, CHECK_BOX, CHECK_STATES, FOCUS_RING, FOCUS_RING_INSET } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, description?: string, icon?: string, meta?: string,
   *   badge?: string, badgeTone?: 'accent' | 'second' | 'good' | 'warn' | 'error' | 'null', disabled?: boolean }} Option
   * @type {{
   *   options: Option[], value?: string, label: string, onchange?: (value: string) => void,
   *   look?: 'core' | 'list' | 'cards' | 'method' | 'task', orientation?: 'vertical' | 'horizontal',
   *   invalid?: boolean, describedby?: string, name?: string, class?: string,
   *   aside?: import('svelte').Snippet<[Option, boolean]>
   * }}
   */
  let {
    options,
    value = $bindable(options[0]?.value),
    label,
    onchange,
    look = 'core',
    orientation = 'vertical',
    invalid = false,
    describedby,
    name,
    class: className = '',
    aside,
  } = $props();

  const ids = {
    core: 'strukturblick/radio-group',
    list: 'strukturblick/choice-list',
    cards: 'strukturblick/choice-cards',
    method: 'strukturblick/choice-method',
    task: 'strukturblick/choice-task',
  };

  const groupCls = $derived({
    core: orientation === 'horizontal' ? 'flex flex-wrap items-center gap-x-5 gap-y-2' : 'flex flex-col items-start gap-2',
    list: 'flex flex-col gap-0.5 bg-sb-mulde p-[3px] sb-mulde',
    cards: 'flex flex-col gap-2',
    method: 'grid grid-cols-1 gap-2 @[42.5rem]:grid-cols-3',
    task: 'flex flex-wrap gap-[3px] rounded-sb-knopf bg-sb-mulde p-[3px] sb-mulde',
  });

  const itemCls = {
    core: [CHOICE_LABEL, FOCUS_RING],
    list: 'flex items-start gap-2 border-0 px-3 py-2 text-left cursor-pointer',
    cards:
      'grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 border-0 p-3 text-left text-sb-text-1 cursor-pointer sb-erhaben-flach',
    method: 'flex h-full flex-col gap-1 border-0 px-3 py-2 text-left cursor-pointer',
    task: 'flex min-w-0 flex-[1_1_11em] flex-col gap-0.5 rounded-sb-teil border-0 px-3 py-2 text-left cursor-pointer',
  };

  const activeCls = {
    core: '',
    list: 'bg-sb-panel sb-erhaben text-sb-text-1',
    cards: 'bg-sb-gewaehlt',
    method: 'bg-sb-panel-2 sb-erhaben text-sb-text-1',
    task: 'bg-sb-panel sb-erhaben text-sb-text-1',
  };

  const idleCls = {
    core: '',
    list: 'bg-transparent text-sb-text-2 not-disabled:hover:text-sb-text-1',
    cards: 'bg-sb-panel-2 not-disabled:hover:bg-sb-panel',
    method: 'bg-sb-mulde sb-mulde text-sb-text-2 not-disabled:hover:text-sb-text-1',
    task: 'bg-transparent text-sb-text-2 not-disabled:hover:text-sb-text-1',
  };

  /** @type {HTMLButtonElement[]} */
  const items = [];
  const selectedIndex = $derived(Math.max(0, options.findIndex((o) => o.value === value)));

  /** @param {string} next */
  function select(next) {
    if (next === value) return;
    value = next;
    onchange?.(next);
  }

  /** @param {KeyboardEvent} event @param {number} index */
  function onkeydown(event, index) {
    const next = rovingIndex(event, index, options.length, { isDisabled: (i) => !!options[i].disabled });
    if (next === -1) return;
    select(options[next].value);
    items[next]?.focus();
  }
</script>

<div data-el={ids[look]} class={['min-w-0', look === 'method' && '@container', className]}>
  <div
    role="radiogroup"
    aria-label={label}
    aria-invalid={invalid ? 'true' : undefined}
    aria-describedby={describedby}
    class={groupCls[look]}
  >
    {#each options as option, i (option.value)}
      {@const active = option.value === value}
      <button
        bind:this={items[i]}
        type="button"
        role="radio"
        aria-checked={active}
        tabindex={i === selectedIndex ? 0 : -1}
        disabled={option.disabled}
        onclick={() => select(option.value)}
        onkeydown={(e) => onkeydown(e, i)}
        class={[itemCls[look], active ? activeCls[look] : idleCls[look], look !== 'core' && FOCUS_RING_INSET, DISABLED]}
      >
        {#if look === 'core'}
          <Radio checked={active} {invalid} hover={!option.disabled} class="mt-px self-start" />
          <span class="flex min-w-0 flex-col">
            <span>{option.label}</span>
            {#if option.description}<span class="text-sb-marke whitespace-normal text-sb-text-3">{option.description}</span>{/if}
          </span>
        {:else if look === 'list'}
          <Icon
            name={active ? 'circle-dot' : 'circle'}
            variant={active ? 'solid' : 'regular'}
            class={['mt-[0.2em] shrink-0', active ? 'text-sb-akzent' : 'text-sb-text-3']}
          />
          <span class="flex min-w-0 flex-col">
            <span class="font-semibold">{option.label}</span>
            {#if option.description}<span class="text-sb-klein text-sb-text-3">{option.description}</span>{/if}
          </span>
        {:else if look === 'cards'}
          {#if option.icon}
            <Icon name={option.icon} fixed class={active ? 'text-sb-akzent' : 'text-sb-text-3'} />
          {:else}
            <span class={[CHECK_BOX, CHECK_STATES[active ? 'on' : 'off']]}><Icon name="check" /></span>
          {/if}
          <span class="min-w-0">
            <span class={['block font-semibold', active && 'text-sb-akzent']}>{option.label}</span>
            {#if option.description}<span class="block text-sb-klein text-sb-text-3">{option.description}</span>{/if}
          </span>
          <span class="flex items-center gap-2 text-sb-klein whitespace-nowrap text-sb-text-2">
            {#if aside}{@render aside(option, active)}{:else if option.meta}{option.meta}{/if}
          </span>
        {:else if look === 'method'}
          <span class="flex items-center gap-2 font-semibold">
            <span class={[CHECK_BOX, CHECK_STATES[active ? 'on' : 'off']]}><Icon name="check" /></span>
            <strong class={['font-semibold', active ? 'text-sb-akzent' : 'text-sb-text-1']}>{option.label}</strong>
            {#if option.badge}<Badge tone={option.badgeTone ?? 'warn'} class="ml-auto">{option.badge}</Badge>{/if}
          </span>
          {#if option.description}<span class="text-sb-klein">{option.description}</span>{/if}
        {:else}
          <strong class={['flex items-center gap-2 text-sb-klein font-semibold', active && 'text-sb-akzent sb-schein-text']}>
            {#if option.icon}<Icon name={option.icon} />{/if}{option.label}
          </strong>
          {#if option.description}<span class="text-sb-marke text-sb-text-3">{option.description}</span>{/if}
        {/if}
      </button>
    {/each}
  </div>
  {#if name}<input type="hidden" {name} {value} />{/if}
</div>
