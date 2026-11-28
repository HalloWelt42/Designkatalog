<script>
  // dateiregie/chip - Chip (Vorgabe 4): Schildchen mit Schließen für gewählte Filterteile, etwa jeden Teil von
  // "Name enthält". Rechts 2 px Innenrand, dahinter ein stiller Quadratknopf 20 x 20 mit fa-xmark; seine Tippfläche
  // ist bei grobem Zeiger und am Telefon unsichtbar 44 x 44 px groß (5.2).
  // Töne wie das Schildchen; ohne onremove bleibt es ein Schildchen mit Innenrand rechts. Bricht nie um.
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { CHIP_BASE, BADGE_TONES } from './classes.js';

  /**
   * @type {{ label: string, field?: string, icon?: string, tone?: 'neutral' | 'akzent' | 'gut' | 'warn' | 'gefahr' | 'info',
   *   onremove?: () => void, removeLabel?: string, class?: string }}
   */
  let { label, field, icon, tone = 'akzent', onremove, removeLabel, class: className = '' } = $props();
</script>

<span data-el="dateiregie/chip" class={[CHIP_BASE, BADGE_TONES[tone], onremove ? 'pr-0.5' : 'pr-2', className]}>
  {#if icon}<Icon name={icon} />{/if}
  {#if field}<span class="font-medium text-dr-text-2">{field}</span>{/if}
  <span>{label}</span>
  {#if onremove}
    <CloseButton size="xs" target="wide" label={removeLabel ?? `${field ? `${field} ` : ''}${label} entfernen`} onclick={onremove} />
  {/if}
</span>
