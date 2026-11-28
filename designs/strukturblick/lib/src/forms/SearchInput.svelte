<script>
  // strukturblick/search-input - Suchfeld (Vorgabe A5 Suche): Lupe vorn, Eingabe, Leeren als kleiner stiller
  // Symbolknopf (.tb-feld-knopf, fa-xmark), sobald etwas drinsteht. Escape leert ebenfalls. Snippet end nimmt
  // Tastenkürzel oder einen Zähler auf. Breite setzt der Aufrufer (Baum 190 px, Ablage 220 px, sonst füllend).
  import Input from './Input.svelte';
  import IconButton from '../actions/IconButton.svelte';

  /**
   * @type {{
   *   value?: string, label?: string, placeholder?: string, size?: 'md' | 'lg', mono?: boolean, disabled?: boolean,
   *   clearLabel?: string, onclear?: () => void, ref?: HTMLInputElement | null, class?: string,
   *   end?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    label = 'Suchen',
    placeholder = 'Suchen',
    size = 'md',
    mono = false,
    disabled = false,
    clearLabel = 'Suche leeren',
    onclear,
    ref = $bindable(null),
    class: className = '',
    end: after,
    ...rest
  } = $props();

  function clear() {
    value = '';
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
</script>

<Input
  kind="search"
  type="search"
  icon="magnifying-glass"
  bind:value
  bind:ref
  {label}
  {placeholder}
  {size}
  {mono}
  {disabled}
  {onkeydown}
  class={className}
  inputClass="[&::-webkit-search-cancel-button]:appearance-none"
  {...rest}
>
  {#snippet end()}
    {#if value && !disabled}
      <IconButton
        size={size === 'lg' ? 'md' : 'xs'}
        variant="quiet"
        icon={size === 'lg' ? 'circle-xmark' : 'xmark'}
        label={clearLabel}
        class="-mr-1.5"
        onclick={clear}
      />
    {/if}
    {@render after?.()}
  {/snippet}
</Input>
