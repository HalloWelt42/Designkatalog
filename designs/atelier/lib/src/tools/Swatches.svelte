<script>
  // atelier/swatches - Farbfelder (C9 Tafel Farbfelder, D4 zuletzt genutzt): Raster aus Farbfeldern 26 x 22 mit 2 px
  // Lücke (size zuletzt: 14 x 14 in einer Zeile, die umbricht). Klick setzt die Vordergrundfarbe, Wahltaste-Klick die
  // Hintergrundfarbe (onpick mit "vorn" oder "hinten"); das Feld der aktuellen Farbe trägt den Punkt. Pfeile wandern in
  // beiden Richtungen, nur ein Feld liegt in der Tab-Folge. Leere Liste: ein Satz, was zu tun ist.
  import ColorSwatch from './ColorSwatch.svelte';
  import { QUIET } from '../foundations/classes.js';
  import { roving } from '../helpers/roving.js';
  import { SWATCH_GRID } from './classes.js';

  /**
   * @typedef {{ color: string, name?: string }} Swatch
   * @type {{
   *   swatches: Swatch[], value?: string, label?: string, size?: 'tafel' | 'zuletzt', empty?: string,
   *   onpick?: (color: string, which: 'vorn' | 'hinten') => void, class?: string
   * }}
   */
  let { swatches, value = $bindable(), label = 'Farbfelder', size = 'tafel', empty = 'Noch keine Farbfelder. Im Farbwähler "Zu Farbfeldern" wählen.', onpick, class: className = '' } = $props();
</script>

{#if swatches.length}
  <div
    data-el="atelier/swatches"
    role="toolbar"
    aria-label={label}
    use:roving={{ selector: 'button', orientation: 'both' }}
    class={[size === 'tafel' ? SWATCH_GRID : 'flex flex-wrap gap-at-l2', className]}
  >
    {#each swatches as swatch, i (`${swatch.color}-${i}`)}
      <ColorSwatch
        color={swatch.color}
        name={swatch.name}
        {size}
        selected={value?.toLowerCase() === swatch.color.toLowerCase()}
        onpick={(e) => {
          if (!e.altKey) value = swatch.color;
          onpick?.(swatch.color, e.altKey ? 'hinten' : 'vorn');
        }}
      />
    {/each}
  </div>
{:else}
  <p data-el="atelier/swatches" class={[QUIET, className]}>{empty}</p>
{/if}
