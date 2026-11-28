<script>
  // atelier/adjustments - Korrekturen (C4 .korrekturen): Satz "Einstellungsebene hinzufügen" in --at-text-2, darunter
  // ein Raster der Korrektur-Symbole als Symbolknöpfe 30 x 28 (13 px) mit 2 px Lücke: Licht, Farbe, Stile,
  // Gradationskurve, Tonwertkorrektur, Schärfe. Klick legt eine Einstellungsebene an (onadd). Pfeile wandern in beide
  // Richtungen. Gesperrte Korrekturen nennen ihren Grund ("Nicht im Profil Redaktion").
  import IconButton from '../actions/IconButton.svelte';
  import { roving } from '../helpers/roving.js';
  import { ICON_GRID } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, icon: string, shortcut?: string, disabled?: boolean, reason?: string }} Adjustment
   * @type {{ items?: Adjustment[], label?: string, onadd?: (id: string) => void, class?: string }}
   */
  let {
    items = [
      { id: 'licht', label: 'Licht', icon: 'sun', shortcut: 'L' },
      { id: 'farbe', label: 'Farbe', icon: 'droplet' },
      { id: 'stile', label: 'Stile', icon: 'swatchbook' },
      { id: 'kurve', label: 'Gradationskurve', icon: 'chart-line', shortcut: '⌘M' },
      { id: 'tonwerte', label: 'Tonwertkorrektur', icon: 'chart-column', shortcut: '⌘L' },
      { id: 'schaerfe', label: 'Schärfe', icon: 'circle-half-stroke' },
    ],
    label = 'Einstellungsebene hinzufügen',
    onadd,
    class: className = '',
  } = $props();
</script>

<div data-el="atelier/adjustments" class={['grid min-w-0 gap-at-l4', className]}>
  <p class="text-at-text-2">{label}</p>
  <div role="toolbar" aria-label={label} class={ICON_GRID} use:roving={{ selector: 'button', orientation: 'both' }}>
    {#each items as item (item.id)}
      <IconButton size="lg" label={item.label} icon={item.icon} shortcut={item.shortcut} disabled={item.disabled} reason={item.reason} onclick={() => onadd?.(item.id)} />
    {/each}
  </div>
</div>
