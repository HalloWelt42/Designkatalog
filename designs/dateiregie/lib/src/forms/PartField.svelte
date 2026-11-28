<script>
  // dateiregie/part-field - Teilfeld (Vorgabe D3 .teil): kurze Bezeichnung links in fester Spalte (40 px, 13 px
  // --dr-text-2), Feld daneben, damit mehrere Teilfelder bündig stehen ("ab", "Schritt", "Stellen"). Im Raster in
  // ganzen Teilen senkt es die Mindestbreite auf 6rem (Klasse dr-teil). Zahlenfeld in Chakra Petch ohne Pfeilchen.
  import Input from './Input.svelte';
  import { PART, PART_LABEL } from './classes.js';
  import { RASTER_PART } from '../layout/classes.js';

  /**
   * @type {{
   *   label: string, value?: string | number, type?: string, min?: number, max?: number, invalid?: boolean,
   *   disabled?: boolean, class?: string, [key: string]: any
   * }}
   */
  let { label, value = $bindable(''), type = 'number', invalid = false, disabled = false, class: className = '', ...rest } = $props();
</script>

<label data-el="dateiregie/part-field" class={[PART, RASTER_PART, className]}>
  <span class={PART_LABEL}>{label}</span>
  <Input bind:value {type} {invalid} {disabled} {...rest} />
</label>
