<script>
  // strukturblick/tabs - Reiter mit Tafel (Einstellungsbereiche, Vorgabe G4): Segmentwahl als Reiterleiste, darunter
  // die Tafel des gewählten Bereichs (erhaben, 16 px Innenrand). Pfeile wechseln den Bereich sofort, nur der
  // gewählte Reiter liegt in der Tab-Folge; die Tafel ist mit dem Namen des Bereichs beschriftet.
  // Snippet panel bekommt den gewählten Wert; end steht rechts neben den Reitern (etwa die Adresse des Bereichs).
  // size lg ist die Telefonform: Reiter wie die Segmentwahl lg (40 px sichtbar, 44 px Trefferfläche), sie teilen
  // sich die Breite und rollen, wenn sie nicht passen.
  import Segmented from '../actions/Segmented.svelte';

  /**
   * @typedef {{ value: string, label: string, icon?: string, count?: number | string, disabled?: boolean }} Tab
   * @type {{
   *   options: Tab[], value?: string, label: string, onchange?: (value: string) => void, size?: 'md' | 'lg',
   *   panel: import('svelte').Snippet<[string]>, end?: import('svelte').Snippet, class?: string
   * }}
   */
  let { options, value = $bindable(options[0]?.value), label, onchange, size = 'md', panel, end, class: className = '' } = $props();

  const id = $props.id();
  const current = $derived(options.find((o) => o.value === value));
</script>

<div data-el="strukturblick/tabs" class={['flex min-w-0 flex-col gap-3', className]}>
  <div class="flex min-w-0 flex-wrap items-center gap-2">
    <Segmented {options} bind:value {label} {onchange} {size} role="tablist" scroll />
    {#if end}<div class="ml-auto flex min-w-0 items-center gap-2">{@render end()}</div>{/if}
  </div>
  <div id="{id}-tafel" role="tabpanel" tabindex="0" aria-label={current?.label} class="min-w-0 bg-sb-panel p-4 sb-erhaben sb-fokus">
    {@render panel(value)}
  </div>
</div>
