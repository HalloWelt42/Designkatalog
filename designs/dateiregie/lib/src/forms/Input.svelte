<script>
  // dateiregie/text-input - Eingabefeld (Vorgabe A2): 1 px Rand --dr-rand-feld, Füllung --dr-feld, Ecke 4 px,
  // Höhe 36 px (size sm 28 px für das Namensfeld in der Zeile, lg 44 px). Platzhalter in --dr-text-3.
  // numeric setzt Chakra Petch und nimmt dem Zahlenfeld die Pfeilchen, code die Systemschrift für Pfade und Muster.
  // Fokus: kräftigerer Grund und Rand --dr-rand-stark, kein Akzentrahmen. invalid legt den weichen Gefahrgrund unter
  // (aria-invalid), warning den weichen Warngrund; der Rand bleibt neutral. Gesperrt Rand --dr-rand auf --dr-feld-aus. Breite: volle Breite, außer block={false}.
  import { FIELD_BASE, FIELD_BLOCK, FIELD_SIZES, FIELD_NUMERIC, FIELD_CODE } from './classes.js';

  /**
   * @type {{
   *   value?: string | number, type?: string, size?: 'sm' | 'md' | 'lg', numeric?: boolean, code?: boolean,
   *   invalid?: boolean, warning?: boolean, disabled?: boolean, block?: boolean, ref?: HTMLInputElement | null,
   *   describedby?: string, class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    type = 'text',
    size = 'md',
    numeric = false,
    code = false,
    invalid = false,
    warning = false,
    disabled = false,
    block = true,
    ref = $bindable(null),
    describedby,
    class: className = '',
    ...rest
  } = $props();
</script>

<input
  bind:this={ref}
  bind:value
  data-el="dateiregie/text-input"
  {type}
  {disabled}
  aria-invalid={invalid ? 'true' : undefined}
  data-warn={warning && !invalid ? '' : undefined}
  aria-describedby={describedby}
  class={[FIELD_BASE, FIELD_SIZES[size], (numeric || type === 'number') && FIELD_NUMERIC, code && FIELD_CODE, block && FIELD_BLOCK, className]}
  {...rest}
/>
