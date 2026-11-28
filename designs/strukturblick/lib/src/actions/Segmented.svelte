<script>
  // strukturblick/segmented - Segmentwahl (Vorgabe A4): eingelassene Schiene, genau ein Teil gewählt, der erhaben
  // darin liegt und in der Akzentfarbe leuchtet. Teile mit Symbol, Text, Zahl (Mono), Mono-Text oder Pfeil.
  // iconOnly zeigt nur Symbole (Name als Hinweis), full teilt die Breite (Telefon, size lg), wrap bricht um,
  // scroll rollt ohne Leiste. Ein Teil mit onclose zeigt ein Schließen (offenes Werkzeug).
  // size lg: Teile 40 px sichtbar, Trefferfläche unsichtbar 44 px (auch am Schließen).
  // Tastatur: Pfeile wechseln den Teil sofort, Pos1 und Ende an die Ränder, nur der gewählte Teil in der Tab-Folge.
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from './CloseButton.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { SEGMENT_TRACK, SEGMENT_PART, SEGMENT_SIZES, SEGMENT_IDLE, SEGMENT_ACTIVE, DISABLED, FOCUS_RING_INSET } from './classes.js';
  import { TOUCH_TARGET } from '../helpers/classes.js';

  /**
   * @typedef {{ value: string, label: string, icon?: string, count?: number | string, mono?: boolean, caret?: boolean,
   *   disabled?: boolean, title?: string, onclose?: () => void, closeLabel?: string }} Option
   * @type {{
   *   options: Option[], value?: string, label: string, onchange?: (value: string) => void,
   *   role?: 'radiogroup' | 'tablist', size?: 'md' | 'lg', iconOnly?: boolean, full?: boolean, wrap?: boolean, scroll?: boolean,
   *   class?: string
   * }}
   */
  let {
    options,
    value = $bindable(options[0]?.value),
    label,
    onchange,
    role = 'radiogroup',
    size = 'md',
    iconOnly = false,
    full = false,
    wrap = false,
    scroll = false,
    class: className = '',
  } = $props();

  /** @type {HTMLButtonElement[]} */
  const parts = [];
  const itemRole = $derived(role === 'tablist' ? 'tab' : 'radio');
  const selectedIndex = $derived(Math.max(0, options.findIndex((o) => o.value === value)));

  /** @param {string} next */
  function select(next) {
    if (next === value) return;
    value = next;
    onchange?.(next);
  }

  /** @param {KeyboardEvent} event @param {number} index */
  function onkeydown(event, index) {
    const next = rovingIndex(event, index, options.length, { isDisabled: (i) => !!options[i].disabled, orientation: 'horizontal' });
    if (next === -1) return;
    select(options[next].value);
    parts[next]?.focus();
  }
</script>

<div
  data-el="strukturblick/segmented"
  {role}
  aria-label={label}
  class={[
    SEGMENT_TRACK,
    (full || size === 'lg') && 'flex w-full',
    wrap && 'flex-wrap',
    scroll && 'min-w-0 overflow-x-auto sb-ohne-leiste',
    className,
  ]}
>
  {#each options as option, i (option.value)}
    {@const active = option.value === value}
    {#snippet inner()}
      {#if option.icon}<Icon name={option.icon} />{/if}
      {#if iconOnly && option.icon}
        <span class="sb-nur-vorleser">{option.label}</span>
      {:else}
        <span class={option.mono && 'font-sb-mono'}>{option.label}</span>
      {/if}
      {#if option.count !== undefined}<span class="font-sb-mono">{option.count}</span>{/if}
      {#if option.caret}<Icon name="caret-down" class="text-sb-text-3" />{/if}
    {/snippet}
    {#if option.onclose}
      <span class={['inline-flex items-stretch rounded-sb-teil', active ? SEGMENT_ACTIVE : SEGMENT_IDLE, size === 'lg' && 'flex-1']}>
        <button
          bind:this={parts[i]}
          type="button"
          role={itemRole}
          aria-checked={itemRole === 'radio' ? active : undefined}
          aria-selected={itemRole === 'tab' ? active : undefined}
          tabindex={i === selectedIndex ? 0 : -1}
          disabled={option.disabled}
          title={option.title ?? (iconOnly ? option.label : undefined)}
          onclick={() => select(option.value)}
          onkeydown={(e) => onkeydown(e, i)}
          class={[SEGMENT_PART, SEGMENT_SIZES[size], 'bg-transparent pr-1 text-inherit', FOCUS_RING_INSET, DISABLED]}
        >
          {@render inner()}
        </button>
        <CloseButton size="inline" label={option.closeLabel ?? `${option.label} schließen`} onclick={option.onclose} class={size === 'lg' && TOUCH_TARGET} />
      </span>
    {:else}
      <button
        bind:this={parts[i]}
        type="button"
        role={itemRole}
        aria-checked={itemRole === 'radio' ? active : undefined}
        aria-selected={itemRole === 'tab' ? active : undefined}
        tabindex={i === selectedIndex ? 0 : -1}
        disabled={option.disabled}
        title={option.title ?? (iconOnly ? option.label : undefined)}
        onclick={() => select(option.value)}
        onkeydown={(e) => onkeydown(e, i)}
        class={[SEGMENT_PART, SEGMENT_SIZES[size], active ? SEGMENT_ACTIVE : SEGMENT_IDLE, FOCUS_RING_INSET, DISABLED]}
      >
        {@render inner()}
      </button>
    {/if}
  {/each}
</div>
