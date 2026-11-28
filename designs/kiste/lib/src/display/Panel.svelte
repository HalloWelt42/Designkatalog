<script>
  // kiste/panel - Fläche (C12 .r-flaeche) und Karte des Handys (B10 .h-karte): Papier weich, 1 px --ki-papier-linie,
  // ruhender Schatten, Innenrand 16, Lücke 12, einspaltig. title steht als Mono-Beschriftung in Großbuchstaben
  // (gesperrt 0,14em: "Eigenschaften", "Sorte"), actions rechts daneben, footer unten (mt-auto, gleich hohe Flächen in
  // einer Reihe, Lehre 9). Wurzel h-full.
  import { PANEL, PANEL_TITLE } from './classes.js';

  /**
   * @type {{ title?: string, as?: string, class?: string, actions?: import('svelte').Snippet,
   *   footer?: import('svelte').Snippet, children: import('svelte').Snippet }}
   */
  let { title, as = 'section', class: className = '', actions, footer, children } = $props();

  const uid = $props.id();
</script>

<svelte:element this={as} data-el="kiste/panel" aria-labelledby={title ? `flaeche-${uid}` : undefined} class={[PANEL, 'min-w-0', className]}>
  {#if title || actions}
    <div class="flex min-w-0 flex-wrap items-center justify-between gap-2">
      {#if title}<h3 id="flaeche-{uid}" class={[PANEL_TITLE, 'font-ki-code font-normal']}>{title}</h3>{/if}
      {#if actions}<div class="flex flex-wrap items-center gap-2">{@render actions()}</div>{/if}
    </div>
  {/if}
  {@render children()}
  {#if footer}<div class="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-ki-papier-linie pt-3">{@render footer()}</div>{/if}
</svelte:element>
