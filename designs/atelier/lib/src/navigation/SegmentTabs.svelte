<script>
  // atelier/segmented-tabs - Segment als Reiter (Vorgabe 4 segmented: .be-gruppe, .profilwahl): die Segmentwahl aus
  // actions (role tablist) schaltet zwischen Ansichten darunter, etwa Ansicht Symbole, Liste, Spalten oder Verlauf,
  // Muster, Textur. Gewählt --at-wahl mit Schrift 600, Pfeile wechseln sofort, gesperrte Teile nennen ihren Grund.
  // Die Ansicht steht im Snippet panel(value).
  import Segmented from '../actions/Segmented.svelte';

  /**
   * @type {{
   *   options: { value: string, label: string, icon?: string, count?: number | string, disabled?: boolean, reason?: string }[],
   *   value?: string, label: string, size?: 'sm' | 'md', iconOnly?: boolean, full?: boolean,
   *   onchange?: (value: string) => void, panel: import('svelte').Snippet<[string]>, class?: string, panelClass?: string
   * }}
   */
  let {
    options,
    value = $bindable(options[0]?.value),
    label,
    size = 'sm',
    iconOnly = false,
    full = false,
    onchange,
    panel,
    class: className = '',
    panelClass = '',
  } = $props();

  const current = $derived(options.find((o) => o.value === value)?.label ?? '');
</script>

<div data-el="atelier/segmented-tabs" class={['grid min-w-0 gap-at-l6', className]}>
  <Segmented bind:value {options} {label} role="tablist" {size} {iconOnly} {full} {onchange} />
  <div role="tabpanel" aria-label={current} class={panelClass}>{@render panel(value)}</div>
</div>
