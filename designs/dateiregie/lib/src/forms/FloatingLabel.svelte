<script>
  // dateiregie/floating-label - Beschriftung im Feld (Abschnitt 4 floating-label): dem Stil fremd, daher ohne
  // Bewegung: das Etikett steht immer innen oben (13 px 600 --dr-text-3), das Feld ist 44 px hoch (--dr-h3),
  // der Wert darunter. Fokus, Fehler und gesperrt wie das Eingabefeld; Fehler färbt zusätzlich das Etikett.
  import { FIELD_BASE, FIELD_BLOCK, FIELD_NUMERIC, FIELD_CODE } from './classes.js';

  /**
   * @type {{
   *   value?: string, label: string, type?: string, numeric?: boolean, code?: boolean, invalid?: boolean,
   *   disabled?: boolean, describedby?: string, class?: string, [key: string]: any
   * }}
   */
  let { value = $bindable(''), label, type = 'text', numeric = false, code = false, invalid = false, disabled = false, describedby, class: className = '', ...rest } = $props();
  const uid = $props.id();
</script>

<div data-el="dateiregie/floating-label" class={['relative min-w-0', FIELD_BLOCK, className]}>
  <input
    id="{uid}-feld"
    bind:value
    {type}
    {disabled}
    aria-invalid={invalid ? 'true' : undefined}
    aria-describedby={describedby}
    class={['peer h-dr-h3 px-3 pt-4 pb-0', FIELD_BASE, FIELD_BLOCK, numeric && FIELD_NUMERIC, code && FIELD_CODE]}
    {...rest}
  />
  <label
    for="{uid}-feld"
    class="pointer-events-none absolute top-1 left-3 text-dr-marke font-semibold text-dr-text-3 peer-aria-invalid:text-dr-gefahr"
  >
    {label}
  </label>
</div>
