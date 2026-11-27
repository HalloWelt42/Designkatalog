<script>
  // mirage/search-input - Suchfeld als Pille: Lupe links, rechts Leeren-Taste sobald Text steht, sonst ein
  // Tastenkürzel-Hinweis; lädt mit Ladekreis. Escape leert, Enter löst onsearch aus, das Kürzel fokussiert.
  import Icon from '../icons/Icon.svelte';
  import ButtonSpinner from '../actions/ButtonSpinner.svelte';
  import { CONTROL_SURFACE, CONTROL_TEXT, INPUT_BOX, ADORN_START, ADORN_END, FIELD_BUTTON } from './classes.js';

  /**
   * @type {{
   *   value?: string, placeholder?: string, label?: string, shortcut?: string, loading?: boolean, disabled?: boolean,
   *   id?: string, describedby?: string, onsearch?: (value: string) => void, class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    placeholder = 'Suchen',
    label = 'Suchen',
    shortcut,
    loading = false,
    disabled = false,
    id,
    describedby,
    onsearch,
    class: className = '',
    ...rest
  } = $props();

  /** @type {HTMLInputElement | null} */
  let input = $state(null);

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Enter') onsearch?.(value);
    if (event.key === 'Escape' && value) {
      event.preventDefault();
      value = '';
    }
  }

  function clear() {
    value = '';
    input?.focus();
  }

  // Strg oder Befehlstaste plus Kürzel springt ins Feld
  $effect(() => {
    if (!shortcut) return;
    /** @param {KeyboardEvent} event */
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === shortcut.toLowerCase()) {
        event.preventDefault();
        input?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
</script>

<div data-el="mirage/search-input" role="search" class={['relative block w-full', className]}>
  <span class={ADORN_START} aria-hidden="true">
    <Icon name="magnifying-glass" class="w-4 text-center text-sm" />
  </span>
  <input
    bind:this={input}
    bind:value
    type="search"
    {id}
    {placeholder}
    {disabled}
    aria-label={label}
    aria-describedby={describedby}
    aria-busy={loading ? 'true' : undefined}
    enterkeyhint="search"
    {onkeydown}
    class={[CONTROL_SURFACE, CONTROL_TEXT, INPUT_BOX, 'pointer-coarse:h-11 rounded-full shadow-xs ps-10 disabled:shadow-none dark:shadow-none [&::-webkit-search-cancel-button]:appearance-none',
      value || loading ? 'pe-12' : shortcut ? 'pe-4 sm:pe-20' : 'pe-4',
    ]}
    {...rest}
  />
  <span class={ADORN_END}>
    {#if loading}
      <ButtonSpinner class="mx-2 size-4 text-zinc-400" />
    {:else if value}
      <button type="button" class={[FIELD_BUTTON, 'rounded-full']} aria-label="Suche leeren" {disabled} onclick={clear}>
        <Icon name="xmark" class="text-sm" />
      </button>
    {:else if shortcut}
      <kbd
        class="me-1.5 hidden rounded-md bg-zinc-800/5 px-1.5 py-0.5 font-sans text-xs text-zinc-500 ring-1 ring-black/5 sm:inline-block dark:bg-white/10 dark:text-zinc-400 dark:ring-white/10"
      >
        Strg {shortcut.toUpperCase()}
      </kbd>
    {/if}
  </span>
</div>
