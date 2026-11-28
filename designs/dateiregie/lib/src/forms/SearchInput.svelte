<script>
  // dateiregie/search-input - Suchfeld (Abschnitt 4 search-input): Feld (A2) mit fa-magnifying-glass innen links
  // (--dr-text-3, Feld links 2rem frei), Leeren als stiller kleiner Quadratknopf rechts innen (28 px, im kleinen Feld 20 px), sobald Text da ist.
  // Escape leert ebenfalls. Treffer stehen wahlweise als Zahl vor dem Leeren-Knopf (Chakra Petch, leise).
  // Fokus, Fehler und gesperrt wie das Feld; Höhe 36 px, size sm 28 px oder size lg 44 px (Telefon).
  import Icon from '../foundations/Icon.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import Input from './Input.svelte';

  /**
   * @type {{
   *   value?: string, label?: string, placeholder?: string, size?: 'sm' | 'md' | 'lg', count?: number,
   *   disabled?: boolean, oninput?: (value: string) => void, onclear?: () => void, class?: string, [key: string]: any
   * }}
   */
  let { value = $bindable(''), label = 'Suchen', placeholder = 'Suchen', size = 'md', count, disabled = false, oninput, onclear, class: className = '', ...rest } = $props();

  /** @type {HTMLInputElement | null} */
  let ref = $state(null);

  function clear() {
    value = '';
    oninput?.('');
    onclear?.();
    ref?.focus();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Escape' && value) {
      event.preventDefault();
      clear();
    }
  }

  // Leeren-Knopf je Feldhöhe: 20, 28 oder 36 px; rechts so viel Platz im Feld, dass Text nicht darunter läuft
  const clearSize = $derived(size === 'sm' ? 'xs' : size === 'lg' ? 'md' : 'sm');
  const padRight = $derived(
    value && count !== undefined
      ? size === 'lg' ? 'pr-[5.25rem]' : 'pr-[4.75rem]'
      : value
        ? size === 'lg' ? 'pr-11' : 'pr-9'
        : count !== undefined
          ? 'pr-12'
          : '',
  );
</script>

<div data-el="dateiregie/search-input" role="search" class={['relative min-w-0', className]}>
  <Icon name="magnifying-glass" class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-dr-marke text-dr-text-3" />
  <Input
    bind:ref
    bind:value
    type="search"
    {size}
    {disabled}
    {placeholder}
    aria-label={label}
    autocomplete="off"
    oninput={() => oninput?.(value)}
    {onkeydown}
    class={['pl-8 [&::-webkit-search-cancel-button]:appearance-none', padRight]}
    {...rest}
  />
  <span class="absolute inset-y-0 right-1 flex items-center gap-1">
    {#if count !== undefined}
      <span class="dr-zahl px-1 text-dr-marke whitespace-nowrap text-dr-text-3" aria-live="polite">{count}<span class="dr-nur-vorleser"> Treffer</span></span>
    {/if}
    {#if value && !disabled}
      <IconButton size={clearSize} variant="quiet" icon="xmark" label="Suche leeren" onclick={clear} />
    {/if}
  </span>
</div>
