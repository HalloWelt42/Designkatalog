<script>
  // atelier/search-input - Suchfeld (G7 .at-suche): Rahmen wie das Feld, vorn fa-magnifying-glass 10 px leise,
  // Eingabe, hinten bei Inhalt Löschen (CloseButton 18 x 18), ohne Inhalt das Kürzel leise (⌘F) und mit count die
  // Zahl der Treffer in Chakra Petch. Größen sm 20 px (Tafel, Liste), md 22 px (Optionsleiste), lg 28 px
  // (Befehlssuche G3). Esc leert erst, dann gibt es den Fokus ab. Schreibmarke färbt die Fläche --at-flaeche-2.
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { BARE_INPUT } from '../helpers/classes.js';
  import { FRAME_BASE, FRAME_SIZES, ADDON, FIELD_WIDTHS, FIELD_DISABLED, FIELD_ANCHOR } from './classes.js';

  /**
   * @type {{
   *   value?: string, label?: string, placeholder?: string, shortcut?: string, count?: number, size?: 'sm' | 'md' | 'lg',
   *   width?: 'voll' | 'frei' | 'b80' | 'b100' | 'b120' | 'b150' | 'b200' | 'b240' | 'b320', id?: string, disabled?: boolean, reason?: string,
   *   controls?: string, activedescendant?: string, expanded?: boolean,
   *   oninput?: (value: string) => void, onkeydown?: (event: KeyboardEvent) => void, ref?: HTMLInputElement, class?: string
   * }}
   */
  let {
    value = $bindable(''),
    label = 'Suchen',
    placeholder = 'Suchen',
    shortcut,
    count,
    size = 'sm',
    width = 'voll',
    id,
    disabled = false,
    reason,
    controls,
    activedescendant,
    expanded,
    oninput,
    onkeydown,
    ref = $bindable(),
    class: className = '',
  } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  const pad = { sm: 'gap-at-l4 px-at-l4', md: 'gap-at-l4 px-at-l5', lg: 'gap-at-l6 px-at-l8' };
  const glyph = { sm: 'text-at-reiter', md: 'text-at-reiter', lg: 'text-at-zahl' };

  function clear() {
    value = '';
    oninput?.('');
    ref?.focus();
  }

  /** @param {KeyboardEvent} event */
  function keydown(event) {
    onkeydown?.(event);
    if (event.defaultPrevented) return;
    if (event.key === 'Escape' && value) {
      event.preventDefault();
      event.stopPropagation();
      clear();
    }
  }
</script>

<span class={[FIELD_ANCHOR, FIELD_WIDTHS[width]]}>
  <span data-el="atelier/search-input" class={[FRAME_BASE, FRAME_SIZES[size], pad[size], 'w-full', lock.on && FIELD_DISABLED, className]}>
    <Icon name="magnifying-glass" class={[ADDON, glyph[size]]} />
    <input
      bind:this={ref}
      {id}
      type="search"
      role={controls ? 'combobox' : undefined}
      aria-controls={controls}
      aria-expanded={controls ? !!expanded : undefined}
      aria-autocomplete={controls ? 'list' : undefined}
      aria-activedescendant={activedescendant}
      bind:value
      {placeholder}
      aria-label={label}
      {...lock.attrs}
      readonly={lock.on}
      autocomplete="off"
      spellcheck="false"
      oninput={() => oninput?.(value)}
      onkeydown={keydown}
      class={[BARE_INPUT, 'h-full flex-1 text-at-basis text-at-text placeholder:text-at-text-3 [&::-webkit-search-cancel-button]:appearance-none']}
    />
    {#if count !== undefined && value}
      <span class={[ADDON, 'font-at-zahl text-at-einheit']} aria-live="polite">{count.toLocaleString('de-DE')} Treffer</span>
    {/if}
    {#if value && !lock.on}
      <CloseButton size="xs" label="Suche leeren" onclick={clear} />
    {:else if shortcut}
      <span class={[ADDON, 'at-taste']} aria-hidden="true">{shortcut}</span>
    {/if}
  </span>
  {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
</span>
