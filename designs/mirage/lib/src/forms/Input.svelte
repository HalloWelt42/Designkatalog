<script>
  // mirage/text-input, mirage/text-input-pill - einzeiliges Eingabefeld.
  // default: Feld der Anmeldung (E4), 40 px hoch, 8 px Rundung; pill: Newsletter-Feld (E1), 12 px Rundung.
  // Zustände: Fokus violett, Fehler rot (aria-invalid), Erfolg smaragd mit Häkchen, lädt mit Ladekreis, gesperrt.
  // Optional ein Symbol am Anfang und eigene Zusätze am Ende (trailing).
  import Icon from '../icons/Icon.svelte';
  import ButtonSpinner from '../actions/ButtonSpinner.svelte';
  import { CONTROL_SURFACE, CONTROL_TEXT, CONTROL_SHAPE, PILL_SURFACE, INPUT_BOX, PILL_BOX, PAD_START, PAD_END, ADORN_START, ADORN_END } from './classes.js';

  /**
   * @type {{
   *   value?: string, type?: string, variant?: 'default' | 'pill', id?: string, icon?: string,
   *   invalid?: boolean, valid?: boolean, loading?: boolean, disabled?: boolean, describedby?: string,
   *   trailing?: import('svelte').Snippet, ref?: HTMLInputElement | null, class?: string, inputClass?: string,
   *   [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    type = 'text',
    variant = 'default',
    id,
    icon,
    invalid = false,
    valid = false,
    loading = false,
    disabled = false,
    describedby,
    trailing,
    ref = $bindable(null),
    class: className = '',
    inputClass = '',
    ...rest
  } = $props();

  const ids = { default: 'mirage/text-input', pill: 'mirage/text-input-pill' };

  const status = $derived(loading ? 'loading' : invalid ? 'invalid' : valid ? 'valid' : null);
  const endCount = $derived((status ? 1 : 0) + (trailing ? 1 : 0));
</script>

<div data-el={ids[variant]} class={['relative block w-full', className]}>
  {#if icon}
    <span class={ADORN_START} aria-hidden="true">
      <Icon name={icon} class="w-4 text-center text-sm" />
    </span>
  {/if}
  <input
    bind:this={ref}
    bind:value
    {type}
    {id}
    {disabled}
    aria-invalid={invalid ? 'true' : undefined}
    aria-describedby={describedby}
    aria-busy={loading ? 'true' : undefined}
    data-valid={valid && !invalid ? '' : undefined}
    class={[
      variant === 'pill' ? PILL_SURFACE : [CONTROL_SURFACE, CONTROL_SHAPE],
      CONTROL_TEXT,
      variant === 'pill' ? PILL_BOX : INPUT_BOX,
      PAD_START[variant][icon ? 1 : 0],
      PAD_END[variant][endCount],
      inputClass,
    ]}
    {...rest}
  />
  {#if endCount}
    <span class={ADORN_END}>
      {#if status === 'loading'}
        <ButtonSpinner class="mx-2 size-4 text-zinc-400" />
      {:else if status === 'invalid'}
        <Icon name="circle-exclamation" class="mx-2 text-sm text-red-500 dark:text-red-400" />
      {:else if status === 'valid'}
        <Icon name="circle-check" class="mx-2 text-sm text-emerald-500 dark:text-emerald-400" />
      {/if}
      {@render trailing?.()}
    </span>
  {/if}
</div>
