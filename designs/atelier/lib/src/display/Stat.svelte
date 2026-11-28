<script>
  // atelier/stat - Kennzahl (G8 .at-kennzahl): Ziffer in Chakra Petch 18 px 600 oben, Wort 11 px leise darunter, auf
  // --at-feld mit 1 px Rand. Einheit klein hinter der Ziffer. Farbe nach Bedeutung; fehlt ein Wert, steht "-".
  // In einer Reihe (STAT_ROW) sind alle gleich breit und brechen als Ganzes um; die Ziffer bricht nie um.
  import { STAT_BASE, STAT_VALUE, STAT_LABEL, STAT_TONES } from './classes.js';
  import { UNIT } from '../foundations/classes.js';

  /**
   * @type {{ label: string, value?: number | string | null, unit?: string,
   *   tone?: 'normal' | 'akzent' | 'flieder' | 'gut' | 'warn' | 'gefahr', class?: string }}
   */
  let { label, value, unit, tone = 'normal', class: className = '' } = $props();

  const text = $derived(value === undefined || value === null || value === '' ? '-' : typeof value === 'number' ? value.toLocaleString('de-DE') : value);
</script>

<div data-el="atelier/stat" class={[STAT_BASE, className]}>
  <b class={[STAT_VALUE, STAT_TONES[tone]]}>{text}{#if unit && text !== '-'}<span class={[UNIT, 'font-at font-normal']}>{unit}</span>{/if}</b>
  <span class={STAT_LABEL}>{label}</span>
</div>
