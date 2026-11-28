<script>
  // dateiregie/hover-tint - Hover färbt die Fläche statt Anheben (Abschnitt 4, hover-lift: dem Stil fremd). Ersatz:
  // nichts hebt sich, nichts bekommt Schatten; beim Überfahren wechselt nur der Grund sofort, ohne Übergang (1.13):
  // knopf --dr-flaeche-2 nach --dr-karte-3, eintrag durchsichtig nach --dr-flaeche-2, zeile nach --dr-bereich,
  // tafel (Tafelfläche mit Rand) nach --dr-bereich. Mit href ein Verweis, mit onclick ein Knopf, sonst eine Fläche.
  // Fokus als Fläche (weicher Akzent), nie als Ring; gesperrt reagiert nicht.
  import { FOCUS } from '../helpers/classes.js';

  /**
   * @type {{ recipe?: 'knopf' | 'eintrag' | 'zeile' | 'tafel', href?: string, onclick?: (e: MouseEvent) => void,
   *   disabled?: boolean, class?: string, children: import('svelte').Snippet, [key: string]: any }}
   */
  let { recipe = 'tafel', href, onclick, disabled = false, class: className = '', children, ...rest } = $props();

  const RECIPE = {
    knopf: 'rounded-dr-r2 border border-dr-rand bg-dr-flaeche-2 hover:not-aria-disabled:bg-dr-karte-3',
    eintrag: 'rounded-dr-r2 bg-transparent hover:not-aria-disabled:bg-dr-flaeche-2',
    zeile: 'bg-transparent hover:not-aria-disabled:bg-dr-bereich',
    tafel: 'rounded-dr-r3 border border-dr-rand bg-dr-flaeche shadow-dr-ruhig hover:not-aria-disabled:bg-dr-bereich',
  };
  const tag = $derived(href ? 'a' : onclick ? 'button' : 'div');
</script>

<svelte:element
  this={tag}
  data-el="dateiregie/hover-tint"
  href={href && !disabled ? href : undefined}
  type={tag === 'button' ? 'button' : undefined}
  disabled={tag === 'button' ? disabled : undefined}
  aria-disabled={disabled ? 'true' : undefined}
  onclick={disabled ? undefined : onclick}
  class={[
    'block min-w-0 text-left text-dr-text no-underline',
    RECIPE[recipe],
    tag !== 'div' && ['cursor-pointer', FOCUS],
    disabled && 'cursor-default opacity-50',
    className,
  ]}
  {...rest}
>
  {@render children()}
</svelte:element>
