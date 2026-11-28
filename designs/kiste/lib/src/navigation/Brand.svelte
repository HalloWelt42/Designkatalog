<script>
  // kiste/brand - Markenzeichen (A5): Symbol fa-table-cells-large und Name in der Titelschrift 500. Größe aus der
  // Umgebung über size: kopf (Titel 2: Seitenleiste, Kopf am Telefon), gross (Zahl: Anmeldung) oder klein (Schrift
  // groß). compact zeigt nur das Symbol (eingeklappte Leiste), der Name bleibt Beschriftung. Mit href ein Verweis
  // zur Startseite, Fokus als Messingfläche. Der Name wird einzeilig gekürzt; wrap lässt ihn umbrechen (Kopf am
  // Telefon bei großer Schrift: nichts wird abgeschnitten).
  import Icon from '../foundations/Icon.svelte';
  import { BRAND } from './classes.js';

  /** @type {{ name?: string, icon?: string, size?: 'klein' | 'kopf' | 'gross', compact?: boolean, wrap?: boolean, href?: string, class?: string }} */
  let { name = 'Kiste', icon = 'table-cells-large', size = 'kopf', compact = false, wrap = false, href, class: className = '' } = $props();

  const SIZES = { klein: 'text-ki-gross', kopf: 'text-ki-titel-2', gross: 'text-ki-zahl' };
</script>

<svelte:element
  this={href ? 'a' : 'span'}
  data-el="kiste/brand"
  {href}
  aria-label={compact ? name : undefined}
  title={compact ? name : undefined}
  class={[BRAND, SIZES[size], href && 'focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing', className]}
>
  <Icon name={icon} class="text-[0.85em]" />
  {#if !compact}<span class={wrap ? 'min-w-0 leading-tight [overflow-wrap:break-word] hyphens-auto' : 'truncate'}>{name}</span>{/if}
</svelte:element>
