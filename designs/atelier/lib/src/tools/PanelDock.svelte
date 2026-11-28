<script>
  // atelier/panel-dock - Andockbereich mit Tafelspalte (B9 .wb-dock): links die Symbolleiste eingeklappter Tafeln
  // (34 px, Symbolknöpfe 28 x 26), rechts die Tafelspalte (280 px mal Faktor, bei großer Schrift also breiter) mit
  // Kopf 12 px und Doppelpfeil zum Einklappen; die Tafelgruppen (Panel) stehen darin durch 1 px Lücke auf --at-rand
  // getrennt. Klick auf ein Symbol öffnet seine Tafel schwebend links daneben (Snippet floating, mit Schließen und
  // Esc), der Knopf steht dabei auf --at-wahl. Eingeklappt bleibt nur die Symbolleiste mit dem Pfeil zum Aufklappen
  // oben. Klick daneben schließt die schwebende Tafel. Die Seite rollt nie; jede Tafel rollt in sich.
  // width setzt die Breite der Tafelspalte und floatingWidth die der schwebenden Tafel in px bei Schrift 1 (mal Faktor;
  // Vorgabe 280 und 260); width ist bindbar, etwa für einen Teiler.
  import Icon from '../foundations/Icon.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import { onPointerOutside } from '../helpers/focus.js';
  import { DOCK, DOCK_SYMBOLS, DOCK_COLUMN, DOCK_HEAD, DOCK_HEAD_BUTTON } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, icon: string }} DockSymbol
   * @type {{
   *   symbols?: DockSymbol[], collapsed?: boolean, open?: string, label?: string, width?: number, floatingWidth?: number,
   *   class?: string,
   *   children?: import('svelte').Snippet, floating?: import('svelte').Snippet<[string, () => void]>
   * }}
   */
  let { symbols = [], collapsed = $bindable(false), open = $bindable(''), label = 'Tafeln', width = $bindable(), floatingWidth, class: className = '', children, floating } = $props();

  /** @type {HTMLDivElement | undefined} */
  let bar = $state();
  /** @type {HTMLDivElement | undefined} */
  let float = $state();

  function close() {
    const id = open;
    open = '';
    bar?.querySelector(`[data-tafel="${id}"]`)?.focus();
  }

  $effect(() => {
    if (!open) return;
    return onPointerOutside(() => [bar, float], () => (open = ''));
  });

  /** Breite in px bei Schrift 1 als Maß mal Faktor */
  const scaled = (/** @type {number | undefined} */ px) => (px === undefined ? undefined : `calc(${px / 16}rem * var(--at-faktor))`);

  const top = $derived.by(() => {
    if (!open || !bar) return 0;
    const button = /** @type {HTMLElement | null} */ (bar.querySelector(`[data-tafel="${open}"]`));
    return button ? button.offsetTop : 0;
  });
</script>

<aside data-el="atelier/panel-dock" aria-label={label} class={[DOCK, className]}>
  {#if symbols.length || collapsed}
    <div bind:this={bar} class={DOCK_SYMBOLS} role="toolbar" aria-label="Eingeklappte Tafeln" aria-orientation="vertical">
      {#if collapsed}
        <IconButton size="bar" label="Tafelspalte aufklappen" icon="angles-left" onclick={() => (collapsed = false)} />
      {/if}
      {#each symbols as symbol (symbol.id)}
        <IconButton
          size="bar"
          data-tafel={symbol.id}
          label={`${symbol.label} (aufklappen)`}
          icon={symbol.icon}
          pressed={open === symbol.id}
          aria-expanded={open === symbol.id}
          onclick={() => (open = open === symbol.id ? '' : symbol.id)}
        />
      {/each}
    </div>
  {/if}
  {#if !collapsed}
    <div class={DOCK_COLUMN} style:width={scaled(width)}>
      <div class={DOCK_HEAD}>
        <button type="button" class={DOCK_HEAD_BUTTON} aria-label="Tafeln einklappen" title="Tafeln einklappen" onclick={() => (collapsed = true)}>
          <Icon name="angles-right" />
        </button>
      </div>
      {@render children?.()}
    </div>
  {/if}
  {#if open && floating}
    <div bind:this={float} class="absolute right-full z-40 mr-at-l2 w-[calc(16.25rem*var(--at-faktor))]" style:top="{top}px" style:width={scaled(floatingWidth)}>
      {@render floating(open, close)}
    </div>
  {/if}
</aside>
