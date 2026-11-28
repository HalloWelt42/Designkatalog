<script>
  // atelier/text-input - Eingabefeld (A4 be-wert mit Text links, B13 Name, A12 Anweisung): md 22 px mit Ecke 2 px wie
  // input der Optionsleiste, sm 20 px ohne Ecke wie be-wert. --at-feld mit Rand --at-rand, Schreibmarke färbt die
  // Fläche --at-flaeche-2 (nie ein farbiger Rand), Platzhalter leise. error tönt den Grund (G7) und setzt aria-invalid;
  // die Meldung steht im Feld (Field, FormRow) darunter. Gesperrt nur lesbar mit Grund als Kurzinfo, readonly ohne
  // Sperre. width wählt die Breite je Ort (voll, frei, schmal b80 und b100 für Kürzel und Namen, b120 bis b320).
  // ref gibt das Eingabeelement nach außen (bind:ref), etwa für Fokus und Auswahl aus dem Programm.
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { INPUT_BASE, INPUT_SIZES, INPUT_ERROR, FIELD_WIDTHS, FIELD_DISABLED, FIELD_ANCHOR } from './classes.js';

  /**
   * @type {{
   *   value?: string, type?: 'text' | 'email' | 'url' | 'tel' | 'password', size?: 'md' | 'sm',
   *   width?: 'voll' | 'frei' | 'b80' | 'b100' | 'b120' | 'b150' | 'b200' | 'b240' | 'b320', placeholder?: string, id?: string, label?: string,
   *   ref?: HTMLInputElement,
   *   describedby?: string, error?: string | boolean, disabled?: boolean, reason?: string, readonly?: boolean,
   *   numeric?: boolean, oninput?: (value: string) => void, onchange?: (value: string) => void, class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    type = 'text',
    size = 'md',
    width = 'voll',
    placeholder,
    id,
    label,
    describedby,
    error,
    disabled = false,
    reason,
    readonly = false,
    numeric = false,
    oninput,
    onchange,
    ref = $bindable(),
    class: className = '',
    ...rest
  } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  const described = $derived([describedby, lock.attrs['aria-describedby']].filter(Boolean).join(' ') || undefined);
</script>

<span class={[FIELD_ANCHOR, FIELD_WIDTHS[width]]}>
  <input
    bind:this={ref}
    data-el="atelier/text-input"
    {id}
    {type}
    bind:value
    {placeholder}
    aria-label={label}
    aria-describedby={described}
    aria-invalid={error ? 'true' : undefined}
    aria-disabled={lock.attrs['aria-disabled']}
    readonly={readonly || lock.on}
    autocomplete="off"
    oninput={() => oninput?.(value)}
    onchange={() => onchange?.(value)}
    class={[INPUT_BASE, INPUT_SIZES[size], 'w-full', numeric && 'font-at-zahl tabular-nums', error && INPUT_ERROR, lock.on && FIELD_DISABLED, className]}
    {...rest}
  />
  {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
</span>
