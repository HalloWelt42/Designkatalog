<script>
  // dateiregie/placeholder - Platzhalter (Vorgabe 4, ergänzt): Balken in Zeilenhöhe auf --dr-flaeche-2, Ecke 3 px,
  // Breiten 40 bis 90 %, ohne Pulsieren. shape zeilen (nur Balken), tafel (Tafel mit Etikett und Zeilen),
  // liste (Zeilen einer Dateiliste: Haken, Schildchen, Name, Größe). Für Vorleser steht label.
  import { SURFACE } from '../foundations/classes.js';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { PLACEHOLDER_LINE, PLACEHOLDER_HEIGHTS, PLACEHOLDER_WIDTHS } from './classes.js';

  /**
   * @type {{ shape?: 'zeilen' | 'tafel' | 'liste', lines?: (40 | 50 | 60 | 70 | 80 | 90 | 100)[], rows?: number,
   *   size?: 'marke' | 'klein' | 'gross' | 'titel', label?: string, class?: string }}
   */
  let { shape = 'zeilen', lines = [90, 70, 80, 40], rows = 3, size = 'klein', label = 'Inhalt lädt', class: className = '' } = $props();

  const rowWidths = /** @type {const} */ ([70, 50, 80, 60, 90]);
</script>

<div data-el="dateiregie/placeholder" role="status" aria-busy="true" class={['min-w-0', shape === 'tafel' && [SURFACE.tafel, 'grid gap-3 px-4 py-3'], className]}>
  <span class={VISUALLY_HIDDEN}>{label}</span>
  {#if shape === 'liste'}
    <div class="grid" aria-hidden="true">
      {#each Array(rows) as _, i (i)}
        <div class={['grid grid-cols-[1.125rem_4.25rem_minmax(0,1fr)_4rem] items-center gap-3 px-3 py-2.5', i > 0 && 'border-t border-dr-rand']}>
          <span class={[PLACEHOLDER_LINE, 'size-[1.125rem]']}></span>
          <span class={[PLACEHOLDER_LINE, 'h-6']}></span>
          <span class={[PLACEHOLDER_LINE, PLACEHOLDER_HEIGHTS.klein, PLACEHOLDER_WIDTHS[rowWidths[i % rowWidths.length]]]}></span>
          <span class={[PLACEHOLDER_LINE, PLACEHOLDER_HEIGHTS.klein, 'w-full']}></span>
        </div>
      {/each}
    </div>
  {:else}
    <div class="grid gap-2" aria-hidden="true">
      {#if shape === 'tafel'}<span class={[PLACEHOLDER_LINE, PLACEHOLDER_HEIGHTS.marke, PLACEHOLDER_WIDTHS[40], 'mb-1']}></span>{/if}
      {#each lines as width, i (i)}
        <span class={[PLACEHOLDER_LINE, PLACEHOLDER_HEIGHTS[size], PLACEHOLDER_WIDTHS[width]]}></span>
      {/each}
    </div>
  {/if}
</div>
