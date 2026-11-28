<script>
  // dateiregie/progress - Balken (Vorgabe B10, .balken): 6 px hoch, Grund --dr-flaeche-2, Füllung Akzent, Ecke 3 px.
  // Bestimmt mit value in Prozent (ohne Übergang) oder unbestimmt ohne value: ein Stück von 30 % läuft durch;
  // bei reduzierter Bewegung steht es still, voll breit und blass (Festlegung 7.9). width full füllt das Feld,
  // status ist 144 px wie in der Statuszeile. showValue zeigt die Zahl daneben in Chakra Petch.
  import { BAR_TRACK, BAR_FILL, BAR_TONES, BAR_RUNNING, BAR_WIDTHS } from './classes.js';

  /**
   * @type {{ value?: number | null, label: string, tone?: 'akzent' | 'gut' | 'warn' | 'gefahr' | 'info',
   *   width?: 'full' | 'status', showValue?: boolean, class?: string }}
   */
  let { value = null, label, tone = 'akzent', width = 'full', showValue = false, class: className = '' } = $props();

  const known = $derived(typeof value === 'number' && Number.isFinite(value));
  const percent = $derived(known ? Math.min(100, Math.max(0, Math.round(/** @type {number} */ (value)))) : 0);
</script>

<span data-el="dateiregie/progress" class={[width === 'full' ? 'flex w-full' : 'inline-flex', 'min-w-0 items-center gap-2', className]}>
  <span
    role="progressbar"
    aria-label={label}
    aria-valuemin={known ? 0 : undefined}
    aria-valuemax={known ? 100 : undefined}
    aria-valuenow={known ? percent : undefined}
    class={[BAR_TRACK, BAR_WIDTHS[width], width === 'full' && 'min-w-0 flex-1']}
  >
    {#if known}
      <span class={[BAR_FILL, BAR_TONES[tone]]} style:width="{percent}%"></span>
    {:else}
      <span class={[BAR_FILL, BAR_TONES[tone], BAR_RUNNING]}></span>
    {/if}
  </span>
  {#if showValue}<span class="dr-zahl w-10 shrink-0 text-right text-dr-marke text-dr-text-2 whitespace-nowrap">{known ? `${percent} %` : '-'}</span>{/if}
</span>
