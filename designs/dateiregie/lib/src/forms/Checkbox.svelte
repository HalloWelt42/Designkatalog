<script>
  // dateiregie/checkbox - Haken (Vorgabe A4): 18 x 18 px, 1,5 px Rand --dr-rand-stark, Ecke 3 px, Füllung --dr-feld.
  // An: Akzentfläche mit Haken als Bild (Strich --dr-auf-akzent). Teilweise (indeterminate): waagrechter Strich
  // 55 % x 2 px auf Akzent, gesetzt als Eigenschaft. Gesperrt Deckkraft 0,5. Fokus als Fläche (weicher Akzent,
  // an Akzent eine Stufe zur Schrift hin), kein Ring. Ohne sichtbare Beschriftung ist label Pflicht.
  // touch macht die Zelle bei grobem Zeiger zur Tippfläche 44 x 44 (Haken in der Tabelle, 5.2).
  import { CHECKBOX } from './classes.js';
  import { TOUCH_CELL } from '../helpers/classes.js';

  /**
   * @type {{
   *   checked?: boolean, indeterminate?: boolean, label?: string, disabled?: boolean, touch?: boolean,
   *   onchange?: (checked: boolean, event: Event) => void, class?: string, [key: string]: any
   * }}
   */
  let {
    checked = $bindable(false),
    indeterminate = $bindable(false),
    label,
    disabled = false,
    touch = false,
    onchange,
    class: className = '',
    ...rest
  } = $props();
</script>

{#snippet box()}
  <input
    type="checkbox"
    data-el="dateiregie/checkbox"
    bind:checked
    bind:indeterminate
    {disabled}
    aria-label={label}
    onchange={(e) => onchange?.(checked, e)}
    class={[CHECKBOX, className]}
    {...rest}
  />
{/snippet}

{#if touch}
  <label class={TOUCH_CELL}>{@render box()}</label>
{:else}
  {@render box()}
{/if}
