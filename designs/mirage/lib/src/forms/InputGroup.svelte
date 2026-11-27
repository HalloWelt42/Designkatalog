<script>
  // mirage/input-group - Eingabefeld mit angesetzten Teilen: Vorsatz und Nachsatz als graue Kästen
  // (etwa Adresse oder Einheit) und optional eine angesetzte Taste rechts, alles mit gemeinsamer Kante.
  import Icon from '../icons/Icon.svelte';
  import ButtonSpinner from '../actions/ButtonSpinner.svelte';
  import { CONTROL_SURFACE, CONTROL_TEXT, INPUT_BOX } from './classes.js';

  /**
   * @type {{
   *   value?: string, prefix?: string, suffix?: string, actionLabel?: string, actionIcon?: string,
   *   actionLoading?: boolean, onaction?: () => void, type?: string, id?: string, invalid?: boolean, valid?: boolean,
   *   disabled?: boolean, describedby?: string, class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    prefix,
    suffix,
    actionLabel,
    actionIcon,
    actionLoading = false,
    onaction,
    type = 'text',
    id,
    invalid = false,
    valid = false,
    disabled = false,
    describedby,
    class: className = '',
    ...rest
  } = $props();

  const addon =
    'inline-flex shrink-0 items-center border border-zinc-200 border-b-zinc-300/80 bg-zinc-50 px-3 text-sm whitespace-nowrap text-zinc-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400';
  const hasEnd = $derived(!!suffix || !!actionLabel);
</script>

<div data-el="mirage/input-group" class={['flex w-full rounded-lg shadow-xs dark:shadow-none', disabled && 'opacity-75', className]}>
  {#if prefix}<span class={[addon, 'rounded-s-lg border-e-0']}>{prefix}</span>{/if}
  <input
    bind:value
    {type}
    {id}
    {disabled}
    aria-invalid={invalid ? 'true' : undefined}
    aria-describedby={describedby}
    data-valid={valid && !invalid ? '' : undefined}
    class={[
      CONTROL_SURFACE,
      CONTROL_TEXT,
      INPUT_BOX,
      'relative flex-1 ps-3 pe-3 focus:z-10',
      prefix ? 'rounded-s-none' : 'rounded-s-lg',
      hasEnd ? 'rounded-e-none' : 'rounded-e-lg',
    ]}
    {...rest}
  />
  {#if suffix}<span class={[addon, 'border-s-0', actionLabel ? '' : 'rounded-e-lg']}>{suffix}</span>{/if}
  {#if actionLabel}
    <button
      type="button"
      disabled={disabled || actionLoading}
      aria-busy={actionLoading ? 'true' : undefined}
      onclick={() => onaction?.()}
      class="relative -ms-px inline-flex shrink-0 items-center gap-2 rounded-e-lg border border-zinc-200 border-b-zinc-300/80 bg-zinc-800/5 px-3.5 text-sm font-medium text-zinc-800 transition duration-200 hover:bg-zinc-800/10 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
    >
      {#if actionLoading}
        <ButtonSpinner class="size-3.5" />
      {:else if actionIcon}
        <Icon name={actionIcon} class="text-xs" />
      {/if}
      {actionLabel}
    </button>
  {/if}
</div>
