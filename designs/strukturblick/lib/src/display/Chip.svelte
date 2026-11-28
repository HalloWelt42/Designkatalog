<script>
  // strukturblick/chip - Chip eines aktiven Filters (.br-chip, .tz-chip): weicher Akzent mit Lichtkante, vorn optional
  // das Feld in Mono und Akzent ("ort"), dann der Wert. Mit onremove steht rechts ein Schließen über die volle Höhe.
  // size lg ist die Telefonform (40 px, Ecke 3 px); ihr Schließen hat eine unsichtbare Trefferfläche von 44 px.
  // Bricht nie um.
  import CloseButton from '../actions/CloseButton.svelte';
  import Icon from '../foundations/Icon.svelte';
  import { TOUCH_TARGET } from '../helpers/classes.js';
  import { CHIP_BASE, CHIP_SIZES } from './classes.js';

  /**
   * @type {{ label: string, field?: string, icon?: string, size?: 'md' | 'lg', onremove?: () => void, removeLabel?: string, class?: string }}
   */
  let { label, field, icon, size = 'md', onremove, removeLabel, class: className = '' } = $props();
</script>

<span data-el="strukturblick/chip" class={[CHIP_BASE, CHIP_SIZES[size], className]}>
  <span class={['inline-flex items-center gap-2', size === 'lg' ? 'pl-3' : 'pl-2', !onremove && (size === 'lg' ? 'pr-3' : 'pr-2')]}>
    {#if icon}<Icon name={icon} class="text-sb-akzent" />{/if}
    {#if field}<span class="font-sb-mono font-semibold text-sb-akzent">{field}</span>{/if}
    <span>{label}</span>
  </span>
  {#if onremove}
    <CloseButton size="inline" label={removeLabel ?? `Filter ${field ? `${field} ` : ''}${label} entfernen`} onclick={onremove} class={size === 'lg' && TOUCH_TARGET} />
  {/if}
</span>
