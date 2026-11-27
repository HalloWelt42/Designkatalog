<script>
  // mirage/textarea - mehrzeiliges Feld in der Machart des Eingabefelds (E4), in der Höhe ziehbar.
  // Mit maxlength und counter zählt es die Zeichen; am Limit wird die Zahl rot.
  import { CONTROL_SURFACE, CONTROL_TEXT, CONTROL_SHAPE } from './classes.js';

  /**
   * @type {{
   *   value?: string, id?: string, rows?: number, maxlength?: number, counter?: boolean, invalid?: boolean, valid?: boolean,
   *   disabled?: boolean, describedby?: string, resize?: boolean, class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    id,
    rows = 4,
    maxlength,
    counter = false,
    invalid = false,
    valid = false,
    disabled = false,
    describedby,
    resize = true,
    class: className = '',
    ...rest
  } = $props();

  const uid = $props.id();
  const counterId = `${uid}-counter`;
  const showCounter = $derived(counter && maxlength !== undefined);
  const full = $derived(showCounter && value.length >= /** @type {number} */ (maxlength));
</script>

<div data-el="mirage/textarea" class={['block w-full', className]}>
  <textarea
    bind:value
    {id}
    {rows}
    {maxlength}
    {disabled}
    aria-invalid={invalid ? 'true' : undefined}
    aria-describedby={[describedby, showCounter && counterId].filter(Boolean).join(' ') || undefined}
    data-valid={valid && !invalid ? '' : undefined}
    class={[CONTROL_SURFACE, CONTROL_SHAPE, CONTROL_TEXT, 'min-h-24 py-2 ps-3 pe-3 leading-[1.375rem]', resize ? 'resize-y' : 'resize-none']}
    {...rest}
  ></textarea>
  {#if showCounter}
    <p id={counterId} class={['mt-2 text-end text-xs tabular-nums', full ? 'font-medium text-red-500 dark:text-red-400' : 'text-zinc-500 dark:text-white/60']}>
      {value.length} / {maxlength} Zeichen
    </p>
  {/if}
</div>
