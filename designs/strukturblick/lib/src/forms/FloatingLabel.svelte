<script>
  // strukturblick/floating-label - Beschriftung im Feld (Abschnitt 4 floating-label, stiltreuer Ersatz): eine
  // schwebende Beschriftung ist dem Stil fremd. Statt dessen steht das Etikett fest innen oben links (klein, 600, leise),
  // die Eingabe darunter; das Feld ist Knopfhöhe + 12 px hoch. Ohne Bewegung, auch beim Fokus. Für dichte Formulare,
  // in denen über dem Feld kein Platz ist. Zustände wie das Feld.
  import { FIELD_STATES, FIELD_DISABLED, INPUT_RESET, MONO } from './classes.js';

  /**
   * @type {{
   *   value?: string, label: string, id?: string, type?: string, placeholder?: string, mono?: boolean,
   *   invalid?: boolean, valid?: boolean, disabled?: boolean, describedby?: string, class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    label,
    id: idProp,
    type = 'text',
    placeholder,
    mono = false,
    invalid = false,
    valid = false,
    disabled = false,
    describedby,
    class: className = '',
    ...rest
  } = $props();

  const uid = $props.id();
  const id = $derived(idProp ?? uid);
  const state = $derived(invalid ? 'error' : valid ? 'success' : 'idle');
</script>

<label
  data-el="strukturblick/floating-label"
  for={id}
  class={[
    'flex min-h-[calc(var(--sb-knopf-hoehe)+0.75rem)] min-w-0 cursor-text flex-col justify-center gap-0.5 bg-sb-eingabe px-3 py-1.5 text-sb-gross text-sb-text-1',
    FIELD_STATES[state],
    disabled && FIELD_DISABLED,
    className,
  ]}
>
  <span class="text-sb-marke leading-none font-semibold text-sb-text-3">{label}</span>
  <input
    bind:value
    {id}
    {type}
    {placeholder}
    {disabled}
    aria-invalid={invalid ? 'true' : undefined}
    aria-describedby={describedby}
    class={[INPUT_RESET, 'leading-snug', mono && MONO]}
    {...rest}
  />
</label>
