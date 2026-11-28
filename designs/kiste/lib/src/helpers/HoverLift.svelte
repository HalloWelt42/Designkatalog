<script>
  // kiste/hover-lift - Ersatz für Anheben beim Überfahren (Abschnitt 4: dem Stil fremd). Eine Fläche (Karte, Kachel,
  // Zeile) hebt sich nicht und wirft keinen größeren Schatten: am Rechner liegt sie beim Überfahren eine Papierstufe
  // tiefer (papier, weich, tief), am Handy und Tablet schrumpft sie beim Drücken auf 0,98; bei verringerter Bewegung
  // ohne Übergang und ohne Schrumpf. Mit href ein Verweis, mit onclick eine Taste, sonst eine stille Fläche. Fokus
  // als Messingfläche, nie Ring; gesperrt reagiert nicht. Rand 1 px Papierlinie, ruhender Schatten bleibt.
  import { HOVER_LIFT, HOVER_LIFT_SURFACES, FOCUS } from './classes.js';

  /**
   * @type {{ surface?: 'papier' | 'weich' | 'tief', href?: string, onclick?: (event: MouseEvent) => void,
   *   disabled?: boolean, as?: string, class?: string, children: import('svelte').Snippet, [key: string]: any }}
   */
  let { surface = 'weich', href, onclick, disabled = false, as = 'div', class: className = '', children, ...rest } = $props();

  const tag = $derived(href ? 'a' : onclick ? 'button' : as);
  const interactive = $derived(!!(href || onclick));
</script>

<svelte:element
  this={tag}
  data-el="kiste/hover-lift"
  href={href && !disabled ? href : undefined}
  type={tag === 'button' ? 'button' : undefined}
  disabled={tag === 'button' ? disabled : undefined}
  aria-disabled={href && disabled ? 'true' : undefined}
  {onclick}
  class={[
    'block min-w-0 rounded-ki-2 border border-ki-papier-linie text-start text-inherit no-underline shadow-ki-hub',
    HOVER_LIFT,
    HOVER_LIFT_SURFACES[surface],
    interactive && ['cursor-pointer', FOCUS],
    className,
  ]}
  {...rest}
>
  {@render children()}
</svelte:element>
