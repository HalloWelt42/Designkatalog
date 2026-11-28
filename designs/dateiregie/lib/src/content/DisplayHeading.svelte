<script>
  // dateiregie/display-heading - Schauüberschrift (Vorgabe 4, ergänzt): Barlow 700, 36 px (md) oder 48 px (lg),
  // Zeilenhöhe 1,1, Haupttext; davor wahlweise ein Symbol in Ordnerfarbe. Keine Großbuchstaben, kein Verlauf.
  import Icon from '../foundations/Icon.svelte';
  import { DISPLAY_BASE, DISPLAY_SIZES } from './classes.js';

  /**
   * @type {{ size?: 'md' | 'lg', as?: string, icon?: string, iconVariant?: 'solid' | 'regular', class?: string,
   *   children: import('svelte').Snippet }}
   */
  let { size = 'md', as = 'h1', icon, iconVariant = 'regular', class: className = '', children } = $props();
</script>

<svelte:element this={as} data-el="dateiregie/display-heading" class={[DISPLAY_BASE, DISPLAY_SIZES[size], 'flex flex-wrap items-center gap-x-3 gap-y-1', className]}>
  {#if icon}<Icon name={icon} variant={iconVariant} class="text-dr-ordner" />{/if}<span class="min-w-0">{@render children()}</span>
</svelte:element>
