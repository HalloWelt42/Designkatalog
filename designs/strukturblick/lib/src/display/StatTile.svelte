<script>
  // strukturblick/stat - Kennzahl-Kachel (Vorgabe C5, .an-kachel): großer Wert (--kennzahl 600, Ziffern gleicher Breite),
  // Einheit klein und grau, Name darunter. type färbt den Wert in der Typfarbe (Objekte, Listen, Texte).
  // tone setzt eine Zustandsfarbe (Bereinigen: weg, bleibt). Bricht nie mitten im Wert um.
  import { TYPE_TEXT } from '../foundations/classes.js';
  import { STAT_TILE } from './classes.js';

  /**
   * @type {{ value: number | string, unit?: string, label: string, type?: keyof typeof TYPE_TEXT, tone?: 'good' | 'warn' | 'error',
   *   class?: string, children?: import('svelte').Snippet }}
   */
  let { value, unit, label, type, tone, class: className = '', children } = $props();

  const tones = { good: 'text-sb-gut', warn: 'text-sb-warn', error: 'text-sb-fehler' };
  const text = $derived(typeof value === 'number' ? value.toLocaleString('de-DE') : value);
</script>

<div data-el="strukturblick/stat" class={[STAT_TILE, className]}>
  <span class={['text-sb-kennzahl leading-[1.1] font-semibold whitespace-nowrap tabular-nums', type && TYPE_TEXT[type], tone && tones[tone]]}>
    {text}{#if unit}<span class="ml-1 text-sb-klein font-medium text-sb-text-3">{unit}</span>{/if}
  </span>
  <span class="mt-1 text-sb-klein text-sb-text-3">{label}</span>
  {#if children}<div class="mt-auto pt-2">{@render children()}</div>{/if}
</div>
