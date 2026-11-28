<script>
  // atelier/chip - Chip (C7 .mk-chip, C8 .fi-filter): 20 px, --at-flaeche-2, Rand 1 px --at-rand, 11,5 px in
  // --at-text-2, ohne Ecke. Mit onremove steht dahinter Schließen (18 x 18). Bricht nie um.
  // Ein wählbarer Filter ist ein Umschalter und gehört der Gruppe actions.
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { CHIP_BASE } from './classes.js';

  /** @type {{ label: string, icon?: string, onremove?: () => void, removeLabel?: string, class?: string }} */
  let { label, icon, onremove, removeLabel, class: className = '' } = $props();
</script>

<span data-el="atelier/chip" class={[CHIP_BASE, onremove ? 'pr-0 pl-at-l6' : 'px-at-l6', className]}>
  {#if icon}<Icon name={icon} />{/if}
  <span>{label}</span>
  {#if onremove}<CloseButton size="xs" label={removeLabel ?? `${label} entfernen`} onclick={onremove} />{/if}
</span>
