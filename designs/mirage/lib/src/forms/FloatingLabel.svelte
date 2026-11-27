<script>
  // mirage/floating-label - Eingabefeld mit Beschriftung im Feld: in Ruhe mittig wie ein Platzhalter,
  // bei Fokus oder Inhalt rückt sie verkleinert nach oben (200 ms ease-out) und färbt sich violett.
  // Fläche und Zustände wie das Eingabefeld (E4), 56 px hoch.
  import { CONTROL_SURFACE, CONTROL_TEXT, CONTROL_SHAPE } from './classes.js';

  /**
   * @type {{
   *   value?: string, label: string, type?: string, id?: string, invalid?: boolean, valid?: boolean,
   *   disabled?: boolean, describedby?: string, class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    label,
    type = 'text',
    id,
    invalid = false,
    valid = false,
    disabled = false,
    describedby,
    class: className = '',
    ...rest
  } = $props();

  const uid = $props.id();
  const inputId = $derived(id ?? `${uid}-input`);
</script>

<div data-el="mirage/floating-label" class={['relative block w-full', className]}>
  <input
    bind:value
    {type}
    id={inputId}
    {disabled}
    placeholder=" "
    aria-invalid={invalid ? 'true' : undefined}
    aria-describedby={describedby}
    data-valid={valid && !invalid ? '' : undefined}
    class={[CONTROL_SURFACE, CONTROL_SHAPE, CONTROL_TEXT, 'peer h-14 ps-3 pe-3 pt-6 pb-1.5 leading-6']}
    {...rest}
  />
  <label
    for={inputId}
    class={[
      'pointer-events-none absolute start-3 top-4 origin-[0_0] -translate-y-2.5 scale-75 text-base leading-6 text-zinc-500 transition duration-200 ease-out sm:text-sm sm:leading-6 motion-reduce:transition-none',
      'peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100',
      'peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-violet-500',
      'peer-aria-invalid:text-red-500 peer-data-valid:text-emerald-600 peer-disabled:opacity-60',
      'dark:text-zinc-400 dark:peer-focus:text-violet-300 dark:peer-aria-invalid:text-red-400 dark:peer-data-valid:text-emerald-400',
    ]}
  >
    {label}
  </label>
</div>
