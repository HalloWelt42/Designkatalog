<script>
  // mirage/select - Auswahl als natives select (Vorgabe E2): Pfeil des Formular-Plugins rechts, Fläche wie das
  // Eingabefeld. mirage/select-inline: knappe Auswahl im Text (Doku-Versionswahl), gedämpft, beim Überfahren voll.
  import Icon from '../icons/Icon.svelte';
  import { CONTROL_SURFACE, CONTROL_TEXT, CONTROL_SHAPE, INPUT_BOX } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, disabled?: boolean }} Option
   * @type {{
   *   value?: string, options: Option[], placeholder?: string, variant?: 'default' | 'inline', icon?: string,
   *   id?: string, invalid?: boolean, valid?: boolean, disabled?: boolean, describedby?: string, class?: string,
   *   [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    options,
    placeholder,
    variant = 'default',
    icon,
    id,
    invalid = false,
    valid = false,
    disabled = false,
    describedby,
    class: className = '',
    ...rest
  } = $props();
</script>

{#if variant === 'inline'}
  <div
    data-el="mirage/select-inline"
    class={[
      'inline-flex max-w-full items-center gap-1 opacity-60 transition-opacity duration-200 hover:opacity-100 focus-within:rounded-xs focus-within:opacity-100 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-violet-400',
      disabled && 'pointer-events-none opacity-40',
      className,
    ]}
  >
    {#if icon}<Icon name={icon} class="w-4 text-center text-sm" />{/if}
    <select
      bind:value
      {id}
      {disabled}
      aria-describedby={describedby}
      class="-ml-1 min-w-0 max-w-full cursor-pointer border-0 bg-transparent py-0 pr-8 text-base whitespace-nowrap focus:ring-0 sm:text-sm dark:bg-black"
      {...rest}
    >
      {#each options as option (option.value)}
        <option value={option.value} disabled={option.disabled}>{option.label}</option>
      {/each}
    </select>
  </div>
{:else}
  <div data-el="mirage/select" class={['relative block w-full', className]}>
    <select
      bind:value
      {id}
      {disabled}
      aria-invalid={invalid ? 'true' : undefined}
      aria-describedby={describedby}
      data-valid={valid && !invalid ? '' : undefined}
      data-empty={value === '' && placeholder ? '' : undefined}
      class={[CONTROL_SURFACE, CONTROL_SHAPE, CONTROL_TEXT, INPUT_BOX, 'cursor-pointer ps-3 pe-10 data-empty:text-zinc-400 dark:*:bg-mirage dark:data-empty:text-zinc-400']}
      {...rest}
    >
      {#if placeholder}<option value="" disabled>{placeholder}</option>{/if}
      {#each options as option (option.value)}
        <option value={option.value} disabled={option.disabled}>{option.label}</option>
      {/each}
    </select>
  </div>
{/if}
