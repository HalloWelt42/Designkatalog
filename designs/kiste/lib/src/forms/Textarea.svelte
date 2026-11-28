<script>
  // kiste/textarea - Textbereich (B3 textarea.h-eingabe, C3 textarea.r-eingabe): Telefon mindestens 96 hoch und fest,
  // Rechner mindestens 84 und senkrecht ziehbar. Länge mit Zähler über das Feld (checkLength: "14 von 20 Zeichen").
  // Fokus und Fehler wie das Eingabefeld, nur über den Feldgrund.
  import { getField } from './context.js';
  import { FIELD_BASE, FIELD_INSET, FIELD_AREA, FIELD_BLOCK, fieldSurface } from './classes.js';

  /**
   * @type {{ value?: string, rows?: number, invalid?: boolean, disabled?: boolean, id?: string, class?: string, [key: string]: any }}
   */
  let { value = $bindable(''), rows = 3, invalid, disabled, id, class: className = '', ...rest } = $props();

  const field = getField();
  const isInvalid = $derived(invalid ?? field?.invalid ?? false);
  const isDisabled = $derived(disabled ?? field?.disabled ?? false);
</script>

<textarea
  bind:value
  data-el="kiste/textarea"
  {rows}
  id={id ?? field?.id}
  aria-describedby={field?.describedby}
  aria-invalid={isInvalid || undefined}
  disabled={isDisabled}
  class={[FIELD_BASE, FIELD_INSET.normal, FIELD_AREA, fieldSurface({ invalid: isInvalid }), FIELD_BLOCK, className]}
  {...rest}
></textarea>
