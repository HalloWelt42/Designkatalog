<script>
  // dateiregie/action-bar - Aktionsleiste mit Kennzahlen (Vorgabe B9): Tafelfläche mit Ecke 6 px, links die Kennzahlen
  // gleich breit (Wort klein oben, Ziffer groß in Chakra Petch), rechts die Knöpfe, der Primärknopf zuletzt. Reicht
  // die Breite nicht, rücken die Knöpfe in eine eigene Zeile (rechtsbündig) und die Kennzahlen brechen um.
  // note zeigt den Grund gesperrter Knöpfe als kleinen Satz darunter (Vorgabe 7.12). layout telefon (5.3): Kennzahlen
  // im Raster in ganzen Teilen (vier, bei großer Schrift zwei oder eins) mit Ziffer 16 px, darunter die Knöpfe in
  // voller Breite, die bei großer Schrift umbrechen.
  import Stat from './Stat.svelte';
  import { PANEL, STAT_ROW, STAT_GRID, STAT_IN_GRID, ACTION_BAR, ACTION_BAR_BUTTONS, ACTION_BAR_PHONE_BUTTONS } from './classes.js';

  /**
   * @typedef {{ label: string, value?: number | string | null, tone?: 'normal' | 'akzent' | 'gut' | 'warn' | 'gefahr' | 'leise' }} Figure
   * @type {{ stats: Figure[], note?: string, layout?: 'leiste' | 'telefon', label?: string, class?: string,
   *   actions?: import('svelte').Snippet }}
   */
  let { stats, note, layout = 'leiste', label = 'Kennzahlen und Aktionen', class: className = '', actions } = $props();
</script>

<section data-el="dateiregie/action-bar" aria-label={label} class={[PANEL.normal, className]}>
  {#if layout === 'telefon'}
    <div class="grid gap-2 px-3 py-2">
      <div class={STAT_GRID}>
        {#each stats as s (s.label)}<Stat label={s.label} value={s.value} tone={s.tone} class={STAT_IN_GRID} />{/each}
      </div>
      {#if actions}<div class={ACTION_BAR_PHONE_BUTTONS}>{@render actions()}</div>{/if}
      {#if note}<p class="text-dr-marke text-dr-text-2">{note}</p>{/if}
    </div>
  {:else}
    <div class={ACTION_BAR}>
      <div class={STAT_ROW}>
        {#each stats as s (s.label)}<Stat label={s.label} value={s.value} tone={s.tone} />{/each}
      </div>
      {#if actions}<div class={ACTION_BAR_BUTTONS}>{@render actions()}</div>{/if}
      {#if note}<p class="basis-full text-right text-dr-marke text-dr-text-2">{note}</p>{/if}
    </div>
  {/if}
</section>
