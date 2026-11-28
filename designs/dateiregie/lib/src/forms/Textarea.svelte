<script>
  // dateiregie/textarea - Textbereich (Vorgabe A2): wie das Eingabefeld, Innenrand 8 px 12 px, Zeilenhöhe 1,4,
  // nur senkrecht ziehbar. rows bestimmt die Höhe; minHeight setzt eine Mindesthöhe in rem (Anweisung 5,5rem).
  // Fokus über den Grund, Fehler und Warnung über den weichen Grund (Rand neutral), gesperrt wie das Feld. Immer volle Breite.
  import { FIELD_BASE, FIELD_BLOCK, TEXTAREA, FIELD_CODE } from './classes.js';

  /**
   * @type {{
   *   value?: string, rows?: number, code?: boolean, invalid?: boolean, warning?: boolean, disabled?: boolean,
   *   ref?: HTMLTextAreaElement | null, describedby?: string, class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    rows = 4,
    code = false,
    invalid = false,
    warning = false,
    disabled = false,
    ref = $bindable(null),
    describedby,
    class: className = '',
    ...rest
  } = $props();
</script>

<textarea
  bind:this={ref}
  bind:value
  data-el="dateiregie/textarea"
  {rows}
  {disabled}
  aria-invalid={invalid ? 'true' : undefined}
  data-warn={warning && !invalid ? '' : undefined}
  aria-describedby={describedby}
  class={[FIELD_BASE, TEXTAREA, FIELD_BLOCK, code && FIELD_CODE, className]}
  {...rest}
></textarea>
