<script>
  // atelier/slider-row - Reglerzeile (A6 .be-zeile): Beschriftung zum Ziehen (.be-zieh), Schieber und Zahlfeld in
  // festen Spalten je Ort: regler 78 px | Spur | 48 px (in einer Formtabelle die Spalte der Tabelle), farbe 14 | Spur
  // | 40 (Kürzel F, S, H mit farbiger Spur), pinsel 56 | 44, dialog 96 | 48, textur 98 | 54. Ziehen an der
  // Beschriftung ändert den Wert (Umschalt zehnfach, Wahltaste fein), Doppelklick auf Beschriftung oder Schieber setzt
  // die Vorgabe; Schieber und Zahlfeld sind derselbe Wert. Die Beschriftung bricht um statt abgeschnitten zu werden;
  // im schmalen Feld steht sie über Schieber und Zahl (Containerabfrage). Gesperrt mit Grund als Kurzinfo am Feld.
  import Slider from './Slider.svelte';
  import NumberField from '../tools/NumberField.svelte';
  import { zieheWert } from '../tools/zahl.js';
  import { DRAG_LABEL } from '../tools/classes.js';
  import { ROW_BASE, ROW_COLS, ROW_NARROW } from './classes.js';

  /**
   * @type {{
   *   value?: number, label: string, shortLabel?: string, min?: number, max?: number, step?: number, vorgabe?: number,
   *   unit?: string, track?: string, cols?: 'regler' | 'farbe' | 'pinsel' | 'dialog' | 'textur',
   *   disabled?: boolean, reason?: string, onchange?: (value: number) => void, class?: string
   * }}
   */
  let {
    value = $bindable(0),
    label,
    shortLabel,
    min = 0,
    max = 100,
    step = 1,
    vorgabe,
    unit,
    track,
    cols = 'regler',
    disabled = false,
    reason,
    onchange,
    class: className = '',
  } = $props();

  /** @param {number} v */
  function set(v) {
    if (v === value) return;
    value = v;
    onchange?.(v);
  }
</script>

<div data-el="atelier/slider-row" class={[ROW_BASE, ROW_COLS[cols], ROW_NARROW[cols], className]}>
  <span
    class={[DRAG_LABEL, 'whitespace-normal', disabled && 'cursor-default hover:text-at-text-2']}
    title={vorgabe !== undefined ? `${label}: ziehen ändert, Doppelklick setzt zurück` : `${label}: ziehen ändert`}
    use:zieheWert={{ get: () => value, set, min, max, step, vorgabe, disabled }}
    aria-hidden="true">{shortLabel ?? label}</span
  >
  <Slider bind:value {label} {min} {max} {step} {vorgabe} {unit} {track} {disabled} {reason} {onchange} />
  <NumberField bind:value {label} showLabel={false} {unit} {min} {max} {step} {vorgabe} width="voll" {disabled} {onchange} />
</div>
