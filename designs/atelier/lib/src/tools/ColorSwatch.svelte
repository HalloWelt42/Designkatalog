<script>
  // atelier/color-swatch - Farbfeld (A9 .be-farbfeld): Farbprobe mit Rand --at-rand und heller Lichtkante innen (eine
  // Kante der Probe, kein Ring um eine Taste). Größen feld 18 x 18 (Optionsleiste, Tafel Eigenschaften), tafel 26 x 22
  // (Tafel Farbfelder), zuletzt 14 x 14 (zuletzt genutzte Farben). Ohne Farbe ist es leer: durchsichtig mit rotem
  // Schrägstrich. Als Knopf öffnet es den Farbwähler (onpick) oder setzt eine Farbe; selected zeigt einen Punkt in der
  // Mitte (Anfasserfarben), der Tastaturfokus ein kleines Quadrat. Name und Hex stehen im Hinweis und für Vorleser.
  import { SWATCH, SWATCH_SIZES, SWATCH_EMPTY, SWATCH_MARK } from './classes.js';

  /**
   * @type {{
   *   color?: string, name?: string, size?: 'feld' | 'tafel' | 'zuletzt', selected?: boolean, static?: boolean,
   *   tabindex?: number, onpick?: (event: MouseEvent) => void, onkeydown?: (event: KeyboardEvent) => void, class?: string,
   *   [key: string]: any
   * }}
   */
  let { color, name, size = 'feld', selected = false, static: still = false, tabindex, onpick, onkeydown, class: className = '', ...rest } = $props();

  const text = $derived(color ? `${name ? `${name}, ` : ''}${color.toUpperCase()}` : (name ?? 'Keine Farbe'));
</script>

{#if still}
  <span
    data-el="atelier/color-swatch"
    role="img"
    aria-label={text}
    title={text}
    class={[SWATCH, SWATCH_SIZES[size], !color && SWATCH_EMPTY, className]}
    style:background-color={color}
    {...rest}
  ></span>
{:else}
  <button
    type="button"
    data-el="atelier/color-swatch"
    aria-label={text}
    aria-pressed={selected}
    title={text}
    {tabindex}
    onclick={onpick}
    {onkeydown}
    class={['group/farbfeld outline-none', SWATCH, SWATCH_SIZES[size], !color && SWATCH_EMPTY, className]}
    style:background-color={color}
    {...rest}
  >
    {#if selected}<span class={SWATCH_MARK}></span>{/if}
    <span class={['pointer-events-none absolute top-1/2 left-1/2 hidden size-at-l4 -translate-1/2 bg-at-anfasser shadow-[0_0_0_1px_var(--at-anfasser-rand)] group-focus-visible/farbfeld:block', selected && 'size-at-l3']}></span>
  </button>
{/if}
