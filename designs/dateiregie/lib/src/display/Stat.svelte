<script>
  // dateiregie/stat - Kennzahl als Anzeige (Vorgabe B9): Wort klein oben (13 px, Nebentext), Ziffer groß darunter in
  // Chakra Petch 20 px 600. Farbe nach Bedeutung: akzent, gut, warn, gefahr, leise; fehlt ein Wert, steht "-".
  // In einer Reihe (STAT_ROW) sind alle gleich breit und brechen als Ganzes um; die Ziffer bricht nie um.
  import { STAT_BASE, STAT_LABEL, STAT_VALUE, STAT_TONES } from './classes.js';

  /**
   * @type {{ label: string, value?: number | string | null, tone?: 'normal' | 'akzent' | 'gut' | 'warn' | 'gefahr' | 'leise',
   *   class?: string }}
   */
  let { label, value, tone = 'normal', class: className = '' } = $props();

  const text = $derived(value === undefined || value === null || value === '' ? '-' : typeof value === 'number' ? value.toLocaleString('de-DE') : value);
</script>

<div data-el="dateiregie/stat" class={[STAT_BASE, className]}>
  <span class={STAT_LABEL}>{label}</span>
  <b class={[STAT_VALUE, STAT_TONES[tone]]}>{text}</b>
</div>
